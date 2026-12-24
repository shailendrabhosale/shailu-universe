import { siYoutube, siTwitch, siKick, siInstagram, siX, siThreads, siDiscord, siSteam, siStrava, siSpotify, siGithub } from 'simple-icons'
import type { IconKey } from '../data/site'

const BRAND: Partial<Record<IconKey, { path: string }>> = {
  youtube: siYoutube, twitch: siTwitch, kick: siKick, instagram: siInstagram, x: siX,
  threads: siThreads, discord: siDiscord, steam: siSteam, strava: siStrava, spotify: siSpotify, github: siGithub,
}

/** Line glyphs for site sections (24px grid, stroke-based). */
export type Glyph = 'game' | 'live' | 'camera' | 'peak' | 'trophy' | 'hub' | 'mail' | 'arrow' | 'globe' | 'play' | 'lookout'

export const GLYPH: Record<Glyph, string> = {
  game: 'M6 9h12a4 4 0 0 1 3.9 4.8l-.8 3.6a2.4 2.4 0 0 1-4.2 1L15 16H9l-1.9 2.4a2.4 2.4 0 0 1-4.2-1l-.8-3.6A4 4 0 0 1 6 9Zm2 2.5v3M6.5 13h3M15.5 12.2h.01M17.5 14.2h.01',
  live: 'M12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8',
  camera: 'M3 8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8Zm12 3 6-3.5v9L15 13',
  peak: 'M2 20 9 8l3.5 5.5L15 10l7 10H2Zm7-12 2 3.2',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0V4Zm0 2H5a3 3 0 0 0 3 4m8-4h3a3 3 0 0 1-3 4m-4 3v4m-4 3h8m-6 0 .5-3h3l.5 3',
  hub: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM5 5a2 2 0 1 0 0 .01M19 5a2 2 0 1 0 0 .01M5 19a2 2 0 1 0 0 .01M19 19a2 2 0 1 0 0 .01M6.5 6.5 9.8 9.8m4.4 0 3.3-3.3m-11 11 3.3-3.3m4.4 0 3.3 3.3',
  mail: 'M3 6h18v12H3V6Zm0 0 9 7 9-7',
  arrow: 'M7 17 17 7m-8 0h8v8',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z',
  play: 'M8 5.5v13l10.5-6.5L8 5.5Z',
  lookout: 'M6.5 14.5a3 3 0 1 0 0 .01M17.5 14.5a3 3 0 1 0 0 .01M9.5 14.5h5M4.5 12l2-6h3l1 4M19.5 12l-2-6h-3l-1 4M10.5 10h3',
}

export function GlyphIcon({ name, size = 20, className }: { name: Glyph; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d={GLYPH[name]} />
    </svg>
  )
}

export function BrandIcon({ name, size = 20, className }: { name: IconKey; size?: number; className?: string }) {
  if (name === 'globe') return <GlyphIcon name="globe" size={size} className={className} />
  if (name === 'mail') return <GlyphIcon name="mail" size={size} className={className} />
  if (name === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true" fill="currentColor">
        <path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm2.2 7.3V18h2.6v-7.7H6.2Zm1.3-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm3.4 4V18h2.6v-4.2c0-1.1.4-1.9 1.5-1.9s1.4.8 1.4 2V18H19v-4.8c0-2.4-1.3-3.2-3-3.2-1.3 0-2.1.6-2.5 1.3v-1h-2.6Z" />
      </svg>
    )
  }
  const icon = BRAND[name]
  if (!icon) return <GlyphIcon name="globe" size={size} className={className} />
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true" fill="currentColor">
      <path d={icon.path} />
    </svg>
  )
}
