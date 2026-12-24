# Updating ~/code/universe (WSL)

The GitHub repo `shailendrabhosale/shailu-universe` (branch `main`) is the source of truth; every push to `main` redeploys on Cloudflare Pages.
Pull before you edit, so your copy has the latest changes (for example the Kernel logo and colour modes).

```bash
cd ~/code/universe
git pull --rebase --autostash        # brings in main; your uncommitted edits (e.g. src/data/site.ts) are stashed and re-applied
npm ci && npm test && npm run dev    # check http://localhost:5173
# after editing:
git add -A && git commit -m "Describe the change" && git push   # Cloudflare redeploys
```

If the pull stops on a conflict (usually in `src/data/site.ts`): fix the marked lines, then `git add src/data/site.ts && git rebase --continue`.
If `git stash pop` reports a conflict after the rebase, resolve it the same way and run `git stash drop`.
Your content lives in `src/data/site.ts` (links, videos, stream times) and `src/data/blog.ts` (posts; two are marked samples).
Colours live in `src/modes.css`, one block per mode; `npm test` fails if a mode misses a colour or text drops below 4.5:1.
