# Ocean Media — Website Audit

Audit of the repository as of October 2026. What was fixed is listed in `IMPROVEMENTS.md`; this file records what the product is, what was found, and what is still open.

Each finding is marked **observed** (seen in the code), **confirmed** (reproduced in a browser or by a build/test) or **risk** (plausible, not reproduced).

## 1. What this product is

A multilingual **marketing website** for a music label / distribution company. It is a static single-page app. There is **no backend, database, authentication, dashboard or admin area** in this repository, so those parts of a full-stack review do not apply.

| Area | Finding |
|---|---|
| Framework | React 18, Vite 5, React Router 6 (client-side routing only) |
| Styling | Two hand-written CSS files with custom-property tokens. No Tailwind or UI library. |
| Motion | Framer Motion |
| 3D | three.js via @react-three/fiber and drei (home globe only) |
| SEO | react-helmet-async: per-page title, description, canonical, hreflang, Open Graph, JSON-LD |
| i18n | Own implementation, 7 languages (en, tr, de, fr, it, pt, ru), `/:lang/...` URLs, 423 strings per language |
| Data | Static JS/JSON files in `src/data/` |
| Tests / lint / types | None configured. `npm run build` is the only automated check. |
| Package manager | npm |

Data flow: `src/data/*` and `src/locales/*` → page components → shared components. Nothing is fetched at runtime except lazy chunks (languages, the globe).

## 2. Routes

All routes live under `/:lang`. Unknown languages redirect to `/en/...`.

| Route | Purpose | Primary action | State |
|---|---|---|---|
| `/` | Brand statement, roster, audiences, catalog wall, about, offices, news | Apply / explore services | Strongest page. Desktop uses a full-screen "scene stack". |
| `/about` | Company story, values, stats | Apply | Fine. Stats are locale strings — verify the figures. |
| `/services` | Overview of 8 services | Open a service | Fine. |
| `/services/:slug` | One service: what's included, benefits, related | Apply | **Content mismatch**, see 4.2. English only. |
| `/artists` | Roster grid with genre filter | — | Shows 8 fictional artists, see 4.3. |
| `/releases` | Catalog grid with genre / year / type filters | Listen | Fictional releases; listen links are placeholders. |
| `/partners` | Partner categories | Apply | Fine. |
| `/apply` | Application form (17 fields) | Submit | **Not delivered anywhere**, see 4.1. |
| `/contact` | Contact form + email channels | Submit | **Not delivered anywhere**; emails are `example.com`. |
| `/faq` | Accordion of questions | — | Fine. |
| `/legal`, `/legal/:slug` | 6 policy documents | — | Placeholder legal text, English only. |
| `*` | 404 | Back to home | Fine. |

## 3. Quality scores

Scale 0–10. "Before" is the state at the first audit; "now" reflects only what was changed and verified.

| Dimension | Before | Now | Why |
|---|---|---|---|
| Visual consistency | 6 | 8 | Off-scale radii, an invisible 404 and a black-on-black button fixed; one header look. The globe section still deliberately breaks the palette. |
| Typography and hierarchy | 7 | 8 | Strong display system from the start. Card titles are real headings now; small-text contrast fixed. |
| Layout quality | 7 | 8 | Legal pages no longer squeezed on phones; page hero runs behind the header. |
| Component quality | 5 | 7 | Buttons, forms, accordion and search have complete states. No component tests. |
| Navigation and usability | 4 | 8 | Search works; section links work from any page and in both directions; Releases, Legal and FAQ are reachable. |
| Responsive experience | 5 | 7 | Checked at 390px and desktop. Tablet widths and real devices not checked. |
| Accessibility | 4 | 7 | Focus rings on dark surfaces, carousel pause, reduced motion, error announcements. The globe and record wall remain mouse-only. |
| Frontend maintainability | 5 | 7 | Dead files and ~17 kB of dead CSS removed, header CSS consolidated, tokens for easing and layers. Still no types, lint or tests. |
| Backend reliability | n/a | n/a | No backend. |
| Performance | 5 | 7 | Main JS 610 → 455 kB; the 852 kB globe chunk now loads only near the viewport. No Web Vitals measured. |
| Error handling | 3 | 6 | Page-level error boundary, form failure state. Forms still unconnected. |
| Overall product coherence | 5 | 6 | Capped by placeholder content (fictional roster, example emails, placeholder legal text, unconnected forms). |

## 4. Open findings

### P0 — blocks going live

**4.1 Forms are not delivered (confirmed).** Apply and Contact show a success message, but `FORM_ENDPOINTS` in `src/config/site.js` is empty, so nothing is sent. The submission code, loading state and error state are in place and verified; an endpoint has to be supplied.

**4.2 Service names do not match their pages (confirmed).** The overview, footer and search use the translated names in `locales/extra/*.json` (for example `music-distribution` → "Release Strategy", `youtube-content-id` → "Brand Partnerships"). The detail pages still render the original names and copy from `src/data/services.js`. A visitor clicks "Brand Partnerships" and lands on a page about YouTube Content ID. One of the two naming schemes has to be chosen and the detail copy rewritten and translated to match.

**4.3 Placeholder content is live (observed).**
- `SITE_URL` is `https://example.com`, so every canonical, hreflang, Open Graph URL and the sitemap point there.
- All contact emails are `@example.com`; social links point at bare domains.
- The roster and catalog are 8 fictional artists and 16 fictional releases with no image files. The real roster (1,168 artists) is in `src/data/roster.json` but no page uses it yet.
- Legal documents are marked as placeholder text for review by counsel.
- All news cards and "See all articles" link to About; there is no news page.

### P1 — high

**4.4 No server rendering or prerendering (observed).** Titles, descriptions and content exist only after JavaScript runs. Search engines that execute JS will index it; link previews (WhatsApp, X, LinkedIn) and non-JS crawlers will see only the default title and description. Prerendering the routes at build time would fix this.

**4.5 Detail and legal pages are English only (observed).** `services.js` and `legal.js` hold English copy; on `/tr/services/...` the chrome is Turkish and the body is English.

**4.6 Globe and record wall are not keyboard accessible (observed).** Office markers are WebGL objects and the record wall is drag-only. The information in them is not available another way.

**4.7 No automated checks (observed).** No tests, linter or type checking. Every change relies on manual verification.

### P2 — medium

- **Hard-coded English ARIA labels** in the hero carousel ("Featured artists", "Go to …"), release links ("on Spotify") and the header logo link.
- **Main bundle is still 455 kB** (143 kB gzipped). Pages are not code-split; Framer Motion and React Router are most of the weight.
- **Hero slogan image** is a 158 kB PNG shown at about 170px wide.
- **Google Fonts** are loaded from a render-blocking stylesheet (10 weights across two families).
- **Token names are inverted** (`--white` is near-black). Documented in `DESIGN_SYSTEM.md`; renaming would touch most of the CSS.
- **Open Graph image** is an SVG; most social platforms require PNG or JPG.
- **React Router v7 future-flag warnings** in the dev console (harmless today).

### P3 — low

- The breakpoint set is irregular (480, 520, 560, 620, 640, 760, 860, 900, 919, 960, 980, 1024, 1080, 1280).
- `bg-grid` is applied on every page hero but is a no-op.
- Breadcrumb "Legal" label reuses the hero eyebrow string.

## 5. Not evaluated

- Real devices, Safari and Firefox. All browser checks were in desktop Chrome, with a 390px frame for phone layouts.
- Tablet widths (768–1024px).
- Screen readers. Semantics were checked in the DOM, not with assistive technology.
- Core Web Vitals. No Lighthouse or field data was collected; bundle sizes are the only measurements.
- Production hosting: redirects, caching headers, security headers and the SPA fallback are outside this repository.
- Translation quality of the six non-English languages (only completeness was checked).
