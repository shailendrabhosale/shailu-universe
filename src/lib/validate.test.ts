import { describe, expect, it } from 'vitest'
import { validate } from './validate'
import { SITE, PLATFORMS, VIDEOS, MILESTONES, STREAM } from '../data/site'

const real = () => ({ site: SITE, platforms: PLATFORMS, videos: VIDEOS, milestones: MILESTONES, primaryPlatformId: STREAM.primaryPlatformId })

describe('site data', () => {
  it('ships with zero issues', () => {
    expect(validate(real())).toEqual([])
  })

  it('catches bad urls, duplicate ids and half-filled platforms', () => {
    const bad = real()
    bad.platforms = [
      { id: 'a', label: 'A', kind: 'social', icon: 'x', handle: 'me', url: 'http://insecure.example', blurb: '' },
      { id: 'a', label: 'A2', kind: 'social', icon: 'x', handle: 'me', url: null, blurb: '' },
    ]
    const problems = validate(bad).map(i => i.problem)
    expect(problems).toContain('url must be https')
    expect(problems).toContain('duplicate id')
    expect(problems).toContain('set handle and url together')
    expect(problems).toContain('does not match a platform id')
  })

  it('rejects malformed youtube ids and email', () => {
    const bad = real()
    bad.videos = [{ title: 't', youtubeId: 'https://youtu.be/x', date: 'soon', tag: 'vlog' }]
    bad.site = { ...SITE, contactEmail: 'not-an-email' }
    const where = validate(bad).map(i => i.where)
    expect(where).toContain('video "t"')
    expect(where).toContain('SITE.contactEmail')
  })
})
