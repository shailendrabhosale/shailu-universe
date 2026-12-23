# Launch checklist (WSL)

## 1. Fill these first (src/data/site.ts)
1. YouTube, Twitch, Instagram `handle` + `url` (they become the hero buttons).
2. `contactEmail`: a separate creator inbox.
3. One real `youtubeId` in VIDEOS, your 2-3 games in GAMING, 2 stream slots you will keep.
4. `avatar`: 512x512 photo at public/avatar.webp.
5. Rewrite `headline` / `intro` in your own voice.
Then: `npm test && npm run build`. Unset items are hidden in production.

## 2. Deploy: GitHub repo + Cloudflare Pages Git integration (WSL)
```bash
sudo apt update && sudo apt install -y unzip git
mkdir -p ~/code && cd ~/code
unzip -o /mnt/c/Users/shail/Downloads/universe-site.zip -d universe
cd ~/code/universe
node -v                      # needs 20.19+ or 22.12+; else: nvm install 22
npm ci && npm test && npm run build
git init -b main
git add . && git commit -m "Initial creator hub"
# create an EMPTY repo named shailu-universe on github.com (no README), then:
git remote add origin https://github.com/shailendrabhosale/shailu-universe.git
git push -u origin main
```
Cloudflare dashboard: Workers & Pages > Create > Pages > Connect to Git > shailu-universe.
Build command `npm run build`, output directory `dist`, env var `NODE_VERSION=22`.
Every push to main redeploys.

## 3. Domain (chosen: shailu.is-a.bot)
Ready file: `domain-request/shailu.json` -> goes in the is-a.bot repo as `domains/shailu.json`.
If Pages gives you a different project URL than shailu-universe.pages.dev, change the CNAME.

is-a.bot (free-domains/is-a.bot) follows the is-a.dev process: fork, add a JSON
file in `domains/`, open a PR with a link + screenshot of the live site.
Check the repo's README/PR template for the exact schema first. is-a.dev's format:
```json
{ "owner": { "username": "shailendrabhosale" }, "records": { "CNAME": "shailu-universe.pages.dev" } }
```
After merge: Pages > shailu-universe > Custom domains > add the domain.
Alternative on the same free service you already use: `creator.shailu.is-a.dev`
(file `domains/creator.shailu.json` in is-a-dev/register).
If you change domain, update `SITE.url` and rebuild (canonical, OG, sitemap use it).

## 4. After launch
- Cloudflare Web Analytics: Pages > Metrics > enable (CSP already allows it).
- Link the hub from the About section on shailu.is-a.dev, and the hub links back.
- Put the hub URL in every bio. Use `?utm_source=youtube` etc. to see which bio sends traffic.
