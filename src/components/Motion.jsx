import { motion } from 'framer-motion'

// Shared premium motion presets. Subtle, fast, eased — never flashy.
const EASE = [0.16, 1, 0.3, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: EASE } },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 1.05 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.9, ease: EASE } },
}

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

// Single element that reveals on scroll into view.
export function Reveal({ children, variants = fadeUp, as = 'div', amount = 0.2, className, ...rest }) {
  const M = motion[as] || motion.div
  return (
    <M className={className} variants={variants} initial="hidden" whileInView="show" viewport={{ once: true, amount }} {...rest}>
      {children}
    </M>
  )
}

// Wrapper that staggers its <Item> children when scrolled into view.
export function RevealGroup({ children, as = 'div', amount = 0.2, className, ...rest }) {
  const M = motion[as] || motion.div
  return (
    <M className={className} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount }} {...rest}>
      {children}
    </M>
  )
}

// Child of RevealGroup (inherits the parent's animation state via variants).
export function Item({ children, variants = fadeUp, as = 'div', className, ...rest }) {
  const M = motion[as] || motion.div
  return (
    <M className={className} variants={variants} {...rest}>
      {children}
    </M>
  )
}

export { motion }
