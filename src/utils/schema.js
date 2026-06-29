// JSON-LD structured data builders. All URLs derive from SITE_URL.
import {
  SITE_URL,
  SITE_NAME,
  SITE_LEGAL_NAME,
  absoluteUrl,
  localizedUrl,
  SOCIAL,
} from '../config/site.js'

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: SITE_LEGAL_NAME,
    url: SITE_URL,
    logo: absoluteUrl('favicon.svg'),
    description:
      'Ocean Media is a modern global music company helping artists, labels, producers, and rights holders distribute music, manage catalogs, protect rights, and grow audiences worldwide.',
    sameAs: Object.values(SOCIAL),
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

/** items: [{ name, slug }]  (home is prepended automatically) */
export function breadcrumbSchema(items, lang, homeLabel = 'Home') {
  const crumbs = [{ name: homeLabel, slug: '' }, ...items]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: localizedUrl(c.slug, lang),
    })),
  }
}

export function musicGroupSchema(artist, lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MusicGroup',
    name: artist.name,
    genre: artist.genre,
    url: localizedUrl('artists', lang),
    ...(artist.links ? { sameAs: Object.values(artist.links).filter((u) => u && u !== '#') } : {}),
  }
}

export function musicReleaseSchema(release, lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MusicAlbum',
    name: release.title,
    byArtist: { '@type': 'MusicGroup', name: release.artist },
    datePublished: String(release.year),
    genre: release.genre,
    albumProductionType: release.type,
    url: localizedUrl('releases', lang),
  }
}
