import type { Glyph } from '../components/Icon'

/** One colour family per part of the map. `ink` is the dark shade that passes contrast on `tint`. */
export const REGIONS = {
  gaming:  { name: 'Gaming grounds', color: '#5b4bdb', ink: '#3f2fb8', tint: '#e9e5ff', glyph: 'game' },
  streams: { name: 'The live stage', color: '#ef3e5c', ink: '#b8173a', tint: '#ffe1e5', glyph: 'live' },
  vlogs:   { name: 'Vlog coast',     color: '#0f9bb3', ink: '#086b7c', tint: '#d5f2f6', glyph: 'camera' },
  trails:  { name: 'The trailhead',  color: '#2c9a5a', ink: '#1b6e3e', tint: '#dbf1dd', glyph: 'peak' },
  wins:    { name: 'Trophy ridge',   color: '#f0a400', ink: '#855700', tint: '#fff0c2', glyph: 'trophy' },
  blog:    { name: 'Lookout point',  color: '#c2459e', ink: '#8c2370', tint: '#fbe4f3', glyph: 'lookout' },
  links:   { name: 'Link junction',  color: '#ff6a1a', ink: '#ad3f05', tint: '#ffe3cf', glyph: 'hub' },
} as const satisfies Record<string, { name: string; color: string; ink: string; tint: string; glyph: Glyph }>

export type RegionKey = keyof typeof REGIONS
