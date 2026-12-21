import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION } from './src/data/seo.js'
import { projects } from './src/data/Projects.js'

// Search engine files, built from src/data/seo.js so the address is written
// once. index.html carries %SITE_URL%, %SITE_TITLE% and %SITE_DESCRIPTION%
// placeholders; robots.txt and sitemap.xml are generated at build time and
// list the home page plus every case study.
function seo() {
  const today = new Date().toISOString().slice(0, 10)
  const pages = ['/', ...projects.map((p) => `/work/${p.slug}`)]

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (path) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${path === '/' ? '1.0' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`
  const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`

  return {
    name: 'seo',
    transformIndexHtml: (html) =>
      html
        .replaceAll('%SITE_URL%', SITE_URL)
        .replaceAll('%SITE_TITLE%', SITE_TITLE)
        .replaceAll('%SITE_DESCRIPTION%', SITE_DESCRIPTION),
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
  server: {
    open: true,   // ✅ browser automatically open
  }
})
