import { useLayoutEffect } from 'react'

// Scroll-reveal for the interior pages, applied from one place instead of
// wrapping every section by hand. On each route it tags the page's building
// blocks with `data-rv="<effect>"` (hidden state, see global.css), reveals them
// as they scroll into view, then removes the attributes again so hover
// transforms and later re-renders behave exactly as before.
//
// [selector, effect, stagger?] — earlier groups win; anything nested inside an
// already-tagged element is skipped so nothing animates twice.
const GROUPS = [
  ['.page-hero__inner > *', 'up', true],
  ['.cta-band', 'scale'],
  ['.artist, .release', 'clip', true],
  ['.card, .svc-ov__item, .acc-item, .stat', 'up', true],
  ['.section-head, .svc-ov__intro, .filters, .note, .toc, .form-success', 'up'],
  ['.prose > *, .feature-list li, .field, .form__consent, .form > .btn', 'up', true],
]

const STAGGER_MS = 70
const MAX_STAGGER = 8
const DURATION_MS = 1000

export function useAutoReveal(routeKey, enabled = true) {
  useLayoutEffect(() => {
    const root = document.getElementById('main')
    if (!enabled || !root || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const perParent = new Map()
    const tagged = []
    for (const [selector, effect, stagger] of GROUPS) {
      root.querySelectorAll(selector).forEach((el) => {
        if (el.dataset.rv || el.parentElement.closest('[data-rv]')) return
        el.dataset.rv = effect
        if (stagger) {
          const n = perParent.get(el.parentElement) || 0
          perParent.set(el.parentElement, n + 1)
          el.style.setProperty('--rv-d', `${Math.min(n, MAX_STAGGER) * STAGGER_MS}ms`)
        }
        tagged.push(el)
      })
    }

    const timers = []
    const reset = (el) => {
      delete el.dataset.rv
      delete el.dataset.rvIn
      el.style.removeProperty('--rv-d')
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target
          io.unobserve(el)
          el.dataset.rvIn = ''
          const delay = parseFloat(el.style.getPropertyValue('--rv-d')) || 0
          timers.push(setTimeout(() => reset(el), DURATION_MS + delay))
        })
      },
      { rootMargin: '0px 0px -6% 0px' }
    )
    tagged.forEach((el) => io.observe(el))

    return () => {
      io.disconnect()
      timers.forEach(clearTimeout)
      tagged.forEach(reset)
    }
  }, [routeKey, enabled])
}
