import { DEFAULT_LANG } from '../config/site.js'

/** Build a localized in-app path: ('about','tr') -> '/tr/about' */
export function buildPath(slug = '', lang = DEFAULT_LANG) {
  const seg = String(slug).replace(/^\/+|\/+$/g, '')
  return seg ? `/${lang}/${seg}` : `/${lang}`
}
