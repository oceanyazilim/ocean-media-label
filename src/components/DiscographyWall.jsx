import { useRef, useEffect, useState, useMemo } from 'react'
import { releases } from '../data/releases.js'
import { useI18n } from '../i18n/index.jsx'
import CoverArt from './CoverArt.jsx'
import { LogoMark } from './Logo.jsx'
import Icon from './Icon.jsx'

// Deterministic scattered layout around the center of the canvas.
function buildLayout(items) {
  const cols = 5
  const gapX = 250
  const gapY = 230
  return items.map((item, i) => {
    const col = i % cols
    const row = Math.floor(i / cols)
    const rowCount = Math.ceil(items.length / cols)
    const x = (col - (cols - 1) / 2) * gapX + ((row % 2) * gapX) / 2 - gapX / 4
    const y = (row - (rowCount - 1) / 2) * gapY
    // deterministic jitter from the title
    const seed = item.title.length * 7 + i * 13
    const jx = ((seed * 17) % 60) - 30
    const jy = ((seed * 31) % 50) - 25
    const rot = (((seed * 13) % 14) - 7)
    const z = (seed % 5)
    return { ...item, _x: x + jx, _y: y + jy, _rot: rot, _z: z }
  })
}

export default function DiscographyWall() {
  const { t } = useI18n()
  const layout = useMemo(() => buildLayout(releases), [])
  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Mutable motion state (kept in refs so dragging doesn't re-render).
  const state = useRef({
    x: 0, y: 0, // current offset
    tx: 0, ty: 0, // target offset
    vx: 0, vy: 0, // velocity (inertia)
    px: 0, py: 0, // pointer parallax (-1..1)
    pointerId: null,
    lastX: 0, lastY: 0,
    startX: 0, startY: 0,
    moved: false,
    raf: 0,
  })

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)')
    const apply = () => setIsMobile(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  // Animation loop (desktop/tablet canvas only).
  useEffect(() => {
    if (isMobile) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const s = state.current

    // clamp the explorable area
    const LIMIT_X = 620
    const LIMIT_Y = 280

    const tick = () => {
      // apply inertia when not actively dragging
      if (s.pointerId == null) {
        s.tx += s.vx
        s.ty += s.vy
        s.vx *= 0.92
        s.vy *= 0.92
        if (Math.abs(s.vx) < 0.01) s.vx = 0
        if (Math.abs(s.vy) < 0.01) s.vy = 0
      }
      // clamp targets
      s.tx = Math.max(-LIMIT_X, Math.min(LIMIT_X, s.tx))
      s.ty = Math.max(-LIMIT_Y, Math.min(LIMIT_Y, s.ty))
      // ease current toward target
      s.x += (s.tx - s.x) * 0.12
      s.y += (s.ty - s.y) * 0.12
      const par = reduce ? 0 : 1
      const ox = s.x + s.px * 26 * par
      const oy = s.y + s.py * 18 * par
      if (canvasRef.current) {
        canvasRef.current.style.transform = `translate3d(${ox.toFixed(2)}px, ${oy.toFixed(2)}px, 0)`
      }
      s.raf = requestAnimationFrame(tick)
    }
    s.raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(s.raf)
  }, [isMobile])

  // Pointer handlers (desktop/tablet).
  function onPointerDown(e) {
    if (isMobile) return
    const s = state.current
    s.pointerId = e.pointerId
    s.lastX = s.startX = e.clientX
    s.lastY = s.startY = e.clientY
    s.vx = s.vy = 0
    s.moved = false
    stageRef.current?.setPointerCapture?.(e.pointerId)
    setDragging(true)
  }
  function onPointerMove(e) {
    const s = state.current
    if (s.pointerId === e.pointerId && s.pointerId != null) {
      const dx = e.clientX - s.lastX
      const dy = e.clientY - s.lastY
      s.tx += dx
      s.ty += dy
      s.vx = dx
      s.vy = dy
      s.lastX = e.clientX
      s.lastY = e.clientY
      if (Math.abs(e.clientX - s.startX) + Math.abs(e.clientY - s.startY) > 6) s.moved = true
    } else if (s.pointerId == null && !isMobile) {
      // parallax from mouse position over the stage
      const r = stageRef.current?.getBoundingClientRect()
      if (r) {
        s.px = ((e.clientX - r.left) / r.width) * 2 - 1
        s.py = ((e.clientY - r.top) / r.height) * 2 - 1
      }
    }
  }
  function endDrag(e) {
    const s = state.current
    if (s.pointerId === e.pointerId) {
      s.pointerId = null
      setDragging(false)
    }
  }
  // Prevent click navigation if the user was dragging.
  function onClickCapture(e) {
    if (state.current.moved) {
      e.preventDefault()
      e.stopPropagation()
    }
  }

  const Card = ({ r, style, tabIndex }) => (
    <article className="rw-card" style={style} tabIndex={tabIndex}>
      <div className="rw-card__cover cover">
        <CoverArt src={r.cover} seed={r.seed} title={r.title} artist={r.artist} alt={r.alt || `${r.title} — ${r.artist}`} />
      </div>
      <div className="rw-card__body">
        <div className="rw-card__artist">{r.artist}</div>
        <div className="rw-card__title">{r.title}</div>
        <div className="rw-card__foot">
          <span>{r.genre}</span>
          <span>{r.date}</span>
        </div>
        <div className="rw-card__listen">
          <a href={r.links?.spotify || '#'} onClick={(e) => e.stopPropagation()}>
            <Icon name="play" size={13} /> {t('cta.listen')}
          </a>
        </div>
      </div>
    </article>
  )

  return (
    <section className="recordwall" aria-label={t('home.discography.title')}>
      <div className="recordwall__grid" />

      <div className="recordwall__head">
        <span className="eyebrow">{t('home.discography.eyebrow')}</span>
        <h2 className="gradient-text">{t('home.discography.title')}</h2>
      </div>

      {isMobile ? (
        // Mobile: premium horizontal swipe strip (lighter than full canvas).
        <div className="recordwall__mobile">
          {layout.map((r, i) => (
            <Card key={r.slug} r={r} tabIndex={0} style={{ width: 200 }} />
          ))}
        </div>
      ) : (
        <div
          className={`recordwall__stage${dragging ? ' is-dragging' : ''}`}
          ref={stageRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={onClickCapture}
          role="application"
          aria-roledescription="Draggable record wall"
        >
          <div className="recordwall__canvas" ref={canvasRef}>
            <div className="recordwall__center">
              <LogoMark size={56} />
            </div>
            {layout.map((r, i) => (
              <Card
                key={r.slug}
                r={r}
                tabIndex={0}
                style={{
                  left: r._x,
                  top: r._y,
                  transform: `translate(-50%, -50%) rotate(${r._rot}deg)`,
                  zIndex: r._z,
                }}
              />
            ))}
          </div>
        </div>
      )}

      <div className="recordwall__vbar" aria-hidden="true">
        <span className="label">{t('home.discography.scrollIndicator')}</span>
        <div className="track"><div className="thumb" /></div>
      </div>

      <div className="recordwall__hint" aria-hidden="true">
        <span>
          <span className="arrow">←</span>
          {t('home.discography.dragHint')}
          <span className="arrow">→</span>
        </span>
      </div>

      <div className="recordwall__vignette" />
    </section>
  )
}
