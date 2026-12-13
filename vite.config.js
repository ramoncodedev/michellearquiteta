import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { NOT_FOUND, ROUTES } from './src/data/seo.js'

const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

// Gera uma página HTML por rota (para o WhatsApp/Google lerem sem JavaScript),
// além de 404.html, sitemap.xml e robots.txt.
function seo(siteUrl) {
  const sitemap = () =>
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${ROUTES.map((r) => `  <url><loc>${siteUrl}${r.path}</loc></url>`).join('\n')}\n</urlset>\n`
  const robots = () => `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`

  const page = (html, meta) => {
    const attr = (re, value) => (html = html.replace(re, (_, a, b) => a + esc(value) + b))
    html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${esc(meta.title)}</title>`)
    attr(/(<meta name="description" content=")[^"]*(")/, meta.description)
    attr(/(<meta property="og:title" content=")[^"]*(")/, meta.title)
    attr(/(<meta property="og:description" content=")[^"]*(")/, meta.description)
    attr(/(<meta property="og:image" content=")[^"]*(")/, siteUrl + meta.image)
    if (meta.path) {
      attr(/(<link rel="canonical" href=")[^"]*(")/, siteUrl + meta.path)
      attr(/(<meta property="og:url" content=")[^"]*(")/, siteUrl + meta.path)
      return html
    }
    return html
      .replace(/\s*<link rel="canonical"[^>]*>/, '')
      .replace(/\s*<meta property="og:url"[^>]*>/, '')
      .replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>')
  }

  let outDir = 'dist'
  return {
    name: 'seo',
    configResolved: (c) => (outDir = c.build.outDir),
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = { '/sitemap.xml': [sitemap, 'application/xml'], '/robots.txt': [robots, 'text/plain'] }[req.url]
        if (!file) return next()
        res.setHeader('Content-Type', `${file[1]}; charset=utf-8`)
        res.end(file[0]())
      })
    },
    closeBundle() {
      const index = path.join(outDir, 'index.html')
      if (!fs.existsSync(index)) return
      const html = fs.readFileSync(index, 'utf8')
      for (const route of ROUTES.filter((r) => r.path !== '/')) {
        const dir = path.join(outDir, route.path)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, 'index.html'), page(html, route))
      }
      fs.writeFileSync(path.join(outDir, '404.html'), page(html, NOT_FOUND))
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap())
      fs.writeFileSync(path.join(outDir, 'robots.txt'), robots())
    },
  }
}

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
  const siteUrl = (env.SITE_URL || vercel || 'http://localhost:5190').replace(/\/+$/, '')
  if (command === 'build' && !env.SITE_URL) console.warn(`\n[seo] SITE_URL não definido, usando ${siteUrl}. Defina o domínio antes de publicar.\n`)

  return {
    plugins: [react(), seo(siteUrl)],
    define: { __SITE_URL__: JSON.stringify(siteUrl) },
    server: { port: 5190 },
    preview: { port: 5191 },
  }
})
