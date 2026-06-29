import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Wraps an element so it gently "sticks" to the cursor (magnetic button).
// No-op on touch (driven by mousemove).
export default function Magnetic({ children, strength = 0.35, className }) {
  const ref = useRef(null)
  const xRaw = useMotionValue(0)
  const yRaw = useMotionValue(0)
  const x = useSpring(xRaw, { stiffness: 220, damping: 16, mass: 0.4 })
  const y = useSpring(yRaw, { stiffness: 220, damping: 16, mass: 0.4 })

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    xRaw.set((e.clientX - (r.left + r.width / 2)) * strength)
    yRaw.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => { xRaw.set(0); yRaw.set(0) }

  return (
    <motion.span
      ref={ref}
      className={className}
      style={{ display: 'inline-flex', x, y }}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.span>
  )
}
