import { useState } from 'react'
import CoverArt from './CoverArt.jsx'
import Icon from './Icon.jsx'
import LocalLink from './LocalLink.jsx'
import { useI18n } from '../i18n/index.jsx'
import { workWith } from '../data/whoWeWorkWith.js'
import { Reveal, RevealGroup, Item, fadeUp } from './Motion.jsx'

// Single full-screen section. Left: title + interactive list. Right: large
// image that swaps on hover/click. Balanced two columns, no empty gaps.
export default function WhoWeWorkWith() {
  const { t, tArr } = useI18n()
  const items = tArr('home.workWith.items')
  const [active, setActive] = useState(0)
  const current = workWith[active] || {}

  return (
    <section className="section wwork" id="work-with">
      <div className="container container-wide wwork__grid">
        <div className="wwork__content">
          <Reveal className="wwork__intro-block">
            <span className="eyebrow">{t('home.who.eyebrow')}</span>
            <h2 className="wwork__title">{t('home.workWith.title')}</h2>
            <p className="wwork__intro">{t('home.workWith.intro')}</p>
          </Reveal>

          <RevealGroup as="ul" className="wwork__list" amount={0.2}>
            {workWith.map((w, idx) => {
              const copy = items[idx] || {}
              return (
                <Item as="li" variants={fadeUp} key={w.key}>
                  <button
                    className={`wwork__item${idx === active ? ' is-active' : ''}`}
                    onMouseEnter={() => setActive(idx)}
                    onFocus={() => setActive(idx)}
                    onClick={() => setActive(idx)}
                    aria-expanded={idx === active}
                  >
                    <span className="wwork__item-head">
                      <span className="wwork__item-label">{copy.label}</span>
                      <Icon name="arrow" size={22} className="wwork__item-arrow" />
                    </span>
                    <span className="wwork__item-text">{copy.text}</span>
                  </button>
                </Item>
              )
            })}
          </RevealGroup>
        </div>

        <Reveal className="wwork__media" variants={fadeUp}>
          {workWith.map((w, idx) => {
            const copy = items[idx] || {}
            return (
              <div className={`wwork__image${idx === active ? ' is-active' : ''}`} key={w.key} aria-hidden={idx !== active}>
                <div className="cover">
                  <CoverArt src={w.image} seed={w.seed} title={copy.label} artist={w.caption} variant="artist" alt={copy.label || w.key} />
                </div>
              </div>
            )
          })}
          {current.caption && <div className="wwork__badge"><span>{current.caption}</span></div>}
          <LocalLink to={current.to || 'services'} className="wwork__cta link-arrow">{t('cta.learnMore')}</LocalLink>
        </Reveal>
      </div>
    </section>
  )
}
