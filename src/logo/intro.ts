import { ARMS, CENTRE, GAP, ROUND, lanes, range, round2, type TileId } from './tiles'

/** Timing from the "Kernel logo motion" design, in milliseconds. */
const T = {
  blink: 640, blinks: 2,
  grow: 520,
  slide: 1700, // one glide along the whole arm, not one per tile
  curve: [0.45, 0, 0.22, 1] as const,
  overlap: 110, // the slide starts before the square has fully settled
  press: 260,
  stagger: 0.6, // how far the inner lane trails the outer one, in tiles
}
const SLIDE_AT = T.grow - T.overlap
export const INTRO_KEY = 'intro-seen'

export function bezier([x1, y1, x2, y2]: readonly [number, number, number, number]): (x: number) => number {
  const f = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3
  return (x) => {
    let lo = 0, hi = 1
    for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; if (f(x1, x2, m) < x) lo = m; else hi = m }
    return f(y1, y2, (lo + hi) / 2)
  }
}

const svg = (d: string, cls: string) => `<svg viewBox="0 0 100 100" aria-hidden="true"><path class="${cls}" d="${d}"/></svg>`

/** Dot blinks, grows into the square, then the lanes slide out of it and form the S. Returns a stop function. */
export function playIntro(root: HTMLElement): () => void {
  const html = document.documentElement
  const stop = () => { delete html.dataset['intro'] }
  if (!('intro' in html.dataset) || typeof root.animate !== 'function') return stop
  const core = root.querySelector<HTMLElement>('.k-core')
  if (!core) return stop
  try { sessionStorage.setItem(INTRO_KEY, '1') } catch { /* plays again next page */ }

  const parts: Animation[] = []
  const add = (node: Element | null, frames: Keyframe[], delay: number, duration: number, easing = 'linear') => {
    if (!node) return
    const a = node.animate(frames, { delay, duration, easing, fill: 'both' })
    a.pause()
    parts.push(a)
  }

  root.dataset['state'] = 'building'
  add(core, [
    { transform: 'scale(.17)', borderRadius: '50%', offset: 0, easing: 'cubic-bezier(.4,0,.8,1)' },
    { transform: 'scale(.13)', borderRadius: '50%', offset: 0.2, easing: 'cubic-bezier(.3,0,.1,1)' },
    { transform: 'scale(1)', borderRadius: '0%', offset: 1 },
  ], 0, T.grow)

  // One velocity curve per arm. Every lane reads its own slice of it, so nothing stops at a tile edge.
  const length = (id: TileId) => (ROUND[id] ? 1.15 : 1)
  const frames = Math.ceil(T.slide / 16)
  const ease = bezier(T.curve)
  for (const arm of ARMS) {
    const total = arm.reduce((n, id) => n + length(id), 0) + T.stagger
    const travelled = range(frames + 1, (i) => ease(i / frames) * total)
    let start = 0
    for (const id of arm) {
      const cell = root.querySelector(`[data-id="${id}"]`)
      const corner = ROUND[id]
      const move = corner
        ? (p: number) => `rotate(${round2(-92 * (1 - p))}deg)`
        : (p: number) => `translateX(${round2((id === '01' ? -102 : 102) * (1 - p))}%)`
      const origin = corner ? CENTRE[corner].map((v) => `${v ? 100 - GAP : GAP}%`).join(' ') : '50% 50%'
      for (const lane of lanes(id)) {
        const node = document.createElement('span')
        node.className = 'k-lane'
        node.style.transformOrigin = origin
        node.innerHTML = svg(lane.d, 'k-i') + svg(lane.d, 'k-hot')
        cell?.append(node)
        const from = start + (1 - lane.u) * T.stagger
        const progress = (i: number) => Math.min(1, Math.max(0, ((travelled[i] ?? total) - from) / length(id)))
        let a = 0, b = frames
        while (a < frames && progress(a + 1) <= 0) a++
        while (b > a + 1 && progress(b - 1) >= 1) b--
        const steps = range(b - a + 1, (i) => progress(a + i))
        const time = (i: number) => SLIDE_AT + (i / frames) * T.slide
        add(node, [{ visibility: 'hidden' }, { visibility: 'visible' }], time(a), 1)
        add(node, steps.map((p) => ({ transform: move(p) })), time(a), time(b) - time(a))
        // Leaves the square hot and cools to ink on the way.
        add(node.lastElementChild, steps.map((p) => ({ opacity: round2(1 - p ** 1.6) })), time(a), time(b) - time(a))
      }
      start += length(id)
    }
  }
  add(core.parentElement, [{ transform: 'scale(1)' }, { transform: 'scale(.88)', offset: 0.4 }, { transform: 'scale(1)' }],
    SLIDE_AT + T.slide, T.press, 'ease-in-out')

  const blink = core.animate(
    [{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0.08, offset: 0.62 }, { opacity: 0.08, offset: 0.86 }, { opacity: 1 }],
    { duration: T.blink, iterations: T.blinks },
  )
  blink.pause()
  delete html.dataset['intro'] // the animations hold the first frame from here on

  let over = false
  const finish = () => {
    if (over) return
    over = true
    for (const a of [...parts, blink]) a.cancel()
    for (const n of root.querySelectorAll('.k-lane')) n.remove()
    root.dataset['state'] = 'done'
  }
  void (async () => {
    try {
      blink.play()
      await blink.finished
      for (const a of parts) a.play()
      await Promise.all(parts.map((a) => a.finished))
    } catch { return /* cancelled */ }
    finish()
  })()
  return finish
}
