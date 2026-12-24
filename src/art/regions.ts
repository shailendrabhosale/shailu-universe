import type { Glyph } from '../components/Icon'

/** One colour family per part of the map. `ink` is the dark shade that passes contrast on `tint`. */
export const REGIONS = {
  gaming:  { name: 'Gaming grounds', color: 'var(--gaming)', ink: 'var(--gaming-ink)', tint: 'var(--gaming-tint)', glyph: 'game' },
  streams: { name: 'The live stage', color: 'var(--streams)', ink: 'var(--streams-ink)', tint: 'var(--streams-tint)', glyph: 'live' },
  vlogs:   { name: 'Vlog coast',     color: 'var(--vlogs)', ink: 'var(--vlogs-ink)', tint: 'var(--vlogs-tint)', glyph: 'camera' },
  trails:  { name: 'The trailhead',  color: 'var(--trails)', ink: 'var(--trails-ink)', tint: 'var(--trails-tint)', glyph: 'peak' },
  wins:    { name: 'Trophy ridge',   color: 'var(--wins)', ink: 'var(--wins-ink)', tint: 'var(--wins-tint)', glyph: 'trophy' },
  blog:    { name: 'Lookout point',  color: 'var(--blog)', ink: 'var(--blog-ink)', tint: 'var(--blog-tint)', glyph: 'lookout' },
  links:   { name: 'Link junction',  color: 'var(--links)', ink: 'var(--links-ink)', tint: 'var(--links-tint)', glyph: 'hub' },
} as const satisfies Record<string, { name: string; color: string; ink: string; tint: string; glyph: Glyph }>

export type RegionKey = keyof typeof REGIONS
