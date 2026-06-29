// =====================================================================
//  SITEMAP + ROBOTS GENERATOR
//  Builds public/sitemap.xml (with hreflang alternates for all languages)
//  and public/robots.txt. Reads SITE_URL from src/config/site.js so the
//  domain is never duplicated. Run: `npm run sitemap`.
//  (Re-run after changing SITE_URL or adding routes/services/legal docs.)
// =====================================================================
import { writeFileSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')

// Pull SITE_URL + language list straight from the source config (no dup).
const cfg = readFileSync(resolve(root, 'src/config/site.js'), 'utf8')
const SITE_URL = (cfg.match(/SITE_URL\s*=\s*'([^']+)'/) || [])[1] || 'https://example.com'
const LANGS = [...cfg.matchAll(/code:\s*'([a-z]{2})'/g)].map((m) => m[1])
const DEFAULT_LANG = (cfg.match(/DEFAULT_LANG\s*=\s*'([a-z]{2})'/) || [])[1] || 'en'

const SERVICE_SLUGS = [
  'music-distribution', 'label-services', 'artist-development', 'rights-management',
  'youtube-content-id', 'catalog-management', 'catalog-transfer', 'marketing-playlisting', 'royalty-reporting',
]
const LEGAL_SLUGS = [
  'privacy-policy', 'terms-of-service', 'copyright-policy', 'content-id-policy', 'infringement-claims', 'submission-policy',
]
const BASE = ['', 'about', 'services', 'artists', 'releases', 'partners', 'apply', 'faq', 'contact', 'legal']

const paths = [
  ...BASE,
  ...SERVICE_SLUGS.map((s) => `services/${s}`),
  ...LEGAL_SLUGS.map((s) => `legal/${s}`),
]

const loc = (lang, p) => `${SITE_URL}/${lang}${p ? '/' + p : ''}`

let urls = ''
for (const p of paths) {
  for (const lang of LANGS) {
    const alternates = LANGS.map(
      (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${loc(l, p)}"/>`
    ).join('\n')
    urls += `  <url>
    <loc>${loc(lang, p)}</loc>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${loc(DEFAULT_LANG, p)}"/>
    <changefreq>weekly</changefreq>
    <priority>${p === '' ? '1.0' : '0.7'}</priority>
  </url>\n`
  }
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}</urlset>\n`

const robots = `# Ocean Media — robots.txt
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`

writeFileSync(resolve(root, 'public/sitemap.xml'), sitemap)
writeFileSync(resolve(root, 'public/robots.txt'), robots)
console.log(`Generated sitemap.xml (${paths.length} paths × ${LANGS.length} langs = ${paths.length * LANGS.length} URLs) and robots.txt for ${SITE_URL}`)
