import { useState, useEffect } from 'react'
import CoverArt from './CoverArt.jsx'
import LocalLink from './LocalLink.jsx'
import Icon from './Icon.jsx'
import { useI18n } from '../i18n/index.jsx'

// Full-bleed photo carousel hero (believe.com style). Cycles through a few
// featured artists; their real photo (artist.image) is used automatically when
// present, otherwise the generated cover art stands in.
export default function HeroCarousel({ slides = [] }) {
  const { t } = useI18n()
  const [i, setI] = useState(0)
  const count = slides.length || 1

  useEffect(() => {
    if (count < 2) return
    const id = setInterval(() => setI((v) => (v + 1) % count), 6000)
    return () => clearInterval(id)
  }, [count])

  const current = slides[i] || {}

  return (
    <section className="hero">
      <div className="hero__slides" aria-hidden="true">
        {slides.map((s, idx) => (
          <div className={`hero__slide${idx === i ? ' is-active' : ''}`} key={s.slug || idx}>
            <div className="cover">
              <CoverArt src={s.image} seed={s.seed} title={s.name} artist={s.genre} variant="artist" alt="" />
            </div>
          </div>
        ))}
      </div>
      <div className="hero__scrim" />

      <div className="container container-wide hero__inner">
        <span className="eyebrow">{t('home.hero.eyebrow')}</span>
        <h1>{t('home.hero.title')}</h1>
        <p className="hero__sub">{t('home.hero.subtitle')}</p>
        <div className="cta-row">
          <LocalLink to="apply" className="btn btn--primary">{t('cta.applyDistribution')}</LocalLink>
          <LocalLink to="services" className="btn btn--ghost">{t('cta.exploreServices')}</LocalLink>
        </div>
      </div>

      {current.name && (
        <div className="hero__caption">
          <b>{current.name}</b><br />
          {current.genre}{current.country ? ` · ${current.country}` : ''}
        </div>
      )}

      <div className="hero__motif" aria-hidden="true"><span /><span /></div>

      {count > 1 && (
        <div className="hero__dots" role="tablist" aria-label="Featured artists">
          {slides.map((s, idx) => (
            <button
              key={s.slug || idx}
              className={idx === i ? 'is-active' : ''}
              aria-label={`Show ${s.name || idx + 1}`}
              aria-selected={idx === i}
              onClick={() => setI(idx)}
            />
          ))}
        </div>
      )}
    </section>
  )
}
