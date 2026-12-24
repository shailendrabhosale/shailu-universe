import { useSyncExternalStore } from 'react'

/** The four colour modes, shared with shailu.is-a.dev. Light is the default here, whatever the device theme. */
export const MODES = ['light', 'dark', 'neon', 'terminal'] as const
export type Mode = (typeof MODES)[number]

export const MODE_INFO: Record<Mode, { label: string; hint: string }> = {
  light: { label: 'Light', hint: 'daylight trail map' },
  dark: { label: 'Dark', hint: 'moonlit night survey' },
  neon: { label: 'Neon', hint: 'after-dark synthwave' },
  terminal: { label: 'Terminal', hint: 'radar scope' },
}

export const KEY = 'mode'
const EVENT = 'mode:change'

export const isMode = (value: unknown): value is Mode => MODES.includes(value as Mode)
/** A saved choice wins; anything else (first visit, bad value, storage blocked) is light. */
export const resolveMode = (stored: string | null): Mode => (isMode(stored) ? stored : 'light')

const read = (): string | null => {
  try { return localStorage.getItem(KEY) } catch { return null }
}
const current = (): Mode => {
  const m = document.documentElement.dataset['mode']
  return isMode(m) ? m : resolveMode(read())
}

function apply(mode: Mode): void {
  const html = document.documentElement
  html.dataset['mode'] = mode
  const bg = getComputedStyle(html).getPropertyValue('--paper').trim()
  for (const m of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) if (bg) m.content = bg
  window.dispatchEvent(new Event(EVENT))
}

/**
 * Runs one view transition at a time. Starting a second one while the first is running skips the
 * first mid-capture, and rapid overlapping starts have crashed Chrome tabs (seen on the career site
 * with the same switch). So a change made during a transition joins it: once the browser has taken
 * its picture of the old page the change applies at once, otherwise it is applied when the picture
 * is taken. Either way only the newest mode is shown and only one circle ever grows.
 */
export function oneAtATime<T extends { finished: Promise<unknown> }>(start: (update: () => void) => T) {
  let latest = (): void => {}
  let running = false
  let open = false // the old page has been captured, so changes show at once
  const end = () => { running = false; open = false }
  return (update: () => void, animated: boolean): T | null => {
    latest = update
    if (running) {
      if (open) update()
      return null
    }
    if (!animated) {
      update()
      return null
    }
    const transition = start(() => { open = true; latest() })
    running = true
    transition.finished.then(end, end)
    return transition
  }
}

const change = oneAtATime((update) => document.startViewTransition(update))

/** Saves and applies a mode. Opens it as a growing circle from `origin` when motion is allowed. */
export function setMode(mode: Mode, origin?: Element | null): void {
  try { localStorage.setItem(KEY, mode) } catch { /* lasts for this page view */ }
  const animated = !!origin && typeof document.startViewTransition === 'function'
    && document.visibilityState === 'visible'
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const transition = change(() => apply(mode), animated)
  if (!transition || !origin) return
  const r = origin.getBoundingClientRect()
  const x = r.left + r.width / 2
  const y = r.top + r.height / 2
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
      { duration: 620, easing: 'cubic-bezier(0.6, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
    )
  }).catch(() => { /* the browser skipped the animation (hidden tab, error); the mode itself is applied */ })
}

function subscribe(fn: () => void): () => void {
  // The same site open in another tab switches along.
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) change(() => apply(resolveMode(e.newValue)), false) }
  window.addEventListener(EVENT, fn)
  window.addEventListener('storage', onStorage)
  return () => { window.removeEventListener(EVENT, fn); window.removeEventListener('storage', onStorage) }
}

export const useMode = (): Mode => useSyncExternalStore(subscribe, current, () => 'light')
