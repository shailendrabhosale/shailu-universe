/**
 * ONE file to edit. Every handle, link, game, video, trail and milestone on the
 * site comes from here. Components never hard-code content.
 *
 * Rules:
 *  - `null` means "not set yet": the site shows a clearly marked placeholder
 *    and leaves it out of SEO metadata. Replace null with the real value.
 *  - URLs must be absolute https:// links (validated by `npm test`).
 *  - Never put private info here (personal phone, home address, passwords).
 */

export type IconKey =
  | 'youtube' | 'twitch' | 'kick' | 'instagram' | 'x' | 'threads' | 'discord'
  | 'steam' | 'strava' | 'spotify' | 'github' | 'linkedin' | 'globe' | 'mail'

export type PlatformKind = 'stream' | 'video' | 'social' | 'community' | 'gaming' | 'outdoors' | 'career'

export interface Platform {
  id: string
  label: string
  kind: PlatformKind
  icon: IconKey
  handle: string | null
  url: string | null
  /** Short line shown on the link card: what people get there. */
  blurb: string
  /** Pin to the hero's primary buttons (keep to 2 or 3). */
  primary?: boolean
}

export interface Game {
  title: string
  /** e.g. "Ranked grind", "Story run", "Chill" */
  vibe: string
  /** Optional stat you can prove, e.g. "Diamond II". null = hidden. */
  stat: string | null
  placeholder?: boolean
}

export interface Video {
  title: string
  /** YouTube video id (the part after watch?v=). null = placeholder card. */
  youtubeId: string | null
  /** ISO date, e.g. "2027-01-14" */
  date: string | null
  tag: 'vlog' | 'gaming' | 'hike' | 'short'
}

export interface Trail {
  name: string
  region: string
  /** Free text you can verify, e.g. "1,646 m" or "6 km loop". */
  detail: string | null
  date: string | null
  placeholder?: boolean
}

export interface Milestone {
  title: string
  detail: string
  year: string | null
  kind: 'tech' | 'creator' | 'sport' | 'outdoors'
  placeholder?: boolean
}

export interface StreamSlot {
  day: string
  time: string
  what: string
}

export const SITE = {
  /** Final public URL. Used for canonical, Open Graph and sitemap. */
  url: 'https://shailu.is-a.bot',
  careerUrl: 'https://shailu.is-a.dev',
  name: 'Shailu',
  fullName: 'Shailendra Bhosale',
  /** Shown big in the hero. Keep it under ~40 characters. */
  headline: 'Games, trails and the stories between them.',
  intro:
    'Backend engineer by day. Off the clock I game, stream, vlog and climb hills. This is the one place that links all of it.',
  location: 'India',
  /** Square photo in /public, e.g. '/avatar.webp' (512x512). null = monogram. */
  avatar: null as string | null,
  /** Creator contact email (a separate inbox is smart). null = section shows a placeholder. */
  contactEmail: null as string | null,
  /** Set true once you want brand / collab enquiries. */
  openToCollabs: true,
} as const

export const PLATFORMS: Platform[] = [
  { id: 'youtube', label: 'YouTube', kind: 'video', icon: 'youtube', handle: null, url: null, blurb: 'Vlogs, gameplay and hike films', primary: true },
  { id: 'twitch', label: 'Twitch', kind: 'stream', icon: 'twitch', handle: null, url: null, blurb: 'Live gaming streams', primary: true },
  { id: 'instagram', label: 'Instagram', kind: 'social', icon: 'instagram', handle: null, url: null, blurb: 'Reels, trail photos, behind the scenes', primary: true },
  { id: 'x', label: 'X', kind: 'social', icon: 'x', handle: null, url: null, blurb: 'Quick takes and go-live alerts' },
  { id: 'discord', label: 'Discord', kind: 'community', icon: 'discord', handle: null, url: null, blurb: 'Hang out, squad up, stream chat' },
  { id: 'steam', label: 'Steam', kind: 'gaming', icon: 'steam', handle: null, url: null, blurb: 'Library and friend code' },
  { id: 'strava', label: 'Strava', kind: 'outdoors', icon: 'strava', handle: null, url: null, blurb: 'Hikes, runs and soccer sessions' },
  // Real, from shailu.is-a.dev:
  { id: 'github', label: 'GitHub', kind: 'career', icon: 'github', handle: 'shailendrabhosale', url: 'https://github.com/shailendrabhosale', blurb: 'Code and side projects' },
  { id: 'linkedin', label: 'LinkedIn', kind: 'career', icon: 'linkedin', handle: 'shailendrabhosale', url: 'https://www.linkedin.com/in/shailendrabhosale', blurb: 'Professional profile' },
  { id: 'career', label: 'Career site', kind: 'career', icon: 'globe', handle: 'shailu.is-a.dev', url: 'https://shailu.is-a.dev', blurb: 'Engineering work and résumé' },
]

export const GAMING = {
  /** Real setup, edit freely. */
  setup: ['Lenovo Legion 5 Pro', 'RTX 3060 laptop GPU', '1440p display'],
  games: [
    { title: 'Your main game', vibe: 'Ranked grind', stat: null, placeholder: true },
    { title: 'Second game', vibe: 'Squad nights', stat: null, placeholder: true },
    { title: 'Story game you are playing', vibe: 'Blind playthrough', stat: null, placeholder: true },
  ] satisfies Game[],
}

export const STREAM = {
  /** Where "Watch live" points. Must match a platform id above. */
  primaryPlatformId: 'twitch',
  /** Keep it honest: only list slots you will actually hit. Empty = placeholder. */
  schedule: [] as StreamSlot[],
}

export const VIDEOS: Video[] = [
  { title: 'First vlog goes here', youtubeId: null, date: null, tag: 'vlog' },
  { title: 'Best gaming clip goes here', youtubeId: null, date: null, tag: 'gaming' },
  { title: 'Hike film goes here', youtubeId: null, date: null, tag: 'hike' },
]

export const TRAILS: Trail[] = [
  { name: 'Your first logged trek', region: 'Region', detail: null, date: null, placeholder: true },
  { name: 'Next summit on the list', region: 'Region', detail: null, date: null, placeholder: true },
]

export const MILESTONES: Milestone[] = [
  // Real, from shailu.is-a.dev:
  { title: 'Winner, NBN Techtonic Code-a-thon', detail: 'Hackathon', year: null, kind: 'tech' },
  { title: 'Runner-up, InnovateYou National Level Techathon 2.0', detail: 'National-level techathon', year: null, kind: 'tech' },
  { title: 'AZ-900: Azure Fundamentals', detail: 'Microsoft certification', year: null, kind: 'tech' },
  // Creator milestones: replace when they happen. Never pad these.
  { title: 'First 100 subscribers', detail: 'Add the date you hit it', year: null, kind: 'creator', placeholder: true },
  { title: 'First 24-hour stream or summit', detail: 'Add your own first big one', year: null, kind: 'outdoors', placeholder: true },
]

export const HOBBIES: string[] = ['Gaming', 'Streaming', 'Vlogging', 'Hiking', 'Soccer', 'Gym']
