import { Helmet } from 'react-helmet-async'
import { useI18n } from '../i18n/index.jsx'
import {
  LANGUAGES,
  DEFAULT_LANG,
  SITE_NAME,
  localizedUrl,
  absoluteUrl,
} from '../config/site.js'

/**
 * Per-page, per-language SEO head.
 *
 * @param {string} slug  Page slug WITHOUT lang prefix ('' = home, 'about', 'services/label-services')
 * @param {string} title Resolved page title
 * @param {string} description Resolved meta description
 * @param {string} [image] OG image path (defaults to /og-default.png)
 * @param {string} [type] OG type (default 'website')
 * @param {object|object[]} [jsonLd] Structured data object(s)
 * @param {boolean} [noindex]
 */
export default function Seo({ slug = '', title, description, image, type = 'website', jsonLd, noindex }) {
  const { lang, meta } = useI18n()
  const canonical = localizedUrl(slug, lang)
  // Default OG image is an SVG placeholder; replace with a 1200×630 PNG/JPG
  // (recommended for best social-card support) and update this default.
  const ogImage = absoluteUrl(image || 'og-default.svg')

  // hreflang alternates: one per supported language + x-default -> English.
  const alternates = LANGUAGES.map((l) => ({ lang: l.code, url: localizedUrl(slug, l.code) }))

  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []

  return (
    <Helmet>
      <html lang={lang} dir={meta.dir} />
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}

      <link rel="canonical" href={canonical} />
      {alternates.map((a) => (
        <link key={a.lang} rel="alternate" hrefLang={a.lang} href={a.url} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={localizedUrl(slug, DEFAULT_LANG)} />

      {/* Open Graph */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content={meta.ogLocale} />
      {LANGUAGES.filter((l) => l.code !== lang).map((l) => (
        <meta key={l.code} property="og:locale:alternate" content={l.ogLocale} />
      ))}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {blocks.map((block, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(block)}</script>
      ))}
    </Helmet>
  )
}
