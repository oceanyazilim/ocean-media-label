// =====================================================================
//  ROUTE REGISTRY — the single list of all pages.
//  Drives: router, header nav, footer links, breadcrumbs, sitemap,
//  and hreflang alternates. Slugs are stable across languages
//  (only the /:lang prefix changes), which keeps routing robust.
// =====================================================================

// Service detail pages are data-driven (see data/services.js -> slug).
export const SERVICE_SLUGS = [
  'music-distribution',
  'label-services',
  'artist-development',
  'rights-management',
  'youtube-content-id',
  'catalog-management',
  'catalog-transfer',
  'marketing-playlisting',
  'royalty-reporting',
]

// Legal documents are data-driven (see data/legal.js -> slug).
export const LEGAL_SLUGS = [
  'privacy-policy',
  'terms-of-service',
  'copyright-policy',
  'content-id-policy',
  'infringement-claims',
  'submission-policy',
]

// Top-level routes. `nav` = appears in primary header nav.
// `key` maps to locale strings (nav.<key>, seo.<key>).
export const ROUTES = [
  { key: 'home', slug: '', nav: true },
  { key: 'about', slug: 'about', nav: true },
  { key: 'services', slug: 'services', nav: true, hasDropdown: true },
  { key: 'artists', slug: 'artists', nav: true },
  { key: 'releases', slug: 'releases', nav: true },
  { key: 'partners', slug: 'partners', nav: true },
  { key: 'apply', slug: 'apply', nav: true },
  { key: 'faq', slug: 'faq', nav: false },
  { key: 'contact', slug: 'contact', nav: false },
  { key: 'legal', slug: 'legal', nav: false },
]

// Every indexable path (slug only, no lang prefix) for sitemap building.
export function allPaths() {
  const base = ROUTES.map((r) => r.slug)
  const services = SERVICE_SLUGS.map((s) => `services/${s}`)
  const legal = LEGAL_SLUGS.map((s) => `legal/${s}`)
  return [...base, ...services, ...legal].filter((p, i, a) => a.indexOf(p) === i)
}
