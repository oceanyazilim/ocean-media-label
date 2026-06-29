// =====================================================================
//  "WHO WE WORK WITH" cards for the home page. Each links to a relevant
//  service or the apply page. Titles/text are localized via locale keys
//  where present; English fallbacks live here for resilience.
// =====================================================================

export const audiences = [
  { key: 'artists', icon: 'mic', title: 'Artists', text: 'Independent creators ready to release, grow, and protect their music globally.', to: 'services/music-distribution' },
  { key: 'labels', icon: 'layers', title: 'Labels', text: 'Labels managing multiple artists, catalogs, and release calendars.', to: 'services/label-services' },
  { key: 'producers', icon: 'sliders', title: 'Producers', text: 'Producers who own recordings and want them distributed and monetized.', to: 'services/music-distribution' },
  { key: 'catalogOwners', icon: 'grid', title: 'Catalog Owners', text: 'Owners of existing catalogs seeking better management and growth.', to: 'services/catalog-management' },
  { key: 'rightsHolders', icon: 'shield', title: 'Rights Holders', text: 'Rights holders who need ownership clarity and rights protection.', to: 'services/rights-management' },
  { key: 'partnerLabels', icon: 'link', title: 'Partner Labels', text: 'Labels looking for an operational and distribution partner.', to: 'services/label-services' },
  { key: 'managers', icon: 'users', title: 'Managers', text: 'Managers coordinating releases and strategy on behalf of artists.', to: 'apply' },
  { key: 'entrepreneurs', icon: 'rocket', title: 'Independent Music Entrepreneurs', text: 'Builders turning music projects into sustainable businesses.', to: 'apply' },
]

// "Made for the music industry" — interactive accordion list. Clicking an item
// swaps the large image on the right. Image falls back to generated art until a
// real file exists at /public/assets/work-with/.
export const workWith = [
  { key: 'artists', label: 'For Artists', caption: 'Kaia Voss', text: 'Distribution, marketing and rights tools built for independent artists to release and grow globally.', to: 'services/music-distribution', image: '/assets/work-with/artists.jpg', seed: '#0f0f0f-#4a4a4a' },
  { key: 'songwriters', label: 'For Songwriters', caption: 'Selin Ay', text: 'Publishing administration and royalty collection so songwriters get paid everywhere their work is used.', to: 'services/rights-management', image: '/assets/work-with/songwriters.jpg', seed: '#161616-#555555' },
  { key: 'labels', label: 'For Labels', caption: 'Mara Oceanic', text: 'Operational, distribution and analytics partnership for labels managing rosters and release calendars.', to: 'services/label-services', image: '/assets/work-with/labels.jpg', seed: '#0a0a0a-#3d3d3d' },
  { key: 'publishers', label: 'For Publishers', caption: 'Atlas Grey', text: 'Catalog management, sync and global collection for publishers protecting long-term value.', to: 'services/catalog-management', image: '/assets/work-with/publishers.jpg', seed: '#121212-#4f4f4f' },
]
