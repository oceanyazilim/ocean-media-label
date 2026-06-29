import blackLogo from '../assets/logo/OCEAN-BLACK-TRANSPARENT-LOGO.svg'
import whiteLogo from '../assets/logo/OCEAN-WHITE-TRANSPARENT-LOGO.svg'

// Real Ocean Media wordmark. `light` → white logo (for dark / hero backgrounds);
// otherwise the black logo (for light backgrounds). Aspect 1640×664.
export default function Logo({ light = false, className = '' }) {
  return (
    <img
      src={light ? whiteLogo : blackLogo}
      alt="Ocean Media"
      className={`brand__logo ${className}`}
      width="148"
      height="60"
      decoding="async"
    />
  )
}

// Backwards-compatible named export (used by Footer); always white variant.
export function LogoMark({ className = '' }) {
  return <img src={whiteLogo} alt="Ocean Media" className={`brand__logo ${className}`} width="148" height="60" decoding="async" />
}
