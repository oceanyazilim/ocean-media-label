import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useI18n } from '../../i18n/index.jsx'
import { offices } from './offices.js'
import BackgroundMarquee from './BackgroundMarquee.jsx'
import InteractiveGlobe from './InteractiveGlobe.jsx'
import OfficeDetailsCard from './OfficeDetailsCard.jsx'

// Premium "Global Offices" section: interactive R3F globe, a marquee band
// behind it, and a section background that transitions to the active country's
// flag colours. The details card animates in only when a marker is clicked.
export default function GlobalOfficesSection() {
  const { t, lang } = useI18n()
  const [selected, setSelected] = useState(null)
  const [hovered, setHovered] = useState(null)
  const [front, setFront] = useState(null)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  // Resolve all per-office text here (outside <Canvas>, where React context is
  // available) and pass it down — so markers/cards get localized strings.
  const localized = useMemo(
    () =>
      offices.map((o) => ({
        ...o,
        type: t(`home.globalOffices.types.${o.typeKey}`),
        country: t(`home.globalOffices.offices.${o.id}.country`),
        description: t(`home.globalOffices.offices.${o.id}.description`),
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang],
  )

  const marqueeWord = t('home.globalOffices.eyebrow')

  // Priority: an explicit click wins, then hover, then whatever faces front.
  const active = selected || hovered || front
  const [c1, c2] = active ? active.flagColors : ['#d7e6f6', '#bcd2ea']
  const paused = !!(selected || hovered)

  return (
    <section
      className={`section intl global-offices${active ? ' is-tinted' : ''}`}
      id="global"
      style={{ '--c1': c1, '--c2': c2 }}
    >
      <BackgroundMarquee word={marqueeWord} />
      <div className="go-tint" aria-hidden="true" />

      <div className="container container-wide go__inner">
        <div className="go__layout">
          <motion.div
            className="go__stage"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <InteractiveGlobe
              offices={localized}
              selectedId={selected?.id}
              onHover={setHovered}
              onSelect={setSelected}
              onFront={setFront}
              paused={paused}
              reduced={reduced}
            />
          </motion.div>

          <div className="go__cardslot">
            <AnimatePresence mode="wait">
              {selected && (
                <OfficeDetailsCard key={selected.id} office={selected} onClose={() => setSelected(null)} />
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
