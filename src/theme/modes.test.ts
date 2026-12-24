import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { MODES, resolveMode } from './mode'

const css = readFileSync(new URL('../modes.css', import.meta.url), 'utf8')
const firstPaint = readFileSync(new URL('../../public/first-paint.js', import.meta.url), 'utf8')
const block = (mode: string) => {
  const re = mode === 'light' ? /:root,\s*\[data-mode='light'\]\s*\{([^}]*)\}/ : new RegExp(`\\n\\[data-mode='${mode}'\\]\\s*\\{([^}]*)\\}`)
  const m = css.match(re)
  if (!m) throw new Error(`no palette for ${mode}`)
  return Object.fromEntries([...m[1]!.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, k, v]) => [k!, v!.trim()]))
}
const hex = (h: string) => {
  const s = h.replace('#', '')
  return [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16) / 255).map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
}
const lum = (h: string) => { const [r, g, b] = hex(h); return 0.2126 * r! + 0.7152 * g! + 0.0722 * b! }
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x! + 0.05) / (y! + 0.05) }

const REG = ['gaming', 'streams', 'vlogs', 'trails', 'wins', 'blog', 'links']

describe('colour modes', () => {
  it('every mode defines the same tokens as light', () => {
    const keys = Object.keys(block('light')).sort()
    for (const m of MODES) {
      const own = Object.keys(block(m))
      for (const k of keys) expect(own, `${m} is missing --${k}`).toContain(k)
    }
  })

  for (const m of MODES) {
    it(`${m}: text passes 4.5:1, icons 3:1`, () => {
      const p = block(m)
      const text: [string, string][] = [['ink', 'paper'], ['ink', 'card'], ['muted', 'paper'], ['muted', 'card'],
        ['signal-ink', 'paper'], ['on-signal', 'signal'], ['code-ink', 'code-bg'], ['foot-ink', 'foot-bg'], ['foot-link', 'foot-bg']]
      for (const r of REG) text.push([`${r}-ink`, `${r}-tint`], ['ink', `${r}-tint`], [`${r}-ink`, 'paper'])
      for (const [f, b] of text) expect(ratio(p[f]!, p[b]!), `${m}: --${f} on --${b}`).toBeGreaterThanOrEqual(4.5)
      // Light keeps its original pins (white glyph, ink ring, name beside); the new modes must clear 3:1.
      if (m !== 'light') for (const r of REG) expect(ratio(p['on-region']!, p[r]!), `${m}: glyph on --${r}`).toBeGreaterThanOrEqual(3)
    })
  }

  it('first paint and the app agree: a saved mode wins, anything else is light', () => {
    expect(firstPaint).toContain(`/^(${MODES.join('|')})$/`)
    expect(resolveMode(null)).toBe('light')
    expect(resolveMode('neon')).toBe('neon')
    expect(resolveMode('sepia')).toBe('light')
  })
})
