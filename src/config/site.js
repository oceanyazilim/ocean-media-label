// =====================================================================
//  CENTRAL SITE CONFIG — single source of truth for the domain.
//  When the final domain is confirmed, change SITE_URL ONLY here.
//  Every canonical / hreflang / Open Graph / sitemap / JSON-LD URL is
//  derived from this value, so nothing is hardcoded elsewhere.
// =====================================================================

/** Final production domain. Replace this single value when confirmed. */
export const SITE_URL = 'https://example.com'

export const SITE_NAME = 'Ocean Media'
export const SITE_LEGAL_NAME = 'Ocean Media'
export const SITE_TAGLINE = 'Empowering Artists, Labels & Catalogs Worldwide'

// Contact placeholders — replace with real addresses later.
export const CONTACT = {
  general: 'hello@example.com',
  artists: 'artists@example.com',
  labels: 'labels@example.com',
  rights: 'rights@example.com',
  press: 'press@example.com',
}

// Where the forms are delivered. Each value is a URL that accepts a JSON POST
// (your own API route, or a form service such as Formspree / Basin / Getform).
// EMPTY = the form is not delivered anywhere yet — see utils/submitForm.js.
export const FORM_ENDPOINTS = {
  apply: '',
  contact: '',
}

export const SOCIAL = {
  instagram: 'https://instagram.com/',
  youtube: 'https://youtube.com/',
  spotify: 'https://spotify.com/',
  linkedin: 'https://linkedin.com/',
  tiktok: 'https://tiktok.com/',
}

// Supported languages. `en` is the global default + x-default target.
export const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English', dir: 'ltr', ogLocale: 'en_US' },
  { code: 'tr', label: 'Turkish', native: 'Türkçe', dir: 'ltr', ogLocale: 'tr_TR' },
  { code: 'de', label: 'German', native: 'Deutsch', dir: 'ltr', ogLocale: 'de_DE' },
  { code: 'fr', label: 'French', native: 'Français', dir: 'ltr', ogLocale: 'fr_FR' },
  { code: 'it', label: 'Italian', native: 'Italiano', dir: 'ltr', ogLocale: 'it_IT' },
  { code: 'pt', label: 'Portuguese', native: 'Português', dir: 'ltr', ogLocale: 'pt_PT' },
  { code: 'ru', label: 'Russian', native: 'Русский', dir: 'ltr', ogLocale: 'ru_RU' },
]

export const DEFAULT_LANG = 'en'
export const LANGUAGE_CODES = LANGUAGES.map((l) => l.code)

export function isSupportedLang(code) {
  return LANGUAGE_CODES.includes(code)
}

/** Build an absolute URL from a path (always rooted on SITE_URL). */
export function absoluteUrl(path = '/') {
  const clean = String(path).replace(/^\/+/, '')
  return clean ? `${SITE_URL}/${clean}` : SITE_URL
}

/** Build a localized absolute URL, e.g. localizedUrl('about','tr') -> SITE_URL/tr/about */
export function localizedUrl(routePath = '', lang = DEFAULT_LANG) {
  const seg = String(routePath).replace(/^\/+|\/+$/g, '')
  return seg ? absoluteUrl(`${lang}/${seg}`) : absoluteUrl(lang)
}
