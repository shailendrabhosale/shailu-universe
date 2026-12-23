import type { Platform, Video, Milestone } from '../data/site'

export interface Issue { where: string; problem: string }

const isHttps = (u: string) => {
  try { return new URL(u).protocol === 'https:' } catch { return false }
}

/** Pure checks run by `npm test` so a typo never ships. */
export function validate(input: {
  site: { url: string; careerUrl: string; contactEmail: string | null }
  platforms: Platform[]
  videos: Video[]
  milestones: Milestone[]
  primaryPlatformId: string
}): Issue[] {
  const issues: Issue[] = []
  const add = (where: string, problem: string) => issues.push({ where, problem })

  if (!isHttps(input.site.url)) add('SITE.url', 'must be an https URL')
  if (!isHttps(input.site.careerUrl)) add('SITE.careerUrl', 'must be an https URL')
  if (input.site.contactEmail !== null && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.site.contactEmail))
    add('SITE.contactEmail', 'is not a valid email')

  const ids = new Set<string>()
  for (const p of input.platforms) {
    if (ids.has(p.id)) add(`platform ${p.id}`, 'duplicate id')
    ids.add(p.id)
    if (p.url !== null && !isHttps(p.url)) add(`platform ${p.id}`, 'url must be https')
    if ((p.url === null) !== (p.handle === null)) add(`platform ${p.id}`, 'set handle and url together')
  }
  if (input.platforms.filter(p => p.primary).length > 3) add('PLATFORMS', 'pin at most 3 primary platforms')
  if (!ids.has(input.primaryPlatformId)) add('STREAM.primaryPlatformId', 'does not match a platform id')

  for (const v of input.videos) {
    if (v.youtubeId !== null && !/^[\w-]{11}$/.test(v.youtubeId)) add(`video "${v.title}"`, 'youtubeId must be the 11-character id')
    if (v.date !== null && Number.isNaN(Date.parse(v.date))) add(`video "${v.title}"`, 'date must be ISO, e.g. 2027-01-14')
  }
  for (const m of input.milestones) {
    if (m.year !== null && !/^\d{4}$/.test(m.year)) add(`milestone "${m.title}"`, 'year must be 4 digits or null')
  }
  return issues
}
