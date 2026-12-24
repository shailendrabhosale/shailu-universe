# Updating an existing ~/code/universe without losing your edits (WSL)

Your `src/data/site.ts` (handles, videos, etc.) is kept. Everything else is replaced.
The site no longer shows any gaming setup, and step 4 removes the old setup line from your copy.

```bash
cd ~/code/universe
cp src/data/site.ts ~/site.ts.backup            # 1. safety copy of your content
rm -rf /tmp/universe-new && mkdir -p /tmp/universe-new
unzip -q "/mnt/c/Users/shail/Downloads/universe-site.zip" -d /tmp/universe-new   # 2.
rsync -a --exclude node_modules --exclude .git --exclude dist \
      --exclude src/data/site.ts /tmp/universe-new/ ~/code/universe/            # 3.
sed -i '/Real setup, edit freely/d; /^  setup: \[/d' src/data/site.ts          # 4. drop setup lines
grep -n "setup" src/data/site.ts || echo "site.ts is clean"
rm -f src/components/Hive.tsx
npm ci && npm test && npm run dev                                              # 5. check localhost:5173
git add -A && git commit -m "Cinematic landing, blog, no setup details" && git push   # Cloudflare redeploys
```
If `rsync` is missing: `sudo apt install -y rsync`.
New file: `src/data/blog.ts` holds your blog posts (two marked sample posts to replace).
