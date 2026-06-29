// =====================================================================
//  NEWS / NEWSROOM DATA — drives the home "Our Latest News" section and
//  (later) the Newsroom page. Replace with real articles; `image` points to
//  a drop-in path under /public/assets/news/, falling back to generated art.
//  Recommended image size: 1200×800 (3:2), JPG/WebP.
// =====================================================================

export const news = [
  {
    slug: 'ocean-media-expands-distribution',
    category: 'Company',
    date: 'Jun 2026',
    readingTime: '3 min read',
    title: 'Ocean Media Expands Global Distribution Network',
    excerpt: 'New direct partnerships across 40+ platforms give our artists faster releases and deeper reporting worldwide.',
    image: '/assets/news/distribution.jpg',
    seed: '#111111-#3a3a3a',
  },
  {
    slug: 'spotlight-rising-roster',
    category: 'Artists',
    date: 'May 2026',
    readingTime: '5 min read',
    title: 'Spotlight: The Rising Roster Shaping 2026',
    excerpt: 'From phonk to deep house, meet the independent artists breaking through with Ocean Media this year.',
    image: '/assets/news/roster.jpg',
    seed: '#1a1a1a-#444444',
  },
  {
    slug: 'rights-management-playbook',
    category: 'Insight',
    date: 'Apr 2026',
    readingTime: '4 min read',
    title: 'A Modern Playbook for Music Rights Management',
    excerpt: 'How transparent ownership, neighbouring rights and royalty collection protect long-term catalog value.',
    image: '/assets/news/rights.jpg',
    seed: '#0d0d0d-#555555',
  },
]
