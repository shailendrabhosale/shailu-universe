import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { seo } from './seo'

// base './' keeps asset paths relative, so the same build works on
// Cloudflare Pages, a sub-path, or a local file preview.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), seo()],
  build: { target: 'es2022', sourcemap: false },
  test: { environment: 'node' },
})
