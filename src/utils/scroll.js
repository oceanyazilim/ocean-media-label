// Scroll to a section by id. Smoothness comes from `html { scroll-behavior }`
// in global.css, so reduced-motion users automatically get an instant jump.
//
// Home scenes are `position: sticky`: once scrolled past they stay pinned at
// top: 0, so their live rect no longer says where they sit in the flow (and a
// native #anchor jump does nothing). Measure the in-flow offset instead.
export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return false

  const prev = el.style.position
  el.style.position = 'relative'
  let top = 0
  for (let node = el; node; node = node.offsetParent) top += node.offsetTop
  el.style.position = prev

  // Pinned scenes clear the fixed header with their own padding; a section in
  // normal flow (mobile, inner pages) would otherwise start underneath it.
  if (getComputedStyle(el).position !== 'sticky') {
    const headerSpace = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 0
    top -= headerSpace + 16
  }

  window.scrollTo({ top: Math.max(0, top), left: 0 })
  return true
}
