import type { Plugin } from 'vite'
import { SITE, PLATFORMS } from './src/data/site'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Injects static SEO / Open Graph / JSON-LD and emits robots.txt + sitemap.xml from src/data/site.ts. */
export function seo(): Plugin {
  const title = `${SITE.name} · gaming, streams, vlogs and trails`
  const desc = SITE.intro
  const sameAs = PLATFORMS.map(p => p.url).filter((u): u is string => !!u)
  const ld = {
    '@context': 'https://schema.org', '@type': 'Person',
    name: SITE.fullName, alternateName: SITE.name, url: SITE.url, sameAs,
  }
  const og = new URL('og.png', SITE.url + '/').href
  return {
    name: 'universe-seo',
    transformIndexHtml(html) {
      const tags = [
        `<title>${esc(title)}</title>`,
        `<meta name="description" content="${esc(desc)}" />`,
        `<meta name="theme-color" content="#fffdf8" />`,
        `<link rel="canonical" href="${esc(SITE.url)}/" />`,
        `<meta property="og:type" content="profile" />`,
        `<meta property="og:title" content="${esc(title)}" />`,
        `<meta property="og:description" content="${esc(desc)}" />`,
        `<meta property="og:url" content="${esc(SITE.url)}/" />`,
        `<meta property="og:image" content="${esc(og)}" />`,
        `<meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
      ]
      return html.replace('<!--seo-->', tags.join('\n    '))
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n` })
      this.emitFile({
        type: 'asset', fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${esc(SITE.url)}/</loc></url></urlset>\n`,
      })
    },
  }
}
