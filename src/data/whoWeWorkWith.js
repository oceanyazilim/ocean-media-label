// =====================================================================
//  "WHO WE WORK WITH" data for the home page. Each item links to a relevant
//  service. Labels/text are localized via locale keys (home.workWith.items);
//  the English copy here is only a fallback.
// =====================================================================

// "Made for the music industry" — interactive accordion list. Clicking an item
// swaps the large image on the right. Image falls back to generated art until a
// real file exists at /public/assets/work-with/.
export const workWith = [
  { key: 'artists', label: 'For Artists', caption: 'Kaia Voss', text: 'Distribution, marketing and rights tools built for independent artists to release and grow globally.', to: 'services/music-distribution', image: '/assets/work-with/artists.jpg', seed: '#0f0f0f-#4a4a4a' },
  { key: 'songwriters', label: 'For Songwriters', caption: 'Selin Ay', text: 'Publishing administration and royalty collection so songwriters get paid everywhere their work is used.', to: 'services/rights-management', image: '/assets/work-with/songwriters.jpg', seed: '#161616-#555555' },
  { key: 'labels', label: 'For Labels', caption: 'Mara Oceanic', text: 'Operational, distribution and analytics partnership for labels managing rosters and release calendars.', to: 'services/label-services', image: '/assets/work-with/labels.jpg', seed: '#0a0a0a-#3d3d3d' },
  { key: 'publishers', label: 'For Publishers', caption: 'Atlas Grey', text: 'Catalog management, sync and global collection for publishers protecting long-term value.', to: 'services/catalog-management', image: '/assets/work-with/publishers.jpg', seed: '#121212-#4f4f4f' },
]
