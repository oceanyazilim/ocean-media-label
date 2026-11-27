import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useI18n } from '../i18n/index.jsx'
import { buildPath } from '../i18n/paths.js'
import { ROUTES } from '../config/routes.js'
import { services } from '../data/services.js'
import { artists } from '../data/artists.js'
import { releases } from '../data/releases.js'
import { legalDocs } from '../data/legal.js'
import { createIndex, search, fold } from '../utils/search.js'
import LocalLink from './LocalLink.jsx'
import CoverArt from './CoverArt.jsx'
import Icon from './Icon.jsx'

const PER_GROUP = 6
const EASE = [0.16, 1, 0.3, 1]
// Display order when two groups score the same.
const KINDS = ['artist', 'release', 'service', 'faq', 'page']

// Bold the part of a title that literally matches what was typed. Skipped
// when folding changed the string length (accented text), where the indexes
// would no longer line up, and for typo matches (nothing literal to mark).
function Highlight({ text, tokens }) {
  const folded = fold(text)
  if (folded.length !== text.length) return text
  const token = tokens.find((tk) => folded.includes(tk))
  if (!token) return text
  const at = folded.indexOf(token)
  return (
    <>
      {text.slice(0, at)}
      <mark>{text.slice(at, at + token.length)}</mark>
      {text.slice(at + token.length)}
    </>
  )
}

// One result row. Artists and releases carry a thumbnail and deep-link to
// their own card (/artists#slug, /releases#slug); the rest are text rows.
function Hit({ item, tokens, index, onPick }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE, delay: Math.min(index, 10) * 0.03 }}
    >
      <LocalLink to={item.to} className={`search-hit${item.media ? ' search-hit--media' : ''}`} onClick={onPick}>
        {item.media && (
          <span className={`search-hit__thumb search-hit__thumb--${item.kind}`}>
            <CoverArt {...item.media} alt="" />
          </span>
        )}
        <span className="search-hit__body">
          {/* Names are proper nouns: lang="en" keeps Turkish from upper-casing i → İ. */}
          <span className="search-hit__title" lang={item.media ? 'en' : undefined}><Highlight text={item.title} tokens={tokens} /></span>
          {item.text && <span className="search-hit__text">{item.text}</span>}
        </span>
        <Icon name="arrow" size={18} className="search-hit__arrow" />
      </LocalLink>
    </motion.li>
  )
}

// Header search panel. Searches the site's own content (roster, catalog,
// services, FAQ, pages, legal documents) with the ranked, typo-tolerant engine
// in utils/search.js — no backend involved. With an empty query it shows the
// roster, so the panel is useful the moment it opens.
export default function SiteSearch({ open, onClose }) {
  const { t, tArr, lang } = useI18n()
  const navigate = useNavigate()
  const panelRef = useRef(null)
  const inputRef = useRef(null)
  const [query, setQuery] = useState('')
  // Typing stays instant; ranking + rendering follow at lower priority.
  const deferredQuery = useDeferredValue(query)

  const { index, labels, roster } = useMemo(() => {
    const legalLabel = t('legalPage.hero.eyebrow')
    const artistItems = artists.map((a) => ({
      kind: 'artist',
      title: a.name,
      text: `${a.genre} · ${a.country}`,
      keywords: [a.genre, a.country],
      body: a.bio,
      to: `artists#${a.slug}`,
      media: { src: a.image, seed: a.seed, title: a.name, artist: a.genre, variant: 'artist' },
    }))
    const items = [
      ...artistItems,
      ...releases.map((r) => ({
        kind: 'release',
        title: r.title,
        text: `${r.artist} · ${r.type} · ${r.date}`,
        keywords: [r.artist, r.genre, r.type, r.date, r.label],
        to: `releases#${r.slug}`,
        media: { src: r.cover, seed: r.seed, title: r.title, artist: r.artist },
      })),
      ...services.map((s) => ({
        kind: 'service',
        title: t(`svc.${s.slug}.name`),
        text: t(`svc.${s.slug}.short`),
        // The page itself still carries the original service name and copy.
        keywords: [s.name, s.tagline],
        body: [t(`svc.${s.slug}.short`), s.short, ...s.included],
        to: `services/${s.slug}`,
      })),
      ...tArr('faq.items').map((it, i) => ({
        kind: 'faq',
        title: it.q,
        body: it.a,
        to: `faq#faq-q-${i}`,
      })),
      // Pages are also findable by what they are about (their SEO title/description).
      ...ROUTES.map((r) => ({
        kind: 'page',
        title: r.key === 'legal' ? legalLabel : t(`nav.${r.key}`),
        keywords: t(`seo.${r.key}.title`),
        body: t(`seo.${r.key}.description`),
        to: r.slug,
      })),
      ...legalDocs.map((d) => ({ kind: 'page', title: d.title, text: d.summary, keywords: legalLabel, body: d.summary, to: `legal/${d.slug}` })),
    ]
    return {
      index: createIndex(items),
      roster: artistItems,
      labels: {
        artist: t('nav.artists'),
        release: t('nav.releases'),
        service: t('nav.services'),
        faq: t('nav.faq'),
        page: t('common.page'),
      },
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang])

  const q = deferredQuery.trim()
  const tokens = useMemo(() => fold(q).split(/\s+/).filter(Boolean), [q])

  // Ranked hits, bucketed by kind; the group holding the best hit comes first.
  const groups = useMemo(() => {
    if (!q) return [{ kind: 'artist', items: roster }]
    const byKind = new Map()
    for (const { item, score } of search(index, q)) {
      const g = byKind.get(item.kind) || { kind: item.kind, top: score, items: [] }
      if (g.items.length < PER_GROUP) g.items.push(item)
      byKind.set(item.kind, g)
    }
    return [...byKind.values()].sort((a, b) => b.top - a.top || KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind))
  }, [q, index, roster])
  const best = q ? groups[0]?.items[0] : null

  useEffect(() => {
    if (open) inputRef.current?.focus()
    else setQuery('')
  }, [open])

  function onSubmit(e) {
    e.preventDefault()
    if (!best) return
    navigate(buildPath(best.to, lang))
    onClose()
  }

  // ↑ / ↓ walk the input and the result links; Escape closes.
  function onKeyDown(e) {
    if (e.key === 'Escape') return onClose()
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    const stops = [inputRef.current, ...panelRef.current.querySelectorAll('.search-hit')]
    const at = stops.indexOf(document.activeElement)
    const next = stops[at + (e.key === 'ArrowDown' ? 1 : -1)]
    if (next) {
      e.preventDefault()
      next.focus()
    }
  }

  let n = 0
  return (
    <div className={`header__search${open ? ' is-open' : ''}`} ref={panelRef} onKeyDown={onKeyDown}>
      <form className="header__search-form" onSubmit={onSubmit} role="search">
        <Icon name="search" size={20} />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`${t('common.search')}…`}
          aria-label={t('common.search')}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
        />
        <button type="button" className="header__icon-btn" aria-label={t('common.close')} onClick={onClose}>
          <Icon name="close" size={20} />
        </button>
      </form>

      <div className="header__search-results" aria-live="polite">
        {q && groups.length === 0 && <p className="search-empty">{t('common.noResults')}</p>}
        {/* Re-keyed per query so each new set of results animates in. */}
        {open && groups.map((g) => (
          <section className={`search-group search-group--${g.kind}`} key={`${g.kind}-${q}`}>
            <h2 className="search-group__label">{labels[g.kind]}</h2>
            <ul className="search-group__list">
              {g.items.map((item) => (
                <Hit key={item.to + item.title} item={item} tokens={tokens} index={n++} onPick={onClose} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
