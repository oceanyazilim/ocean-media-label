import { useState, useEffect, useCallback, useRef } from 'react'
import { useScroll, useTransform, useReducedMotion } from 'framer-motion'
import CoverArt from './CoverArt.jsx'
import LocalLink from './LocalLink.jsx'
import Magnetic from './Magnetic.jsx'
import { useI18n } from '../i18n/index.jsx'
import { motion, stagger, fadeUp } from './Motion.jsx'
import heroSlogan from '../assets/logo/navigating_future_music_transparent.png'

// Full-viewport hero. Title/desc reveal on load (stagger); on scroll the
// background parallaxes and the content lifts + fades for a smooth handoff.
export default function Hero({ slides = [] }) {
  const { t } = useI18n()
  const ref = useRef(null)
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()
  const count = slides.length || 1
  const to = useCallback((n) => setI(((n % count) + count) % count), [count])

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  // Auto-advance — held while the hero is hovered or holds keyboard focus, and
  // off entirely for reduced-motion users. Restarts after a manual change.
  useEffect(() => {
    if (count < 2 || paused || reduceMotion) return
    const id = setInterval(() => setI((v) => (v + 1) % count), 6500)
    return () => clearInterval(id)
  }, [count, paused, reduceMotion, i])

  const current = slides[i] || {}

  return (
    <section
      className="hero"
      id="hero"
      ref={ref}
      aria-roledescription="carousel"
      aria-label="Featured artists"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <motion.div className="hero__slides" style={{ y: bgY, scale: bgScale }}>
        {slides.map((s, idx) => (
          <motion.div
            className={`hero__slide${idx === i ? ' is-active' : ''}`}
            key={s.slug || idx}
            aria-hidden={idx !== i}
            animate={{ scale: idx === i ? 1.05 : 1 }}
            transition={{ duration: 7, ease: 'linear' }}
          >
            <div className="cover">
              <CoverArt src={s.image} seed={s.seed} title={s.name} artist={s.genre} variant="artist" alt="" priority={idx === 0} />
            </div>
          </motion.div>
        ))}
      </motion.div>
      <div className="hero__scrim" />

      <motion.div
        className="container container-wide hero__inner"
        style={{ y: contentY, opacity: contentOpacity }}
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.span className="eyebrow" variants={fadeUp}>{t('home.hero.eyebrow')}</motion.span>
        <motion.h1 variants={fadeUp}>{t('home.hero.title')}</motion.h1>
        <motion.p className="hero__sub" variants={fadeUp}>{t('home.hero.subtitle')}</motion.p>
        <motion.div className="cta-row" variants={fadeUp}>
          <Magnetic><LocalLink to="apply" className="btn btn--primary">{t('cta.applyDistribution')}</LocalLink></Magnetic>
          <Magnetic><LocalLink to="services" className="btn btn--ghost">{t('cta.exploreServices')}</LocalLink></Magnetic>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__slogan"
        aria-hidden="true"
        style={{ opacity: contentOpacity }}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <img src={heroSlogan} alt="" className="hero__slogan-img" />
      </motion.div>

      {current.name && (
        <div className="hero__caption" key={current.slug}>
          <b>{current.name}</b><br />
          <span className="hero__caption-desc">{current.genre}{current.country ? ` · ${current.country}` : ''}</span>
        </div>
      )}

      {count > 1 && (
        <motion.div
          className="hero__dots"
          role="group"
          aria-label="Choose slide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          {slides.map((s, idx) => (
            <button
              key={s.slug || idx}
              className={idx === i ? 'is-active' : ''}
              aria-label={`Go to ${s.name || `slide ${idx + 1}`}`}
              aria-current={idx === i ? 'true' : undefined}
              onClick={() => to(idx)}
            />
          ))}
        </motion.div>
      )}
    </section>
  )
}
