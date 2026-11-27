import { useEffect, useRef, useState } from 'react'

// True once the referenced element comes within `rootMargin` of the viewport
// (and stays true). Used to defer heavy sections until they are about to be
// seen, instead of downloading them on page load.
export function useNearViewport(rootMargin = '100% 0px') {
  const ref = useRef(null)
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const el = ref.current
    if (near || !el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setNear(true)
      },
      { rootMargin }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [near, rootMargin])

  return [ref, near]
}
