# Shailu's creator hub (shailu.is-a.bot)

Vite + React 19 + TypeScript + Tailwind v4. Static output, deploys to Cloudflare Pages.

## Edit content
Everything lives in `src/data/site.ts`. Set a `handle` + `url` pair (both or neither),
YouTube video ids, stream slots, trails and milestones. `null` = not set yet.

- Dev and previews show dashed **Placeholder** cards for anything unset.
- Production builds **hide** unset items automatically, so you can ship early.
  Force placeholders on: `VITE_SHOW_PLACEHOLDERS=true npm run build`.
- `npm test` validates the data (https URLs, ids, YouTube ids, dates) before you ship.

## Commands (WSL)
```bash
npm ci
npm run dev        # http://localhost:5173
npm test
npm run build      # -> dist/
npm run preview
```

## What ships
- `index.html` gets title, description, canonical, Open Graph, Twitter card and
  Person JSON-LD (`sameAs` = your filled platform URLs) at build time (`seo.ts`).
- `robots.txt` and `sitemap.xml` are generated from `SITE.url`.
- `public/_headers` sets CSP and security headers on Cloudflare Pages. If you add
  a new embed host (e.g. Twitch player), add it to `frame-src` there.
- `public/og.png` is the 1200x630 share image. Swap it for your own.
- Avatar: drop a 512x512 `public/avatar.webp` and set `SITE.avatar = './avatar.webp'`.
