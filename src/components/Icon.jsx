// Minimal inline icon set (stroke-based, currentColor). Keeps the bundle
// light and avoids an icon dependency.
const P = {
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></>,
  trending: <><path d="m3 17 6-6 4 4 8-8" /><path d="M17 7h4v4" /></>,
  shield: <><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>,
  play: <><path d="m8 5 11 7-11 7V5Z" /></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  move: <><path d="M5 9 2 12l3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20" /></>,
  megaphone: <><path d="M3 11v2a1 1 0 0 0 1 1h2l9 5V5L6 10H4a1 1 0 0 0-1 1Z" /><path d="M18 8a4 4 0 0 1 0 8" /></>,
  chart: <><path d="M4 4v16h16" /><rect x="7" y="11" width="3" height="6" /><rect x="12" y="7" width="3" height="10" /><rect x="17" y="13" width="3" height="4" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M6 11a6 6 0 0 0 12 0M12 17v4M8 21h8" /></>,
  sliders: <><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" /></>,
  link: <><path d="M9 15 15 9M10 6l1-1a4 4 0 0 1 6 6l-1 1M14 18l-1 1a4 4 0 0 1-6-6l1-1" /></>,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0M16 6a3 3 0 0 1 0 6M21 20a6 6 0 0 0-4-5.6" /></>,
  rocket: <><path d="M5 15c-1 1-2 5-2 5s4-1 5-2c1.5-1.5 1.5-3.5 0-5s-3.5-1.5-3 2Z" /><path d="M9 11c4-7 9-8 12-8 0 3-1 8-8 12l-4-4Z" /><circle cx="15" cy="9" r="1.4" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  check: <><path d="M20 6 9 17l-5-5" /></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.4-3.4" /></>,
  close: <><path d="M6 6l12 12M18 6 6 18" /></>,
  spotify: <><circle cx="12" cy="12" r="9" /><path d="M7.5 9.5c3-1 6.5-.5 9 1M8 13c2.5-.8 5-.4 7 .8M8.5 16c2-.6 3.8-.3 5.2.6" /></>,
  apple: <><path d="M16 3c-1 .2-2.2 1-2.8 2M12 8c-1.5-1.5-4-1.6-5.5 0C5 9.5 5 13 7 16c1 1.5 2 2 3 1.5M12 8c1.5-1.5 4-1.6 5.5 0C19 9.5 19 13 17 16c-1 1.5-2 2-3 1.5" /></>,
  youtube: <><rect x="3" y="6" width="18" height="12" rx="3" /><path d="m10 9 5 3-5 3V9Z" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r="1" /></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 17v-7" /></>,
  tiktok: <><path d="M14 4v8.5a3.5 3.5 0 1 1-3-3.46" /><path d="M14 6a4 4 0 0 0 4 4" /></>,
  soundcloud: <><path d="M4 14v3M7 12v5M10 10v7M13 9v8M16 11v6a0 0 0 0 0 0 0h2a3 3 0 0 0 .3-6A4.5 4.5 0 0 0 10 9.5" /></>,
}

export default function Icon({ name, size = 22, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {P[name] || P.grid}
    </svg>
  )
}
