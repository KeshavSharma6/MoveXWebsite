import fs from 'fs'
import path from 'path'
import { fileURLToPath, pathToFileURL } from 'url'
import { allRoutesMeta, SITE_URL } from '../src/data/routesMeta.js'
import { buildFaqPageSchema, buildOrganizationSchema, buildWebSiteSchema } from '../src/data/seoSchema.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const ssrDir = path.join(rootDir, 'dist-ssr')

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function buildFontPreloadLinks() {
  const assetsDir = path.join(distDir, 'assets')
  if (!fs.existsSync(assetsDir)) return ''
  const files = fs.readdirSync(assetsDir)

  // Preload only hero display + body Latin fonts (skip mono font so critical bandwidth stays tight)
  const criticalFontFiles = files.filter(
    (f) =>
      f.endsWith('.woff2') &&
      (f.startsWith('schibsted-grotesk-latin-') || f.startsWith('hanken-grotesk-latin-'))
  )

  return criticalFontFiles
    .map((f) => `  <link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
    .join('\n')
}

function buildJsonLdBlock(isHome) {
  const orgJson = JSON.stringify(buildOrganizationSchema(), null, 2)
  JSON.parse(orgJson) // Fail build if malformed

  const blocks = [
    `  <script type="application/ld+json">\n${orgJson}\n  </script>`
  ]

  if (isHome) {
    const webSiteJson = JSON.stringify(buildWebSiteSchema(), null, 2)
    JSON.parse(webSiteJson)
    blocks.push(`  <script type="application/ld+json">\n${webSiteJson}\n  </script>`)

    const faqJson = JSON.stringify(buildFaqPageSchema(), null, 2)
    JSON.parse(faqJson) // Fail build if malformed
    blocks.push(`  <script type="application/ld+json">\n${faqJson}\n  </script>`)
  }

  return blocks.join('\n')
}

function applyRouteHead(templateHtml, { routePath, title, description, isHome }) {
  const safeTitle = escapeAttr(title)
  const safeDesc = escapeAttr(description)
  const canonicalUrl = `${SITE_URL}${routePath === '/' ? '/' : routePath}`

  return templateHtml
    .replace(/<title>.*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(/<meta name="title" content=".*?"\s*\/>/, `<meta name="title" content="${safeTitle}" />`)
    .replace(/<meta name="description" content=".*?"\s*\/>/, `<meta name="description" content="${safeDesc}" />`)
    .replace(/<link rel="canonical" href=".*?"\s*\/>/, `<link rel="canonical" href="${canonicalUrl}" />`)
    .replace(/<meta property="og:url" content=".*?"\s*\/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
    .replace(/<meta property="og:title" content=".*?"\s*\/>/, `<meta property="og:title" content="${safeTitle}" />`)
    .replace(/<meta property="og:description" content=".*?"\s*\/>/, `<meta property="og:description" content="${safeDesc}" />`)
    .replace(/<meta name="twitter:url" content=".*?"\s*\/>/, `<meta name="twitter:url" content="${canonicalUrl}" />`)
    .replace(/<meta name="twitter:title" content=".*?"\s*\/>/, `<meta name="twitter:title" content="${safeTitle}" />`)
    .replace(/<meta name="twitter:description" content=".*?"\s*\/>/, `<meta name="twitter:description" content="${safeDesc}" />`)
    .replace(
      /<!-- BUILD:JSONLD_START -->[\s\S]*?<!-- BUILD:JSONLD_END -->/,
      buildJsonLdBlock(isHome)
    )
}

function generateSitemapXml(routes) {
  const lastmod = new Date().toISOString().slice(0, 10)
  const urls = routes
    .map((route) => {
      const loc = `${SITE_URL}${route.path === '/' ? '/' : route.path}`
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${route.changefreq || 'monthly'}</changefreq>`,
        `    <priority>${route.priority || '0.7'}</priority>`,
        '  </url>'
      ].join('\n')
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

async function run() {
  const templatePath = path.join(distDir, 'index.html')
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html missing. Run `vite build` first.')
  }

  let baseTemplate = fs.readFileSync(templatePath, 'utf-8')
  const fontPreloads = buildFontPreloadLinks()
  baseTemplate = baseTemplate.replace('<!-- BUILD:FONT_PRELOADS -->', fontPreloads)

  const serverEntry = fs.existsSync(path.join(ssrDir, 'entry-server.mjs'))
    ? path.join(ssrDir, 'entry-server.mjs')
    : path.join(ssrDir, 'entry-server.js')

  const { render } = await import(pathToFileURL(serverEntry).href)

  for (const route of allRoutesMeta) {
    const isHome = route.path === '/'
    const { html: appHtml } = render(route.path)

    const withMeta = applyRouteHead(baseTemplate, {
      routePath: route.path,
      title: route.title,
      description: route.description,
      isHome
    })

    const finalHtml = withMeta.replace('<!-- SSR:OUTLET -->', appHtml)

    if (isHome) {
      fs.writeFileSync(templatePath, finalHtml)
    } else {
      const routeDir = path.join(distDir, route.path.replace(/^\/+/, ''))
      fs.mkdirSync(routeDir, { recursive: true })
      fs.writeFileSync(path.join(routeDir, 'index.html'), finalHtml)
    }
  }

  // Prerender 404.html fallback for GitHub Pages unknown paths
  const { html: notFoundHtml } = render('/not-found')
  const notFoundPage = applyRouteHead(baseTemplate, {
    routePath: '/404',
    title: 'Route Not Found — MoveXLabs',
    description: 'The requested page could not be found on MoveXLabs.',
    isHome: false
  }).replace('<!-- SSR:OUTLET -->', notFoundHtml)
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundPage)

  // Auto-generate sitemap.xml with lastmod dates from the route registry
  const sitemapXml = generateSitemapXml(allRoutesMeta)
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml)
  fs.writeFileSync(path.join(rootDir, 'public/sitemap.xml'), sitemapXml)

  // Remove temporary SSR bundle folder so dist stays clean
  fs.rmSync(ssrDir, { recursive: true, force: true })

  console.log(`Prerendered ${allRoutesMeta.length} routes + 404.html + sitemap.xml cleanly.`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
