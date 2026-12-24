import { describe, expect, it } from 'vitest'
import { POSTS } from '../data/blog'
import { REGIONS } from '../art/regions'

describe('blog posts', () => {
  it('have unique, url-safe slugs', () => {
    const slugs = POSTS.map(p => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })
  it('have valid dates, hues and quiz answers', () => {
    for (const p of POSTS) {
      if (p.date !== null) expect(Number.isNaN(Date.parse(p.date)), `${p.slug} date`).toBe(false)
      expect(Object.keys(REGIONS), `${p.slug} hue`).toContain(p.hue)
      expect(p.blocks.length, `${p.slug} blocks`).toBeGreaterThan(0)
      for (const b of p.blocks) {
        if (b.type === 'quiz') {
          expect(b.answer, `${p.slug} quiz`).toBeGreaterThanOrEqual(0)
          expect(b.answer, `${p.slug} quiz`).toBeLessThan(b.options.length)
        }
        if (b.type === 'steps') expect(b.steps.length).toBeGreaterThan(1)
      }
    }
  })
  it('only link to https', () => {
    for (const p of POSTS) {
      const links = JSON.stringify(p.blocks).match(/\]\(([^)]+)\)/g) ?? []
      for (const l of links) expect(l).toMatch(/^\]\(https:\/\//)
    }
  })
})
