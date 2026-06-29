// =====================================================================
//  SERVICES DATA — drives the Services overview, the header dropdown,
//  the home "What we do" grid, and every /services/:slug detail page.
//  Service names are kept consistent across languages (product naming);
//  surrounding page chrome (labels, CTAs) is localized via locale files.
// =====================================================================

export const services = [
  {
    slug: 'music-distribution',
    name: 'Music Distribution',
    short: 'Deliver your music to major digital platforms worldwide.',
    icon: 'globe',
    tagline: 'Global delivery, done properly.',
    intro:
      'Ocean Media helps artists and labels deliver music to major streaming platforms, digital stores, and social music ecosystems through professional distribution operations — with clean metadata, coordinated timing, and dependable delivery checks.',
    included: [
      'Global DSP delivery within professional distribution workflows',
      'Release planning and scheduling',
      'Metadata control and quality checks',
      'Version management (single, EP, album, remix)',
      'Pre-release delivery checks',
      'Release operations and platform readiness',
    ],
    benefits: [
      'Your catalog reaches audiences where they already listen',
      'Clean, consistent metadata across platforms',
      'Coordinated release timing for maximum impact',
    ],
    related: ['label-services', 'marketing-playlisting', 'royalty-reporting'],
  },
  {
    slug: 'label-services',
    name: 'Label Services',
    short: 'Operational support for labels managing multiple artists.',
    icon: 'layers',
    tagline: 'Run your label like a global operation.',
    intro:
      'For labels managing multiple artists and release calendars, Ocean Media provides the operational backbone — from catalog organization to royalty reporting and strategic support.',
    included: [
      'Multi-artist release management',
      'Catalog organization and structure',
      'Release calendar planning',
      'Royalty reporting for partner labels',
      'Strategic label support',
      'Partner label operations',
    ],
    benefits: [
      'Scale your roster without scaling chaos',
      'Centralized reporting across all your artists',
      'A partner who understands label economics',
    ],
    related: ['royalty-reporting', 'catalog-management', 'music-distribution'],
  },
  {
    slug: 'artist-development',
    name: 'Artist Development',
    short: 'Long-term strategy for building an artist career.',
    icon: 'trending',
    tagline: 'Careers, not just releases.',
    intro:
      'Ocean Media supports artists beyond the release — helping shape brand positioning, release strategy, and audience development for sustainable, long-term growth.',
    included: [
      'Brand positioning and identity direction',
      'Release strategy and planning',
      'Audience development',
      'Content planning',
      'Social growth direction',
      'Long-term artist planning',
    ],
    benefits: [
      'A strategy that compounds over time',
      'Clarity on who your audience is and how to reach them',
      'Support that grows with your career',
    ],
    related: ['marketing-playlisting', 'music-distribution', 'label-services'],
  },
  {
    slug: 'rights-management',
    name: 'Rights Management',
    short: 'Protect ownership and clarify rights across your catalog.',
    icon: 'shield',
    tagline: 'Know what you own. Protect it.',
    intro:
      'Rights are the foundation of catalog value. Ocean Media helps document ownership, review rights, and support claims so your catalog stays protected and clear — depending on rights and documentation.',
    included: [
      'Copyright documentation',
      'Ownership review',
      'Claim support',
      'Takedown and dispute process guidance',
      'Rights protection',
      'Catalog ownership clarity',
    ],
    benefits: [
      'Ownership clarity across your entire catalog',
      'Documented rights that protect long-term value',
      'Informed support when issues arise',
    ],
    related: ['youtube-content-id', 'catalog-management', 'catalog-transfer'],
  },
  {
    slug: 'youtube-content-id',
    name: 'YouTube Content ID',
    short: 'Register assets and manage claims on video platforms.',
    icon: 'play',
    tagline: 'Protect and monetize on video — where eligible.',
    intro:
      'Where eligible, Ocean Media supports asset registration, claim management, and revenue tracking on video platforms — subject to platform policies and rights documentation.',
    included: [
      'Asset registration',
      'Claim management',
      'Revenue tracking',
      'Conflict review',
      'Usage monitoring',
      'Rights protection on video platforms',
    ],
    benefits: [
      'Your sound recordings are identified across eligible video uploads',
      'Revenue tracking on monetizable usage',
      'Careful conflict review when claims overlap',
    ],
    related: ['rights-management', 'royalty-reporting', 'catalog-management'],
  },
  {
    slug: 'catalog-management',
    name: 'Catalog Management',
    short: 'Keep your catalog clean, organized, and discoverable.',
    icon: 'grid',
    tagline: 'A catalog that stays healthy and earning.',
    intro:
      'A well-managed catalog keeps earning for years. Ocean Media handles metadata cleanup, version organization, and rights documentation so your releases stay discoverable and well-structured.',
    included: [
      'Metadata cleanup',
      'Version organization',
      'Release grouping',
      'Rights documentation',
      'Catalog maintenance',
      'Reporting structure',
    ],
    benefits: [
      'Clean metadata that improves discoverability',
      'An organized catalog that is easy to report on',
      'Long-term catalog health',
    ],
    related: ['rights-management', 'catalog-transfer', 'royalty-reporting'],
  },
  {
    slug: 'catalog-transfer',
    name: 'Catalog Transfer',
    short: 'Move your catalog to Ocean Media without losing control.',
    icon: 'move',
    tagline: 'Move your catalog without losing control.',
    intro:
      'Switching distributors should never put your catalog at risk. Ocean Media plans and coordinates the transition carefully — from release review to takedown and re-delivery — so you keep control throughout.',
    included: [
      'Existing release review',
      'Distributor transition planning',
      'Metadata matching',
      'ISRC / UPC handling',
      'Takedown and re-delivery coordination',
      'Royalty transition explanation',
      'Catalog migration strategy',
    ],
    benefits: [
      'A planned migration that protects your existing presence',
      'Preserved ISRCs and UPCs where possible',
      'Clarity on how royalties transition',
    ],
    related: ['catalog-management', 'rights-management', 'music-distribution'],
  },
  {
    slug: 'marketing-playlisting',
    name: 'Marketing & Playlisting',
    short: 'Genre-focused campaigns and playlist pitching preparation.',
    icon: 'megaphone',
    tagline: 'Get the right ears on your release.',
    intro:
      'Ocean Media plans release campaigns and prepares playlist pitches with real genre experience. We never guarantee placements or streams — we prepare your release to perform.',
    included: [
      'Release campaign planning',
      'Playlist pitching preparation',
      'Social content direction',
      'Audience growth strategy',
      'Genre-focused marketing',
      'Performance review',
    ],
    benefits: [
      'Campaigns informed by genre experience',
      'Professional playlist pitch preparation',
      'A clear view of what worked after release',
    ],
    related: ['artist-development', 'music-distribution', 'royalty-reporting'],
  },
  {
    slug: 'royalty-reporting',
    name: 'Royalty Reporting',
    short: 'Transparent reporting and catalog performance insight.',
    icon: 'chart',
    tagline: 'Always know how your catalog performs.',
    intro:
      'Transparency builds trust. Ocean Media provides clear, organized royalty reporting with catalog performance insight on regular reporting cycles.',
    included: [
      'Transparent reporting',
      'Revenue tracking',
      'Artist and label reporting cycles',
      'Catalog performance insights',
      'Statement organization',
    ],
    benefits: [
      'Clear statements you can actually understand',
      'Insight into which releases drive performance',
      'Reporting cadence you can rely on',
    ],
    related: ['catalog-management', 'label-services', 'music-distribution'],
  },
]

export const serviceBySlug = (slug) => services.find((s) => s.slug === slug)
