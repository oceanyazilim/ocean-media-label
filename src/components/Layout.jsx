import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { useI18n } from '../i18n/index.jsx'
import { buildPath } from '../i18n/paths.js'

export default function Layout() {
  const location = useLocation()
  const { t, lang, meta } = useI18n()
  const isHome = location.pathname.replace(/\/+$/, '') === buildPath('', lang).replace(/\/+$/, '')

  // Scroll to top on route change (ignore in-page hash links).
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [location.pathname])

  // Keep <html lang/dir> in sync even before Helmet flushes.
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = meta.dir
  }, [lang, meta.dir])

  return (
    <>
      <a className="skip-link" href="#main">{t('common.skipToContent')}</a>
      <Header />
      <main id="main" className={isHome ? 'home-main' : 'app-main'}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
