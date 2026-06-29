import { createContext, useContext, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { DEFAULT_LANG, LANGUAGES, isSupportedLang } from '../config/site.js'

import en from '../locales/en.json'
import tr from '../locales/tr.json'
import de from '../locales/de.json'
import fr from '../locales/fr.json'
import it from '../locales/it.json'
import pt from '../locales/pt.json'
import ru from '../locales/ru.json'
import { extra } from '../locales/extra.js'

/** Recursively merge `src` into `target` (objects deep-merged, others overwritten). */
function deepMerge(target, src) {
  if (!src) return target
  const out = Array.isArray(target) ? [...target] : { ...target }
  for (const key of Object.keys(src)) {
    const sv = src[key]
    const tv = out[key]
    if (sv && typeof sv === 'object' && !Array.isArray(sv) && tv && typeof tv === 'object' && !Array.isArray(tv)) {
      out[key] = deepMerge(tv, sv)
    } else {
      out[key] = sv
    }
  }
  return out
}

const DICTS = {
  en: deepMerge(en, extra.en),
  tr: deepMerge(tr, extra.tr),
  de: deepMerge(de, extra.de),
  fr: deepMerge(fr, extra.fr),
  it: deepMerge(it, extra.it),
  pt: deepMerge(pt, extra.pt),
  ru: deepMerge(ru, extra.ru),
}

const I18nContext = createContext({ lang: DEFAULT_LANG })

/** Safe dot-path getter: get(obj, 'a.b.c') */
function get(obj, path) {
  return path.split('.').reduce((acc, k) => (acc == null ? undefined : acc[k]), obj)
}

/**
 * Resolve a translation key.
 * 1. Look in the active locale.
 * 2. Fall back to English (so a partially-translated long-form page
 *    never renders blank — standard i18n behaviour).
 * 3. Fall back to the key itself (dev signal).
 * Supports {placeholder} interpolation via `vars`.
 */
export function translate(lang, key, vars) {
  let value = get(DICTS[lang] || DICTS[DEFAULT_LANG], key)
  if (value === undefined) value = get(DICTS[DEFAULT_LANG], key)
  if (value === undefined) return key
  if (vars && typeof value === 'string') {
    return value.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : `{${k}}`))
  }
  return value
}

export function LanguageProvider({ children }) {
  const { lang: rawLang } = useParams()
  const lang = isSupportedLang(rawLang) ? rawLang : DEFAULT_LANG
  const meta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0]

  const value = useMemo(
    () => ({
      lang,
      meta,
      t: (key, vars) => translate(lang, key, vars),
      // tArr: resolve a key expected to be an array (lists, bullet points)
      tArr: (key) => {
        const v = translate(lang, key)
        return Array.isArray(v) ? v : []
      },
      // tRaw: resolve to whatever type the locale holds (objects, arrays)
      tRaw: (key) => translate(lang, key),
    }),
    [lang, meta]
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}
