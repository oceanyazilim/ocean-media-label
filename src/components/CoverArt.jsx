// Generated cover art — gradient + deterministic soundwave bars.
// Used whenever a release/artist has no real image, so the UI looks
// premium without requiring image assets.
//
// Drop-in real assets: set `src` (e.g. '/assets/releases/midnight-tide.jpg').
// If the file is missing or fails to load, we transparently fall back to the
// generated art — so you can pre-fill paths before the files exist.
import { useState } from 'react'

function hash(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h << 5) - h + str.charCodeAt(i)
  return Math.abs(h)
}

function Generated({ seed, title, artist, variant, alt }) {
  // Mono palette: ignore the seed's hue and derive two charcoal tones from it,
  // so every generated cover is distinct yet stays inside the black & white
  // system (photo-forward B&W look — no blue/navy placeholders).
  const lit = 11 + (hash(seed) % 15)              // 11–25% lightness
  const c1 = `hsl(0 0% ${lit + 8}%)`
  const c2 = `hsl(0 0% ${Math.max(3, lit - 7)}%)`
  const id = 'g' + hash(seed + title)
  const h = hash(title + artist)
  const bars = Array.from({ length: 22 }, (_, i) => {
    const v = ((h >> i) & 7) / 7
    const base = variant === 'artist' ? 0.25 : 0.18
    return base + v * 0.7
  })
  return (
    <svg className="cover__art" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt || `${title} cover`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
        <radialGradient id={id + 'r'} cx="0.3" cy="0.2" r="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="0.6" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${id})`} />
      <rect width="100" height="100" fill={`url(#${id}r)`} />
      <g fill="#ffffff" opacity="0.85">
        {bars.map((b, i) => {
          const bw = 100 / bars.length
          const height = b * 46
          return <rect key={i} x={i * bw + bw * 0.18} y={(100 - height) / 2} width={bw * 0.64} height={height} rx={bw * 0.3} opacity={0.35 + (i % 3) * 0.2} />
        })}
      </g>
      <circle cx="50" cy="50" r="9" fill="none" stroke="#fff" strokeWidth="0.8" opacity="0.5" />
      <circle cx="50" cy="50" r="1.8" fill="#fff" opacity="0.7" />
    </svg>
  )
}

// `priority` = above-the-fold image (e.g. first hero slide): load it eagerly
// instead of lazily so it doesn't delay the largest paint.
export default function CoverArt({ src, alt, seed = '#0ea5e9-#1e3a8a', title = '', artist = '', variant = 'release', priority = false }) {
  const [failed, setFailed] = useState(false)
  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt || title}
        loading={priority ? 'eager' : 'lazy'}
        fetchpriority={priority ? 'high' : undefined}
        decoding="async"
        onError={() => setFailed(true)}
      />
    )
  }
  return <Generated seed={seed} title={title} artist={artist} variant={variant} alt={alt} />
}
