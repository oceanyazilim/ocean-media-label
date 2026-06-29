// =====================================================================
//  RELEASES DATA — drives the Releases catalog page, the home
//  Featured Releases grid, and the interactive Discography Record Wall.
//
//  ASSETS: `cover` points to the drop-in path under /public/assets/releases/.
//  Until that file exists, a generated gradient/soundwave cover is shown
//  automatically (see components/CoverArt.jsx — graceful onError fallback),
//  so the catalog looks complete right now. Add the real file at the given
//  path and it appears instantly — no code change needed.
//  `alt` = the descriptive alt text used for SEO/accessibility once a real
//  cover image is in place. Recommended cover size: 1000×1000 (1:1), JPG/WebP.
// =====================================================================

export const releases = [
  { title: 'Midnight Tide', artist: 'Kaia Voss', date: '2026', year: 2026, genre: 'Electronic', type: 'Single', label: 'Ocean Media', cover: '/assets/releases/midnight-tide.jpg', alt: 'Cover art for “Midnight Tide” by Kaia Voss — atmospheric electronic single', seed: '#0ea5e9-#1e3a8a', slug: 'midnight-tide', links: { spotify: '#', appleMusic: '#', youtube: '#' } },
  { title: 'Concrete Dreams', artist: 'Rovan', date: '2026', year: 2026, genre: 'Phonk', type: 'Single', label: 'Ocean Media', cover: '/assets/releases/concrete-dreams.jpg', alt: 'Cover art for “Concrete Dreams” by Rovan — dark phonk single', seed: '#7c3aed-#0f172a', slug: 'concrete-dreams', links: { spotify: '#', appleMusic: '#', youtube: '#' } },
  { title: 'Saudade', artist: 'Lia Marques', date: '2025', year: 2025, genre: 'Pop', type: 'EP', label: 'Ocean Media', cover: '/assets/releases/saudade.jpg', alt: 'Cover art for the “Saudade” EP by Lia Marques — contemporary pop', seed: '#06b6d4-#155e75', slug: 'saudade', links: { spotify: '#', appleMusic: '#', youtube: '#' } },
  { title: 'Northbound', artist: 'Atlas Grey', date: '2025', year: 2025, genre: 'Indie', type: 'Album', label: 'Ocean Media', cover: '/assets/releases/northbound.jpg', alt: 'Cover art for the “Northbound” album by Atlas Grey — indie', seed: '#38bdf8-#0c4a6e', slug: 'northbound', links: { spotify: '#', appleMusic: '#', youtube: '#' } },
  { title: 'Gravity Low', artist: 'NOVethree', date: '2026', year: 2026, genre: 'Hip-Hop', type: 'Single', label: 'Ocean Media', cover: '/assets/releases/gravity-low.jpg', alt: 'Cover art for “Gravity Low” by NOVethree — hip-hop single', seed: '#22d3ee-#1e293b', slug: 'gravity-low', links: { spotify: '#', appleMusic: '#', youtube: '#' } },
  { title: 'Harbor Lights', artist: 'Mara Oceanic', date: '2025', year: 2025, genre: 'House', type: 'Single', label: 'Ocean Media', cover: '/assets/releases/harbor-lights.jpg', alt: 'Cover art for “Harbor Lights” by Mara Oceanic — deep house single', seed: '#0ea5e9-#312e81', slug: 'harbor-lights', links: { spotify: '#', appleMusic: '#', youtube: '#' } },
  { title: 'Static Bloom', artist: 'Vell', date: '2024', year: 2024, genre: 'Electronic', type: 'EP', label: 'Ocean Media', cover: '/assets/releases/static-bloom.jpg', alt: 'Cover art for the “Static Bloom” EP by Vell — electronic', seed: '#2dd4bf-#0f766e', slug: 'static-bloom', links: { spotify: '#', appleMusic: '#', youtube: '#' } },
  { title: 'Lowtide Theory', artist: 'Kaia Voss', date: '2024', year: 2024, genre: 'Electronic', type: 'Album', label: 'Ocean Media', cover: '/assets/releases/lowtide-theory.jpg', alt: 'Cover art for the “Lowtide Theory” album by Kaia Voss — electronic', seed: '#3b82f6-#1e1b4b', slug: 'lowtide-theory', links: { spotify: '#', appleMusic: '#', youtube: '#' } },
  { title: 'Crimson Hour', artist: 'Selin Ay', date: '2026', year: 2026, genre: 'Pop', type: 'Single', label: 'Ocean Media', cover: '/assets/releases/crimson-hour.jpg', alt: 'Cover art for “Crimson Hour” by Selin Ay — indie-pop single', seed: '#0891b2-#164e63', slug: 'crimson-hour', links: { spotify: '#', appleMusic: '#', youtube: '#' } },
  { title: 'Deepwater', artist: 'Atlas Grey', date: '2024', year: 2024, genre: 'Indie', type: 'Single', label: 'Ocean Media', cover: '/assets/releases/deepwater.jpg', alt: 'Cover art for “Deepwater” by Atlas Grey — indie single', seed: '#0284c7-#0c4a6e', slug: 'deepwater', links: { spotify: '#', appleMusic: '#', youtube: '#' } },
  { title: 'Phantom Drive', artist: 'Rovan', date: '2025', year: 2025, genre: 'Phonk', type: 'Single', label: 'Ocean Media', cover: '/assets/releases/phantom-drive.jpg', alt: 'Cover art for “Phantom Drive” by Rovan — phonk single', seed: '#6366f1-#0f172a', slug: 'phantom-drive', links: { spotify: '#', appleMusic: '#', youtube: '#' } },
  { title: 'Coastline', artist: 'Mara Oceanic', date: '2026', year: 2026, genre: 'House', type: 'EP', label: 'Ocean Media', cover: '/assets/releases/coastline.jpg', alt: 'Cover art for the “Coastline” EP by Mara Oceanic — house', seed: '#14b8a6-#155e75', slug: 'coastline', links: { spotify: '#', appleMusic: '#', youtube: '#' } },
  { title: 'After the Storm', artist: 'Lia Marques', date: '2024', year: 2024, genre: 'Pop', type: 'Single', label: 'Ocean Media', cover: '/assets/releases/after-the-storm.jpg', alt: 'Cover art for “After the Storm” by Lia Marques — pop single', seed: '#0ea5e9-#1e40af', slug: 'after-the-storm', links: { spotify: '#', appleMusic: '#', youtube: '#' } },
  { title: 'Undertow', artist: 'Vell', date: '2026', year: 2026, genre: 'Electronic', type: 'Single', label: 'Ocean Media', cover: '/assets/releases/undertow.jpg', alt: 'Cover art for “Undertow” by Vell — electronic single', seed: '#06b6d4-#0e7490', slug: 'undertow', links: { spotify: '#', appleMusic: '#', youtube: '#' } },
  { title: 'Neon Current', artist: 'NOVethree', date: '2025', year: 2025, genre: 'Hip-Hop', type: 'EP', label: 'Ocean Media', cover: '/assets/releases/neon-current.jpg', alt: 'Cover art for the “Neon Current” EP by NOVethree — hip-hop', seed: '#0ea5e9-#4c1d95', slug: 'neon-current', links: { spotify: '#', appleMusic: '#', youtube: '#' } },
  { title: 'Salt & Signal', artist: 'Selin Ay', date: '2025', year: 2025, genre: 'Indie', type: 'Album', label: 'Ocean Media', cover: '/assets/releases/salt-and-signal.jpg', alt: 'Cover art for the “Salt & Signal” album by Selin Ay — indie', seed: '#0d9488-#134e4a', slug: 'salt-and-signal', links: { spotify: '#', appleMusic: '#', youtube: '#' } },
]

export const releaseGenres = [...new Set(releases.map((r) => r.genre))].sort()
export const releaseYears = [...new Set(releases.map((r) => r.year))].sort((a, b) => b - a)
export const releaseArtists = [...new Set(releases.map((r) => r.artist))].sort()
export const releaseTypes = [...new Set(releases.map((r) => r.type))].sort()
