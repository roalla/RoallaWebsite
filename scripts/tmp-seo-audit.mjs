import { JSDOM } from 'jsdom'
import { writeFileSync } from 'node:fs'

const local = process.env.BASE_URL ?? 'http://localhost:3200'
const prod = 'https://www.roalla.com'
const toLocal = (url) => url.replace(prod, local)

const sitemapXml = await (await fetch(`${local}/sitemap.xml`)).text()
const urls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const issues = []
const titles = new Map()
const descriptions = new Map()
const internalLinks = new Map()
const add = (url, kind, detail = '') => issues.push({ url: url.replace(prod, ''), kind, detail })

async function audit(url) {
  const res = await fetch(toLocal(url), { redirect: 'manual' })
  if (res.status !== 200) return add(url, 'status', String(res.status))
  const html = await res.text()
  const doc = new JSDOM(html).window.document
  const meta = (sel) => doc.querySelector(sel)?.getAttribute('content') ?? ''
  const path = url.replace(prod, '')
  const locale = path.split('/')[1]

  const title = doc.querySelector('title')?.textContent?.trim() ?? ''
  if (!title) add(url, 'title-missing')
  else if (title.length > 65) add(url, 'title-long', `${title.length}: ${title}`)
  else if (title.length < 20) add(url, 'title-short', title)
  titles.set(title, [...(titles.get(title) ?? []), path])

  const desc = meta('meta[name="description"]')
  if (!desc) add(url, 'description-missing')
  else if (desc.length > 165) add(url, 'description-long', `${desc.length}`)
  else if (desc.length < 70) add(url, 'description-short', `${desc.length}: ${desc}`)
  descriptions.set(desc, [...(descriptions.get(desc) ?? []), path])

  const robots = meta('meta[name="robots"]')
  if (/noindex/i.test(robots)) add(url, 'noindex-in-sitemap', robots)

  const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? ''
  if (!canonical) add(url, 'canonical-missing')
  else if (canonical.replace(/\/$/, '') !== url.replace(/\/$/, '')) add(url, 'canonical-mismatch', canonical)

  const alternates = [...doc.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => l.getAttribute('hreflang'))
  for (const lang of ['en', 'fr', 'x-default']) if (!alternates.includes(lang)) add(url, 'hreflang-missing', lang)

  const htmlLang = doc.documentElement.getAttribute('lang')
  if (!htmlLang?.startsWith(locale)) add(url, 'html-lang', `${htmlLang}`)

  const h1s = [...doc.querySelectorAll('h1')].map((h) => h.textContent.trim())
  if (h1s.length !== 1) add(url, 'h1-count', `${h1s.length}: ${h1s.join(' | ').slice(0, 120)}`)

  for (const prop of ['og:title', 'og:description', 'og:image', 'og:url']) if (!meta(`meta[property="${prop}"]`)) add(url, 'og-missing', prop)
  if (!meta('meta[name="twitter:card"]')) add(url, 'twitter-card-missing')

  const types = []
  for (const s of doc.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const data = JSON.parse(s.textContent)
      const walk = (node) => {
        if (Array.isArray(node)) return node.forEach(walk)
        if (node && typeof node === 'object') {
          if (node['@type']) types.push([].concat(node['@type']).join('+'))
          if (node['@graph']) walk(node['@graph'])
        }
      }
      walk(data)
    } catch (e) {
      add(url, 'jsonld-invalid', e.message)
    }
  }
  if (!types.length) add(url, 'jsonld-missing')
  if (path !== `/${locale}` && !types.includes('BreadcrumbList')) add(url, 'breadcrumb-jsonld-missing')
  if (types.filter((t) => t === 'FAQPage').length > 1) add(url, 'faqpage-duplicate')

  for (const img of doc.querySelectorAll('img:not([alt])')) add(url, 'img-no-alt', img.getAttribute('src')?.slice(0, 80))

  for (const a of doc.querySelectorAll('a[href]')) {
    const href = a.getAttribute('href')
    if (!href.startsWith('/') || href.startsWith('//')) continue
    const clean = href.split('#')[0].split('?')[0]
    if (!clean || /\.(pdf|xml|txt|png|jpg|webp|svg|ics)$/i.test(clean)) continue
    internalLinks.set(clean, [...(internalLinks.get(clean) ?? []), path])
  }
}

const queue = [...urls]
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) {
    const url = queue.shift()
    try { await audit(url) } catch (e) { add(url, 'fetch-error', e.message) }
  }
}))

for (const [title, paths] of titles) if (title && paths.length > 1) add(paths[0], 'title-duplicate', `${title} :: ${paths.join(', ')}`)
for (const [desc, paths] of descriptions) if (desc && paths.length > 1) add(paths[0], 'description-duplicate', `${paths.join(', ')}`)

const sitemapPaths = new Set(urls.map((u) => u.replace(prod, '').replace(/\/$/, '')))
const linkQueue = [...internalLinks.keys()].filter((p) => !sitemapPaths.has(p.replace(/\/$/, '')))
await Promise.all(Array.from({ length: 6 }, async () => {
  while (linkQueue.length) {
    const p = linkQueue.shift()
    const res = await fetch(local + p, { redirect: 'manual' }).catch(() => null)
    const status = res?.status ?? 0
    if (status >= 400 || status === 0) add(p, 'broken-internal-link', `${status} from ${internalLinks.get(p).slice(0, 3).join(', ')}`)
    else if (status >= 300) {
      const loc = res.headers.get('location') ?? ''
      if (!/\/(en|fr)(\/|$)/.test(p) || !/hub|auth|private|delivery/.test(loc)) add(p, 'redirecting-internal-link', `${status} -> ${loc} from ${internalLinks.get(p).slice(0, 2).join(', ')}`)
    }
  }
}))

const summary = {}
for (const i of issues) summary[i.kind] = (summary[i.kind] ?? 0) + 1
writeFileSync(process.argv[2] ?? 'seo-audit.json', JSON.stringify({ pages: urls.length, summary, issues }, null, 2))
console.log({ pages: urls.length, summary })
