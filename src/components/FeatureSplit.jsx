import { useRef } from 'react'
import { useScroll, useTransform } from 'framer-motion'
import CoverArt from './CoverArt.jsx'
import LocalLink from './LocalLink.jsx'
import Magnetic from './Magnetic.jsx'
import { useI18n } from '../i18n/index.jsx'
import { motion, RevealGroup, Item, scaleIn, fadeUp } from './Motion.jsx'

// Two-column section: full-bleed image (with scroll parallax) on one side,
// solid black content panel on the other. Full-viewport height.
export default function FeatureSplit({
  eyebrow,
  title,
  paragraphs = [],
  media = {},
  caption,
  linkTo = 'about',
  linkLabel,
  reverse = false,
  id,
}) {
  const { t } = useI18n()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])

  return (
    <section className={`feature-split${reverse ? ' feature-split--reverse' : ''}`} id={id} ref={ref}>
      <motion.div
        className="feature-split__media"
        variants={scaleIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div className="cover feature-split__parallax" style={{ y }}>
          <CoverArt src={media.image} seed={media.seed} title={media.name} artist={media.genre} variant="artist" alt={media.alt || media.name || ''} />
        </motion.div>
        <div className="hero__motif feature-split__motif" aria-hidden="true"><span /><span /></div>
        {caption && <div className="feature-split__caption">{caption}</div>}
      </motion.div>

      <RevealGroup className="feature-split__panel" amount={0.3}>
        <Item as="span" className="eyebrow" variants={fadeUp}>{eyebrow}</Item>
        <Item as="h2" variants={fadeUp}>{title}</Item>
        {paragraphs.filter(Boolean).map((p, i) => (
          <Item as="p" key={i} variants={fadeUp}>{p}</Item>
        ))}
        <Item variants={fadeUp}>
          <Magnetic>
            <LocalLink to={linkTo} className="link-arrow" style={{ marginTop: 14 }}>
              {linkLabel || t('cta.learnMore')}
            </LocalLink>
          </Magnetic>
        </Item>
      </RevealGroup>
    </section>
  )
}
