import { useState, useEffect, useRef } from 'react'
import { useLocation, Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence, useScroll } from 'framer-motion'
import { useI18n } from '../i18n/index.jsx'
import { buildPath } from '../i18n/paths.js'
import { LANGUAGES } from '../config/site.js'
import { swapLang, useSwitchLanguage } from './LanguageSwitcher.jsx'
import LocalLink from './LocalLink.jsx'
import LanguageSwitcher from './LanguageSwitcher.jsx'
import SiteSearch from './SiteSearch.jsx'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'

// Section-based nav (label concept). Each item scrolls to a home section.
const NAV = [
  { key: 'roster', id: 'roster' },
  { key: 'workWith', id: 'work-with' },
  { key: 'catalog', id: 'catalog' },
  { key: 'whoWeAre', id: 'who-we-are' },
  { key: 'news', id: 'news' },
]

const EASE = [0.16, 1, 0.3, 1]
// Switch to the solid bar when the next section is this close to the top.
const HEADER_SWITCH_PX = 80

// Header with two states. Over the home hero it is transparent with white
// text; once the hero has been scrolled past (and on every other page) it is
// a full-width bar whose background covers the whole top strip. It stays
// fixed in place at all times; the line along its bottom edge tracks page
// scroll progress.
export default function Header() {
  const { lang, t } = useI18n()
  const location = useLocation()
  const searchBtnRef = useRef(null)
  const switchTo = useSwitchLanguage()
  const { scrollYProgress } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const [hoverKey, setHoverKey] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const isHome = location.pathname.replace(/\/+$/, '') === buildPath('', lang).replace(/\/+$/, '')
  const overHero = isHome && !pastHero && !mobileOpen && !searchOpen

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      // The hero ends where the section after it reaches the header. (Measured
      // on that section: the hero itself stays pinned in the home scene stack.)
      const afterHero = document.getElementById('hero')?.nextElementSibling
      setPastHero(afterHero ? afterHero.getBoundingClientRect().top <= HEADER_SWITCH_PX : true)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
    // Re-measure on every page: the hero only exists on home.
  }, [location.pathname])

  // Any navigation (including a hash change on the same page) closes overlays.
  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
  }, [location.key])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  // The burger only exists below 1081px (see CSS) — never leave the menu (and
  // the body scroll lock) open after resizing up to the desktop nav.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1081px)')
    const onChange = () => { if (mq.matches) setMobileOpen(false) }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Client-side link to a home section; Layout scrolls to the hash.
  const sectionTo = (id) => ({ pathname: buildPath('', lang), hash: `#${id}` })
  const closeMenu = () => setMobileOpen(false)
  const closeSearch = () => {
    setSearchOpen(false)
    searchBtnRef.current?.focus()
  }

  return (
    <>
      <header className={`header${scrolled ? ' is-scrolled' : ''}${overHero ? ' header--over' : ''}`}>
        <div className="header__inner">
          <LocalLink to="" className="brand" aria-label="Ocean Media — home"><Logo light={overHero} /></LocalLink>

          <nav className="nav" aria-label="Primary" onMouseLeave={() => setHoverKey(null)}>
            {NAV.map((item) => (
              <Link
                key={item.key}
                to={sectionTo(item.id)}
                className="nav__link"
                onMouseEnter={() => setHoverKey(item.key)}
                onFocus={() => setHoverKey(item.key)}
                onBlur={() => setHoverKey(null)}
              >
                {/* One shared highlight that glides between links. */}
                {hoverKey === item.key && (
                  <motion.span
                    layoutId="nav-pill"
                    className="nav__pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="nav__label">{t(`nav.${item.key}`)}</span>
              </Link>
            ))}
          </nav>

          <div className="header__actions">
            <button
              ref={searchBtnRef}
              className="header__icon-btn"
              aria-label={t('common.search')}
              aria-expanded={searchOpen}
              onClick={() => { setSearchOpen((v) => !v); setMobileOpen(false) }}
            >
              <Icon name="search" size={19} />
            </button>
            <LocalLink to="contact" className="header__contact">{t('nav.contact')}</LocalLink>
            <LanguageSwitcher />
            <LocalLink to="apply" className="btn btn--primary btn--small header__cta">{t('cta.applyShort')}</LocalLink>
            <button
              className="burger"
              aria-label={mobileOpen ? t('common.close') : t('common.openMenu')}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => { setMobileOpen((v) => !v); setSearchOpen(false) }}
            >
              <Icon name={mobileOpen ? 'close' : 'grid'} size={20} />
            </button>
          </div>
        </div>

        <motion.span className="header__progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />

        <SiteSearch open={searchOpen} onClose={closeSearch} />
      </header>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="search-backdrop"
            aria-hidden="true"
            onClick={closeSearch}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          />
        )}
      </AnimatePresence>

      {/* Mobile menu — a sibling of <header>, not a child: the header's
          backdrop-filter / transform would otherwise become the containing
          block of this fixed panel and collapse it to the header's own height. */}
      <nav
        id="mobile-nav"
        className={`mobile-nav${mobileOpen ? ' is-open' : ''}`}
        aria-label={t('common.menu')}
        inert={mobileOpen ? undefined : ''}
      >
        {NAV.map((item, i) => (
          <Link key={item.key} to={sectionTo(item.id)} onClick={closeMenu} style={{ '--i': i }}>{t(`nav.${item.key}`)}</Link>
        ))}
        <LocalLink to="contact" onClick={closeMenu} style={{ '--i': NAV.length }}>{t('nav.contact')}</LocalLink>
        <LocalLink to="apply" className="btn btn--primary btn--block" style={{ marginTop: 22, '--i': NAV.length + 1 }} onClick={closeMenu}>{t('cta.applyDistribution')}</LocalLink>

        <div className="mobile-nav__langs" role="group" aria-label={t('common.language')}>
          {LANGUAGES.map((l) => (
            <NavLink
              key={l.code}
              to={swapLang(location.pathname, l.code)}
              className={l.code === lang ? 'is-active' : ''}
              lang={l.code}
              onClick={(e) => { e.preventDefault(); switchTo(l.code) }}
            >
              {l.native}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  )
}
