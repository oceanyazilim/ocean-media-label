import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Logo from './Logo.jsx'
import LocalLink from './LocalLink.jsx'
import SectionBoundary from './SectionBoundary.jsx'
import { useI18n } from '../i18n/index.jsx'
import { buildPath } from '../i18n/paths.js'
import { scrollToSection } from '../utils/scroll.js'
import { useAutoReveal } from '../utils/useAutoReveal.js'

const CURTAIN_EASE = [0.76, 0, 0.24, 1]

// Shown in place of a page that threw while rendering. Header and footer stay
// usable; navigating elsewhere clears it.
function PageError() {
  const { t } = useI18n()
  return (
    <section className="page-hero notfound" role="alert">
      <div className="container page-hero__inner">
        <h1>{t('common.errorTitle')}</h1>
        <p>{t('common.errorText')}</p>
        <div className="cta-row">
          <button type="button" className="btn btn--primary" onClick={() => window.location.reload()}>{t('common.reload')}</button>
          <LocalLink to="" className="btn btn--ghost">{t('notFound.cta')}</LocalLink>
        </div>
      </div>
    </section>
  )
}

export default function Layout() {
  const location = useLocation()
  const { t, lang, meta } = useI18n()
  const reduceMotion = useReducedMotion()
  const isHome = location.pathname.replace(/\/+$/, '') === buildPath('', lang).replace(/\/+$/, '')

  // The page-change curtain plays on navigation only — never over the very
  // first paint, where it would just delay the content.
  const firstPath = useRef(location.pathname)
  const navigated = firstPath.current !== location.pathname
  if (navigated) firstPath.current = null

  // On navigation: jump to the top of the new page, or — for section links
  // such as /en#roster — scroll to that section once it has rendered.
  useEffect(() => {
    if (!location.hash) {
      // 'instant' so the global smooth-scroll doesn't animate page changes.
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return
    }
    const id = decodeURIComponent(location.hash.slice(1))
    const frame = requestAnimationFrame(() => scrollToSection(id))
    return () => cancelAnimationFrame(frame)
  }, [location.pathname, location.hash, location.key])

  // Keep <html lang/dir> in sync even before Helmet flushes.
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = meta.dir
  }, [lang, meta.dir])

  // Interior pages: reveal each section's blocks on scroll (home sections
  // carry their own Framer Motion scenes).
  useAutoReveal(location.pathname, !isHome)

  return (
    <>
      <a className="skip-link" href="#main">{t('common.skipToContent')}</a>
      <Header />

      {navigated && !reduceMotion && (
        <motion.div
          key={`curtain:${location.pathname}`}
          className="page-curtain"
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.85, ease: CURTAIN_EASE, delay: 0.08 }}
        >
          <motion.span
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.5, ease: CURTAIN_EASE, delay: 0.08 }}
          >
            <Logo light className="page-curtain__logo" />
          </motion.span>
        </motion.div>
      )}

      {/* Keyed so each page fades in. Opacity only: a transform here would
          break the fixed/sticky pieces inside the home scenes. */}
      <motion.main
        id="main"
        key={location.pathname}
        className={isHome ? 'home-main' : 'app-main'}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <SectionBoundary resetKey={location.pathname} fallback={<PageError />}>
          <Outlet />
        </SectionBoundary>
      </motion.main>
      <Footer />
    </>
  )
}
