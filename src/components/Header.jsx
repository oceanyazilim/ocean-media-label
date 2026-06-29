import { useState, useEffect } from 'react'
import { useLocation, NavLink } from 'react-router-dom'
import { useI18n } from '../i18n/index.jsx'
import { buildPath } from '../i18n/paths.js'
import { LANGUAGES } from '../config/site.js'
import { swapLang } from './LanguageSwitcher.jsx'
import LocalLink from './LocalLink.jsx'
import LanguageSwitcher from './LanguageSwitcher.jsx'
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

export default function Header() {
  const { lang, t } = useI18n()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const isHome = location.pathname.replace(/\/+$/, '') === buildPath('', lang).replace(/\/+$/, '')
  const overHero = isHome && !scrolled && !mobileOpen

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  // On home: in-page anchor. Elsewhere: navigate home, then to the section.
  const href = (id) => (isHome ? `#${id}` : `${buildPath('', lang)}#${id}`)
  const closeMenu = () => setMobileOpen(false)

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}${overHero ? ' header--over' : ''}`}>
      <div className="container container-wide header__inner">
        <LocalLink to="" className="brand" aria-label="Ocean Media — home"><Logo light={overHero} /></LocalLink>

        <nav className="nav" aria-label="Primary">
          {NAV.map((item) => (
            <a key={item.key} href={href(item.id)} className="nav__link" onClick={closeMenu}>
              {t(`nav.${item.key}`)}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <button
            className="header__icon-btn"
            aria-label={t('common.search')}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((v) => !v)}
          >
            <Icon name="search" size={19} />
          </button>
          <LocalLink to="contact" className="header__contact">{t('nav.contact')}</LocalLink>
          <LanguageSwitcher />
          <button
            className="burger"
            aria-label={mobileOpen ? t('common.close') : t('common.openMenu')}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <Icon name={mobileOpen ? 'close' : 'grid'} size={20} />
          </button>
        </div>
      </div>

      {/* Search overlay */}
      <div className={`header__search${searchOpen ? ' is-open' : ''}`}>
        <div className="container container-wide">
          <form className="header__search-form" onSubmit={(e) => e.preventDefault()} role="search">
            <Icon name="search" size={20} />
            <input type="search" placeholder={`${t('common.search')}…`} aria-label={t('common.search')} autoFocus={searchOpen} />
            <button type="button" className="header__icon-btn" aria-label={t('common.close')} onClick={() => setSearchOpen(false)}>
              <Icon name="close" size={20} />
            </button>
          </form>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-nav${mobileOpen ? ' is-open' : ''}`} aria-hidden={!mobileOpen}>
        {NAV.map((item) => (
          <a key={item.key} href={href(item.id)} onClick={closeMenu}>{t(`nav.${item.key}`)}</a>
        ))}
        <LocalLink to="contact">{t('nav.contact')}</LocalLink>
        <LocalLink to="apply" className="btn btn--primary btn--block" style={{ marginTop: 22 }}>{t('cta.applyDistribution')}</LocalLink>

        <div className="mobile-nav__langs" role="group" aria-label={t('common.language')}>
          {LANGUAGES.map((l) => (
            <NavLink key={l.code} to={swapLang(location.pathname, l.code)} className={l.code === lang ? 'is-active' : ''}>
              {l.native}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  )
}
