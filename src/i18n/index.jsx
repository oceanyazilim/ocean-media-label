import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { DEFAULT_LANG, LANGUAGES, isSupportedLang } from '../config/site.js'

// English ships in the main bundle: it is the default language and the
// fallback for any key missing elsewhere. Every other language is its own
// chunk, fetched only when a visitor actually uses it (see loadLocale).
import en from '../locales/en.json'
import enExtra from '../locales/extra/en.json'

// Each language has two files that are deep-merged into one dictionary:
//   locales/<lang>.json        — pages, forms, SEO, shared UI strings
//   locales/extra/<lang>.json  — the revised homepage sections, header nav,
//                                service names, search and form messages
// Keep ALL user-facing text in these files (no hardcoded strings in JSX).
const baseLoaders = import.meta.glob(['../locales/*.json', '!../locales/en.json'])
const extraLoaders = import.meta.glob(['../locales/extra/*.json', '!../locales/extra/en.json'])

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

// Loaded dictionaries, by language code.
const DICTS = { en: deepMerge(en, enExtra) }
const pending = {}

export const hasLocale = (lang) => Boolean(DICTS[lang])

/**
 * Make a language's dictionary available. Resolves immediately when it is
 * already loaded; concurrent calls share one request. Call it BEFORE showing
 * a language (app start, language switch) so nothing flashes in English.
 */
export function loadLocale(lang) {
  if (DICTS[lang] || !isSupportedLang(lang)) return Promise.resolve()
  pending[lang] ||= Promise.all([
    baseLoaders[`../locales/${lang}.json`](),
    extraLoaders[`../locales/extra/${lang}.json`](),
  ])
    .then(([base, extra]) => {
      DICTS[lang] = deepMerge(base.default, extra.default)
    })
    .finally(() => {
      delete pending[lang]
    })
  return pending[lang]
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

  // Safety net: main.jsx and the language switchers preload the dictionary
  // before a language is shown. If one is reached some other way, load it
  // now and re-render (English shows in the meantime).
  const [, setLoaded] = useState(0)
  useEffect(() => {
    if (hasLocale(lang)) return
    let alive = true
    loadLocale(lang).then(() => alive && setLoaded((n) => n + 1), () => {})
    return () => { alive = false }
  }, [lang])
  const ready = hasLocale(lang)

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
    // `ready` so consumers re-read their strings once a late dictionary lands
    [lang, meta, ready]
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}
