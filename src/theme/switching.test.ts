import { describe, expect, it } from 'vitest'
import { oneAtATime } from './mode'

/** A stand-in for document.startViewTransition: captures, then calls back, then finishes on demand. */
function fakeBrowser() {
  const started: { capture: () => void; finish: () => void }[] = []
  const start = (update: () => void) => {
    let finish = () => {}
    const finished = new Promise<void>((res) => { finish = res })
    started.push({ capture: update, finish })
    return { finished }
  }
  return { started, start }
}
const tick = () => new Promise((r) => setTimeout(r, 0))

describe('rapid colour mode switching', () => {
  it('never starts a second transition while one is running, and shows the newest mode', async () => {
    const b = fakeBrowser()
    const change = oneAtATime(b.start)
    let shown = 'light'
    const set = (m: string) => change(() => { shown = m }, true)

    set('dark'); set('neon'); set('terminal'); set('dark'); set('neon') // five clicks before the capture
    expect(b.started).toHaveLength(1)
    b.started[0]!.capture()
    expect(shown).toBe('neon') // the one circle opens on the newest choice

    set('terminal'); set('light') // more clicks while the circle grows: applied at once, no new transition
    expect(b.started).toHaveLength(1)
    expect(shown).toBe('light')

    b.started[0]!.finish(); await tick()
    set('dark') // after it ends, the next click animates again
    expect(b.started).toHaveLength(2)
  })

  it('switches instantly without a transition when motion is off', () => {
    const b = fakeBrowser()
    const change = oneAtATime(b.start)
    let shown = ''
    for (const m of ['dark', 'neon', 'terminal', 'light']) change(() => { shown = m }, false)
    expect(b.started).toHaveLength(0)
    expect(shown).toBe('light')
  })

  it('recovers when a transition fails', async () => {
    let starts = 0
    const change = oneAtATime(() => { starts++; return { finished: Promise.reject(new Error('skipped')) } })
    change(() => {}, true); await tick()
    change(() => {}, true); await tick()
    expect(starts).toBe(2) // a rejected transition still frees the switch for the next one
  })
})
