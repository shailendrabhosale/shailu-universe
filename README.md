# Shailu's creator hub (shailu.is-a.bot)

Vite + React 19 + TypeScript + Tailwind v4. Static output, deploys to Cloudflare Pages.

Look: light-only "trail map" design. All artwork is generated in code under `src/art/`
(contour map via d3-contour, the route map, laptop sketch, elevation profile, medals).
Colours and fonts live at the top of `src/index.css`.

## Blog (Field notes)
Posts live in `src/data/blog.ts` as blocks: text, headings, code (with Copy), callouts,
quizzes, reveal-the-answer, step-through walkthroughs, flip cards and interactive widgets
(`src/blog/widgets.tsx`). Each post opens at `#note-<slug>` with a reading-progress trail.
Grades use trail signs: easy (green circle), moderate (blue square), hard (black diamond).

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

## Colour modes

Light (default), dark, neon and terminal, picked from the switch in the header and saved in `localStorage` under `mode`.

- `public/first-paint.js` runs before the CSS and sets `data-mode` on `<html>`, so a saved mode never flashes. It is a file, not inline, because the CSP allows scripts from `'self'` only.
- `src/modes.css` is the only place colours live: one block of custom properties per mode (map bands `--b0`..`--b13`, region colours, card and shadow colours). Components reference `var(--…)`, so a mode change is one attribute write and a style recalc, no React re-render of the map.
- Terminal draws a radar over the contours (`Radar` in `src/components/Hero.tsx`): static SVG rings and bearings plus one CSS `conic-gradient` beam rotated with a transform, so it composites on the GPU. Under `prefers-reduced-motion` the beam and the blips stand still.
- `src/theme/modes.test.ts` fails if a mode misses a token or text drops below 4.5:1.
- The Kernel logo (`src/logo/`) is shared with shailu.is-a.dev.
