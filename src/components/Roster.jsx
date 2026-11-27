import { useRef, useState, useCallback, useEffect } from 'react'
import CoverArt from './CoverArt.jsx'
import LocalLink from './LocalLink.jsx'
import { useI18n } from '../i18n/index.jsx'
import { artists } from '../data/artists.js'
import { SITE_NAME } from '../config/site.js'
import { Reveal, RevealGroup, Item, fadeUp, scaleIn } from './Motion.jsx'

// Clean editorial roster grid (10 areas). Tiles reveal in order (staggered)
// and stay put — no fly-in. Custom round cursor shows the hovered name.
export default function Roster() {
  const { t } = useI18n()
  const cursorRef = useRef(null)
  const frame = useRef(0)
  const [hovered, setHovered] = useState(null)
  const [cursorOn, setCursorOn] = useState(false)

  useEffect(() => {
    setCursorOn(window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  }, [])

  const onMove = useCallback((e) => {
    if (!cursorOn) return
    const x = e.clientX, y = e.clientY
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
    })
  }, [cursorOn])

  const eight = artists.slice(0, 8)
  const tiles = [
    { type: 'artist', ...eight[0], tall: true },
    { type: 'artist', ...eight[1] },
    { type: 'artist', ...eight[2] },
    { type: 'label', name: SITE_NAME },
    { type: 'artist', ...eight[3] },
    { type: 'text' },
    { type: 'artist', ...eight[4] },
    { type: 'artist', ...eight[5], tall: true },
    { type: 'artist', ...eight[6] },
    { type: 'artist', ...eight[7] },
  ]

  return (
    <section className={`section roster${cursorOn ? ' roster--cursor' : ''}`} id="roster" onMouseMove={onMove}>
      <div className="container container-wide">
        <Reveal className="roster__head">
          <span className="eyebrow">{t('home.rosterMosaic.label')}</span>
          <h2>{t('home.rosterMosaic.title')}</h2>
        </Reveal>

        <RevealGroup className="roster__grid" amount={0.1}>
          {tiles.map((tile, idx) => {
            const cls = (extra) => `roster__tile ${extra}${tile.tall ? ' roster__tile--tall' : ''}`
            if (tile.type === 'label') {
              return (
                <Item variants={scaleIn} className={cls('roster__tile--label')} key={`l${idx}`}>
                  <span>{tile.name}</span>
                  <small>{t('home.rosterMosaic.brand')}</small>
                </Item>
              )
            }
            if (tile.type === 'text') {
              return (
                <Item variants={fadeUp} className={cls('roster__tile--text')} key={`t${idx}`}>
                  {t('home.rosterMosaic.text')}
                </Item>
              )
            }
            return (
              <Item variants={scaleIn} className={cls('roster__tile--artist')} key={tile.slug}>
                <LocalLink
                  to={`artists#${tile.slug}`}
                  className="roster__tile-link"
                  onMouseEnter={() => setHovered(tile.name)}
                  onMouseLeave={() => setHovered(null)}
                  aria-label={tile.name}
                >
                  <div className="cover">
                    <CoverArt src={tile.image} seed={tile.seed} title={tile.name} artist={tile.genre} variant="artist" alt={tile.alt || tile.name} />
                  </div>
                  <span className="roster__name" lang="en">{tile.name}</span>
                </LocalLink>
              </Item>
            )
          })}
        </RevealGroup>

        <Reveal className="roster__more">
          <LocalLink to="artists" className="link-arrow">{t('cta.viewAll')}</LocalLink>
        </Reveal>
      </div>

      {cursorOn && (
        <div className={`roster__cursor${hovered ? ' is-active' : ''}`} ref={cursorRef} aria-hidden="true">
          <span lang="en">{hovered}</span>
        </div>
      )}
    </section>
  )
}
