# Universe: Shailu's creator hub

One static page for gaming, streaming, vlogs, hiking and every link in one place. Vite, React 19, TypeScript and Tailwind v4, no server. **Every push to `main` goes live** on Cloudflare Pages.

## Commands
- Setup: `npm ci` (Node 22, `.nvmrc`)
- Run: `npm run dev`, then http://localhost:5173
- Fast tests: `npm test`
- Gate, same as CI: `npm run typecheck && npm test && npm run build`

## Rules
- Read `docs/STATE.md` before planning. Update it when a piece of work ends.
- One branch and one pull request per piece of work. Never commit to `main`: it's production.
- Content stays in `src/data/` (`site.ts`, `blog.ts`). `null` means not set yet; never invent a handle, link, rank or date.
- Colors stay in `src/modes.css`, one block per mode. A new token goes in all four modes or `modes.test.ts` fails.
- One view transition at a time: keep the guard in `src/theme/mode.ts`. Without it, fast clicks crash the tab.
- The CSP in `public/_headers` allows scripts from `'self'` only: no inline script. A new embed host goes in `frame-src`.
- No secrets, personal data or machine details (paths, usernames, hardware) in code, docs or commits.

## Where things are
- `src/App.tsx` page, `src/components/` sections, `src/art/` generated artwork, `src/logo/` the Kernel logo shared with the portfolio, `src/blog/` Field notes, `seo.ts` meta tags, robots and sitemap.
- Look, blog format and color modes in detail: `README.md`. Domain steps: `LAUNCH.md`.
