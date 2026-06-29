// =====================================================================
//  ARTISTS DATA — drives the Artists/Roster page and the home
//  Featured Artists preview.
//
//  ASSETS: `image` points to the drop-in path under /public/assets/artists/.
//  Until that file exists, a generated avatar is shown automatically
//  (graceful onError fallback in components/CoverArt.jsx). Add the real file
//  at the given path and it appears instantly. `alt` = descriptive alt text
//  for SEO/accessibility. Recommended portrait size: 800×1000 (4:5), JPG/WebP.
// =====================================================================

export const artists = [
  { name: 'Kaia Voss', genre: 'Electronic', country: 'Sweden', image: '/assets/artists/kaia-voss.jpg', alt: 'Portrait of Kaia Voss, electronic producer (Sweden)', seed: '#0ea5e9-#1e3a8a', slug: 'kaia-voss', bio: 'Atmospheric electronic producer crafting cinematic, tide-like soundscapes.', links: { spotify: '#', instagram: '#', youtube: '#' } },
  { name: 'Rovan', genre: 'Phonk', country: 'Türkiye', image: '/assets/artists/rovan.jpg', alt: 'Portrait of Rovan, phonk artist (Türkiye)', seed: '#7c3aed-#0f172a', slug: 'rovan', bio: 'Dark, driving phonk built for late-night drives and short-form virality.', links: { spotify: '#', instagram: '#', youtube: '#' } },
  { name: 'Lia Marques', genre: 'Pop', country: 'Portugal', image: '/assets/artists/lia-marques.jpg', alt: 'Portrait of Lia Marques, pop artist (Portugal)', seed: '#06b6d4-#155e75', slug: 'lia-marques', bio: 'Bittersweet pop with a saudade-soaked, contemporary edge.', links: { spotify: '#', instagram: '#', youtube: '#' } },
  { name: 'Atlas Grey', genre: 'Indie', country: 'United Kingdom', image: '/assets/artists/atlas-grey.jpg', alt: 'Portrait of Atlas Grey, indie artist (United Kingdom)', seed: '#38bdf8-#0c4a6e', slug: 'atlas-grey', bio: 'Indie songwriting with wide, northern-sounding production.', links: { spotify: '#', instagram: '#', youtube: '#' } },
  { name: 'NOVethree', genre: 'Hip-Hop', country: 'France', image: '/assets/artists/novethree.jpg', alt: 'Portrait of NOVethree, hip-hop artist (France)', seed: '#22d3ee-#1e293b', slug: 'novethree', bio: 'Forward-leaning hip-hop balancing melody and grit.', links: { spotify: '#', instagram: '#', youtube: '#' } },
  { name: 'Mara Oceanic', genre: 'House', country: 'Germany', image: '/assets/artists/mara-oceanic.jpg', alt: 'Portrait of Mara Oceanic, house artist (Germany)', seed: '#0ea5e9-#312e81', slug: 'mara-oceanic', bio: 'Deep, warm house tuned for both clubs and headphones.', links: { spotify: '#', instagram: '#', youtube: '#' } },
  { name: 'Vell', genre: 'Electronic', country: 'Italy', image: '/assets/artists/vell.jpg', alt: 'Portrait of Vell, electronic artist (Italy)', seed: '#2dd4bf-#0f766e', slug: 'vell', bio: 'Glitch-tinged electronic textures with a restless, modern pulse.', links: { spotify: '#', instagram: '#', youtube: '#' } },
  { name: 'Selin Ay', genre: 'Indie', country: 'Türkiye', image: '/assets/artists/selin-ay.jpg', alt: 'Portrait of Selin Ay, indie-pop artist (Türkiye)', seed: '#0891b2-#164e63', slug: 'selin-ay', bio: 'Indie-pop storyteller bridging Anatolian color and global production.', links: { spotify: '#', instagram: '#', youtube: '#' } },
]

export const artistGenres = [...new Set(artists.map((a) => a.genre))].sort()
export const artistBySlug = (slug) => artists.find((a) => a.slug === slug)
