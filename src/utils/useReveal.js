import { useEffect, useRef } from 'react'

// Lightweight scroll-reveal: adds `is-visible` to the element (and any
// `[data-reveal]` children) once it scrolls into view. Premium fade/scale-in
// without a heavy animation dependency.
export function useReveal({ threshold = 0.15, once = true } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      el.querySelectorAll('[data-reveal]').forEach((c) => c.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            if (once) io.unobserve(entry.target)
          } else if (!once) {
            entry.target.classList.remove('is-visible')
          }
        })
      },
      { threshold, rootMargin: '0px 0px -8% 0px' }
    )
    io.observe(el)
    const kids = el.querySelectorAll('[data-reveal]')
    kids.forEach((c) => io.observe(c))
    return () => io.disconnect()
  }, [threshold, once])

  return ref
}
