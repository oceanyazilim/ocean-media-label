import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import CoverArt from './CoverArt.jsx'
import { useI18n } from '../i18n/index.jsx'
import { releases } from '../data/releases.js'
import { useIsDesktop } from '../utils/useMediaQuery.js'

// Radial "record wall" — a clean ring of cards around a clear centre (logo),
// evenly spaced, with a sparser outer ring that sits past the edges and only
// comes in as the wall is dragged.
// Horizontal-oval rings that fill the screen. Cards fan symmetrically (left
// lean one way, right the other) for a dynamic, deliberate composition.
// The centre is left empty; the outer ring sits past the edges (drag reveals).
const RINGS = [
  { count: 8, rx: 43, ry: 36, scale: 1.0, depth: 0.92 },   // big front ring
  { count: 9, rx: 67, ry: 57, scale: 0.74, depth: 0.32 },  // far background
]
const LAYOUT = []
RINGS.forEach((ring, ri) => {
  for (let i = 0; i < ring.count; i++) {
    // half-step offset on the front ring keeps the very top (title) and bottom
    // (drag hint) centre clear; outer ring interleaves behind.
    const a = (i / ring.count) * Math.PI * 2 + (ri === 0 ? Math.PI / ring.count : 0) - Math.PI / 2
    const x = 50 + Math.cos(a) * ring.rx
    const y = 50 + Math.sin(a) * ring.ry
    LAYOUT.push({
      x,
      y,
      rotate: (x - 50) * 0.34, // symmetric fan: outer cards lean outward
      scale: ring.scale,
      depth: ring.depth,
    })
  }
})

function ReleaseCard({ release }) {
  return (
    <div className="rw2-card__inner">
      <div className="rw2-card__cover">
        <CoverArt src={release.cover} seed={release.seed} title={release.title} artist={release.artist} alt={`${release.title} — ${release.artist}`} />
      </div>
      <div className="rw2-card__info">
        <span className="rw2-card__title">{release.title}</span>
        <span className="rw2-card__artist">{release.artist}</span>
        <span className="rw2-card__date">{release.date}</span>
      </div>
    </div>
  )
}

function WallCard({ release, pos, index, mx, my }) {
  const tx = useTransform(mx, (v) => v * pos.depth * 55)
  const ty = useTransform(my, (v) => v * pos.depth * 55)
  const back = pos.depth < 0.4
  return (
    <div className="rw2-slot" style={{ left: `${pos.x}%`, top: `${pos.y}%`, zIndex: Math.round(pos.depth * 20) }}>
      <motion.div
        className={`rw2-card${back ? ' rw2-card--back' : ''}`}
        style={{ x: tx, y: ty }}
        initial={{ opacity: 0, scale: 0.6, rotate: pos.rotate * 0.3 }}
        whileInView={{ opacity: back ? 0.62 : 1, scale: pos.scale, rotate: pos.rotate }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{ delay: 0.06 + index * 0.028, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <ReleaseCard release={release} />
      </motion.div>
    </div>
  )
}

export default function RecordWall() {
  const { t } = useI18n()
  const isDesktop = useIsDesktop()
  const stageRef = useRef(null)

  const mxRaw = useMotionValue(0)
  const myRaw = useMotionValue(0)
  const mx = useSpring(mxRaw, { stiffness: 60, damping: 18, mass: 0.6 })
  const my = useSpring(myRaw, { stiffness: 60, damping: 18, mass: 0.6 })

  const onMove = (e) => {
    const el = stageRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    mxRaw.set((e.clientX - r.left) / r.width - 0.5)
    myRaw.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => { mxRaw.set(0); myRaw.set(0) }

  // Cycle the catalog across all wall positions (more positions than releases).
  const wallCards = LAYOUT.map((_, i) => releases[i % releases.length])

  const Head = (
    <motion.div
      className="recordwall2__head"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.4 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="eyebrow">{t('home.discography.eyebrow')}</span>
      <h2>{t('home.discography.title')}</h2>
    </motion.div>
  )

  // Mobile / tablet: simple horizontal swipe carousel.
  if (!isDesktop) {
    return (
      <section className="recordwall2 section--dark" id="catalog">
        <div className="recordwall2__grid" aria-hidden="true" />
        <div className="recordwall2__glow" aria-hidden="true" />
        {Head}
        <div className="recordwall2__mobile">
          {releases.map((r) => (
            <div className="rw2-card rw2-card--mobile" key={r.slug}>
              <ReleaseCard release={r} />
            </div>
          ))}
        </div>
        <div className="recordwall2__hint"><span>← {t('home.discography.dragHint')} →</span></div>
      </section>
    )
  }

  return (
    <section className="recordwall2 recordwall2--wall section--dark" id="catalog">
      <div className="recordwall2__grid" aria-hidden="true" />
      <div className="recordwall2__glow" aria-hidden="true" />
      <div className="recordwall2__noise" aria-hidden="true" />
      {Head}

      <div className="recordwall2__viewport" ref={stageRef} onMouseMove={onMove} onMouseLeave={onLeave}>
        <motion.div
          className="recordwall2__stage"
          drag
          dragConstraints={{ left: -300, right: 300, top: -220, bottom: 220 }}
          dragElastic={0.14}
          dragTransition={{ bounceStiffness: 110, bounceDamping: 18 }}
        >
          {wallCards.map((r, i) => (
            <WallCard key={i} release={r} pos={LAYOUT[i]} index={i} mx={mx} my={my} />
          ))}
        </motion.div>
      </div>

      <motion.div
        className="recordwall2__hint"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        transition={{ delay: 0.9, duration: 0.6 }}
      >
        <span>← {t('home.discography.dragHint')} →</span>
      </motion.div>
    </section>
  )
}
