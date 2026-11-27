import { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { LANGUAGES, isSupportedLang } from '../config/site.js'
import { useI18n, loadLocale } from '../i18n/index.jsx'
import Icon from './Icon.jsx'

/** Compute the equivalent path in another language (same page). */
export function swapLang(pathname, nextLang) {
  const parts = pathname.split('/').filter(Boolean)
  if (parts.length && isSupportedLang(parts[0])) parts[0] = nextLang
  else parts.unshift(nextLang)
  return '/' + parts.join('/')
}

/**
 * Returns switchTo(code): loads that language's dictionary, then navigates to
 * the same page in it — so the page never flashes in English in between.
 */
export function useSwitchLanguage() {
  const { lang } = useI18n()
  const navigate = useNavigate()
  const location = useLocation()
  return (code) => {
    if (code === lang) return
    const go = () => navigate(swapLang(location.pathname, code) + location.search + location.hash)
    // Navigate even if the chunk fails: the provider retries, English shows meanwhile.
    loadLocale(code).then(go, go)
  }
}

export default function LanguageSwitcher() {
  const { lang, t } = useI18n()
  const switchTo = useSwitchLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const btnRef = useRef(null)

  useEffect(() => {
    function onDoc(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  function onKeyDown(e) {
    if (e.key === 'Escape' && open) {
      setOpen(false)
      btnRef.current?.focus()
    }
  }

  const current = LANGUAGES.find((l) => l.code === lang)

  function pick(code) {
    setOpen(false)
    switchTo(code)
  }

  return (
    <div className="lang" ref={ref} onKeyDown={onKeyDown}>
      <button
        ref={btnRef}
        className="lang__btn"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('common.selectLanguage')}
      >
        <Icon name="globe" size={16} />
        <span>{current?.code.toUpperCase()}</span>
      </button>
      {open && (
        <div className="lang__menu glass" role="listbox" aria-label={t('common.language')}>
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              className={`lang__opt${l.code === lang ? ' is-active' : ''}`}
              role="option"
              aria-selected={l.code === lang}
              lang={l.code}
              onClick={() => pick(l.code)}
            >
              <span>{l.native}</span>
              <small>{l.code}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
