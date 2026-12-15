// Renders every route to static HTML so search engines get full content and
// meta tags without running JavaScript. Also writes sitemap.xml and robots.txt.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const { render, routes, headHtml, site, projects } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const page = (url) => template.replace('<!--head-->', headHtml(url)).replace('<!--app-->', render(url))

for (const url of routes) {
  const dir = path.join(dist, url)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), page(url))
  console.log('  prerendered', url)
}
fs.writeFileSync(path.join(dist, '404.html'), page('/404'))

const today = new Date().toISOString().slice(0, 10)
const imgFor = (u) => projects.find((p) => `/projects/${p.slug}` === u)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routes
  .map((u) => {
    const p = imgFor(u)
    const img = p ? p.images.map((im) => `\n    <image:image><image:loc>${site.url}${im.src}</image:loc></image:image>`).join('') : ''
    return `  <url>\n    <loc>${site.url}${u === '/' ? '/' : u + '/'}</loc>\n    <lastmod>${today}</lastmod>${img}\n  </url>`
  })
  .join('\n')}
</urlset>
`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`)
fs.writeFileSync(path.join(dist, '.nojekyll'), '')
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log('  wrote sitemap.xml, robots.txt, 404.html')
