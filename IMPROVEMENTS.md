# Ocean Media — Improvements Log

What was changed, why, and how it was checked. Open issues are in `WEBSITE_AUDIT.md`; design rules are in `DESIGN_SYSTEM.md`.

**Verification available in this project:** `npm run build` (passes) and manual checks in desktop Chrome plus a 390px-wide frame. There are no tests, linter or type checker. "Verified" below means one of those two; anything else is marked.

## Measured results

| Metric | Before | After |
|---|---|---|
| Main JS bundle | 615.9 kB | 455.3 kB (143.3 kB gzip) |
| CSS | 57.7 kB | 51.4 kB (11.0 kB gzip) |
| Globe chunk (three.js, 852 kB) | fetched on every home load | fetched only within one screen of the section |
| Languages in the main bundle | 7 | 1 (English); others 26–28 kB each, on demand |

No Core Web Vitals were measured.

## 1. Navigation and information architecture

| Change | Why | Verified |
|---|---|---|
| Header nav uses router links and a scroll helper (`utils/scroll.js`) | Links from inner pages reloaded the whole site; on home you could not jump back to a section already passed, because the scenes are `position: sticky` | Browser |
| Route changes jump to the top instantly | Every navigation smooth-scrolled up from the bottom of the previous page | Browser |
| Footer links to Artists, Releases, Legal, Privacy, Terms and FAQ | Releases and all legal pages had no inbound links; FAQ had one | Browser |
| Footer audience links go to their own service pages | All four pointed at Artists | Browser |
| Redirect to the default language keeps `?query` and `#hash` | They were dropped | Browser |
| Roster tiles, search results and FAQ results deep-link (`/artists#slug`, `/releases#slug`, `/faq#faq-q-3`) and the target is highlighted or opened | Results used to land on the top of a generic page | Browser (FAQ landing position re-checked only at build level) |

## 2. Header

One consolidated CSS section, two states: transparent with white text over the home hero; a full-width white bar after the hero and on every other page. Fixed at all times. Adds a scroll-progress line, a gliding hover highlight on nav links and an Apply button.

Fixes inside it:
- **Mobile menu** moved out of `<header>`: a header with `backdrop-filter` becomes the containing block of fixed children and collapsed the menu. Diagnosed from the code; the menu was verified working at 390px.
- **Mobile Apply button** was black text on black — fixed and verified.
- Closed menu and closed search are removed from the tab order (`inert` / `visibility`).
- Menu closes itself when the window grows past the burger breakpoint.

## 3. Search

The header search did nothing. It now runs a small in-memory engine (`utils/search.js`):

- Covers artists, releases, services, FAQ questions, pages and legal documents.
- Ranked: title > keywords > body; whole word > prefix > mid-word > typo.
- Typo tolerant (1 edit for 4+ letters, 2 for 8+), multi-word AND, accent- and Turkish-ı-insensitive.
- Empty query shows the roster. Results are grouped with thumbnails. ↑/↓, Enter and Esc work.

Verified with 13 ranking cases in Node (all pass) and in the browser in Turkish.

## 4. Motion

- Page-change curtain; fade-in per page.
- Interior pages reveal their blocks on scroll through one hook (`utils/useAutoReveal.js`) instead of per-page wrappers. Attributes are removed after the transition so hover effects are unaffected.
- Hero carousel pauses on hover and focus, and does not autoplay under reduced motion.
- Framer Motion follows the OS reduced-motion setting.

Verified in the browser. Animation smoothness was not judged: the test window throttles animation frames.

## 5. Forms

| Change | Verified |
|---|---|
| Apply: per-field validation, email format check, focus moves to the first invalid field | Browser |
| Apply + Contact: real submission path (`utils/submitForm.js`, `FORM_ENDPOINTS`), sending state, disabled button, double-submit guard, failure message that keeps the input | Failure path in the browser against an unreachable address. Success against a real endpoint: **not verified** (none configured). |
| Success panels receive focus and are announced | Browser |
| Legal claim form fields have labels bound to inputs | Build only |

Design decision: one new colour token, `--danger` (`#b3261e`), reserved for form errors. The previous error colour was pale pink on white.

## 6. Pages

- **404**: was near-black text on a near-black panel. Now uses the page-hero surface. Verified.
- **Legal documents**: an inline style kept a two-column layout on phones. Now stacks. Verified.
- **FAQ**: answers were clipped at 400px. Height now animates to the real content height. Verified.
- **Release cards**: placeholder `#` listen links are no longer rendered.
- **Interior page hero** runs up behind the header instead of leaving a white strip.

## 7. Accessibility

- Focus ring turns white on dark surfaces (it was black on black).
- Hero dots have 24px targets and correct semantics.
- Filter chips expose `aria-pressed`; card titles are headings; language menu closes on Esc.
- Small text that failed contrast (breadcrumbs, filter labels, optional markers) uses `--muted`.
- Turkish pages no longer render artist names as "KAİA VOSS" (cards, roster tiles, search).

Not verified with a screen reader.

## 8. Performance and architecture

- **Languages load on demand.** `locales/extra.js` (all languages in one module) was split into `locales/extra/<lang>.json`. English stays in the main bundle as the fallback; the others are fetched before first render (`main.jsx`) or before a language switch, so nothing flashes in English. A script confirmed all 7 merged dictionaries are identical to before (423 strings each). Verified in the browser: `/tr` loads only the Turkish files.
- **Globe section** mounts only when within one viewport, with a same-size placeholder.
- **First hero image** loads eagerly with high priority instead of lazily.
- **Page-level error boundary**: a page that throws shows a recoverable message; header and footer keep working. Not triggered in testing (no page throws).
- **Dead code removed**: `HeroCarousel.jsx`, `DiscographyWall.jsx`, `ServiceCard.jsx`, `useReveal.js`, `discography.css`, the `LogoMark` and `audiences` exports, and 95 CSS rules for classes no component renders. Each was checked against the source before removal; the build passes.
- **CSS foundation**: header and search rules consolidated into one section each (previously a base block plus "revised" override blocks); tokens added for easing (`--ease-out`), the media placeholder colour and the layer stack; off-scale radii moved to the radius tokens.
- **Bug fixed during this pass**: the page curtain and `<main>` shared a React key, which logged a duplicate-key error on every navigation.
- `index.html` has a default meta description (managed by Helmet, so it is replaced rather than duplicated) and a `<noscript>` message.

## 9. Roster data (not yet used by any page)

- `src/data/roster.json`: 1,168 artists read from the Spotify for Artists roster — name, Spotify link, image URLs, slug. 946 have a profile photo, 221 only a release cover, 1 has none.
- `scripts/import-roster.mjs` rebuilds it from a fresh export.
- `scripts/roster-countries.mjs` and `src/data/roster-countries.json`: a paused attempt to find each artist's country (a handful of entries). A 41-artist sample showed listener geography identifies the country for only a small minority.

## 10. New files

`src/components/SiteSearch.jsx`, `src/utils/search.js`, `src/utils/scroll.js`, `src/utils/useNearViewport.js`, `src/utils/useAutoReveal.js`, `src/utils/submitForm.js`, `src/locales/extra/*.json`, `scripts/import-roster.mjs`, `scripts/roster-countries.mjs`, `DESIGN_SYSTEM.md`, `WEBSITE_AUDIT.md`, `IMPROVEMENTS.md`.

## 11. Decisions that need the owner

1. **Form endpoints** — where should Apply and Contact be delivered?
2. **Service naming** — "Release Strategy / Brand Partnerships …" or "Music Distribution / YouTube Content ID …"?
3. **Real values** for the site URL, contact emails and social links.
4. **Roster** — replace the 8 fictional artists with the real 1,168, and how to treat the 221 without a profile photo.
5. **Legal text** — review by counsel; translate or keep English.
