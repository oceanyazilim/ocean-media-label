# Ocean Media — Design System

This describes the design system **as implemented** in `src/styles/global.css` (tokens, primitives) and `src/styles/components.css` (components). Follow it when adding pages or components so they look native.

## 1. Identity

Black and white, photo-forward, editorial. Modelled on believe.com.

- **Monochrome.** Black, white and warm off-whites only. Colour comes from photography, not from the UI.
- **Heavy uppercase display type** with tight leading for every heading.
- **Sharp geometry.** Corners are 2–4px. Full rounding is reserved for pills, chips, avatars and icon buttons.
- **Solid black panels** (footer, CTA band, "Who we are" split) set against white and warm off-white sections.
- **Eyebrows in parentheses**: `(OUR ROSTER)` above section titles.
- **Do not add** blue/navy accents, gradients as decoration, glassmorphism or soft rounded cards.

One deliberate exception: the Global Offices globe section (`.global-offices`) uses a blue gradient and per-country flag tints. It is the site's single colour moment; do not extend that palette elsewhere.

## 2. Colour tokens

Defined on `:root` in `global.css`.

> **Naming warning.** The token names are inherited from an earlier dark theme and several are inverted: `--white` is the near-black heading colour and `--ink-900` is the white page background. Use the table below, not the names, to pick a token.

| Role | Token | Value |
|---|---|---|
| Page background | `--ink-900` | `#ffffff` |
| Alt section / page hero background | `--ink-850` | `#f4f2ef` |
| Alt surfaces, hover fills | `--ink-800`, `--ink-700`, `--ink-600` | `#ece8e3` → `#d6d0c7` |
| Solid black panels, footer, primary buttons | `--black` | `#050505` |
| Media placeholder (behind photos / cover art) | `--surface-dark` | `#161310` |
| Headings | `--white` | `#050505` |
| Body text | `--text` | `#141414` |
| Secondary text | `--muted` | `#6f6f6f` |
| Faint text — large or decorative only | `--muted-2` | `#9a958d` |
| Hairline border | `--line` | black 12% |
| Stronger border (inputs, chips) | `--line-strong` | black 22% |
| Form errors — the only non-mono colour | `--danger` | `#b3261e` |

Rules:

- `--muted-2` fails contrast for small text. Use `--muted` for anything under ~18px.
- On black surfaces use white at reduced opacity: about `0.72` for body text, `0.45` for labels.
- `--ocean-*`, `--aqua`, `--deep`, `--accent*`, `--grad-*` are legacy aliases that all resolve to black/white. Do not use them in new code.

## 3. Typography

| Token | Family | Use |
|---|---|---|
| `--font-display` | Archivo (600–900) | Headings, buttons, nav, labels, eyebrows |
| `--font-body` | Inter (400–700) | Paragraphs, form values |

- `h1`–`h5`: weight 900, uppercase, `line-height` ≈ 0.92–0.95, negative letter-spacing. Sizes are fluid `clamp()` values — do not set fixed heading sizes.
- Body: 16px, `line-height: 1.6`. Paragraphs inside headed blocks reset `text-transform: none`.
- Small labels (eyebrow, filter label, footer column title): display font, 0.7–0.78rem, weight 600–700, uppercase, letter-spacing 0.1–0.18em.
- Artist and release names are proper nouns: add `lang="en"` so Turkish pages don't upper-case `i` to `İ`.

## 4. Spacing and layout

| Token / class | Value |
|---|---|
| `--container` / `.container` | 1200px max, gutter `clamp(18px, 4vw, 44px)` |
| `--container-wide` / `.container-wide` | 1440px max, same gutter |
| `--space-section` / `.section` | `clamp(64px, 9vw, 132px)` vertical padding |
| `.section--tight` | `clamp(48px, 6vw, 88px)` |
| `--header-h` | 74px |

- Grids: `.grid` with `--2` / `--3` / `--4` / `--cards`; gap 18px. Card padding 26–34px.
- Section backgrounds: default white, `.section--alt` warm off-white, `.section--dark` black.
- Main breakpoints: **1080px** (desktop nav ↔ burger), **860–920px** (two columns → one), **560–640px** (phone). The home "scene stack" is desktop-only (≥1024px).

## 5. Surfaces, borders, radius

| Token | Value | Use |
|---|---|---|
| `--r-sm` | 2px | Buttons, inputs, small tiles |
| `--r-md` | 3px | Cards, media |
| `--r-xl` | 4px | Floating panels (search, record-wall cards) |
| `999px` / `50%` | — | Chips, tags, pills, avatars, icon buttons |
| `--shadow-card` | soft, low | Floating elements only |

Cards are flat: white, 1px `--line` border, no shadow at rest. Hover = border turns black + lift of 3–6px.

## 6. Components

**Buttons** (`.btn`): display font, uppercase, 0.86rem, padding `15px 30px`, radius `--r-sm`.
- `.btn--primary` — black; inverts to white on hover. The one main action per view.
- `.btn--ghost` — outlined; fills black on hover. Secondary actions.
- `.btn--accent` — black pill; used for "see all" style links.
- `.btn--small`, `.btn--block` — size modifiers.
- On dark surfaces (hero, CTA band, transparent header) the colours invert: primary is white.
- `:active` nudges 1px; `:disabled` is 45% opacity and not clickable. Disable the submit button while a form is sending.
- Text link with a `+`: `.link-arrow`.

**Forms** (`.form`, `.form-grid`, `.field`, `.input` / `.select` / `.textarea`):
- Label above the field, display font, uppercase, 0.78rem. Required = `<span class="req">*</span>`; optional = `<span class="opt">`.
- Focus: black border plus a 1px black ring. Error: `aria-invalid="true"` on the field and a `.field__error` message linked with `aria-describedby`.
- Whole-form failure: `.form__error` with `role="alert"`. Success: `.form-success` panel that receives focus.

**Cards**: `.card` (icon + title + text), `.artist`, `.release`, `.news__card`, `.svc-ov__item`. Card titles are real `h3`s.

**Navigation**
- Header (`.header`): fixed, full width. Transparent with white text over the home hero (`.header--over`); otherwise a white bar with a hairline border, plus a shadow once the page scrolls (`.is-scrolled`).
- Below 1080px the nav collapses into `.mobile-nav` (full-screen panel under the header).
- Page context: `.breadcrumb` at the top of every interior `.page-hero`.
- Footer: black, four link columns, then a bar with copyright, legal links and social icons.

**Page hero** (`.page-hero`): warm off-white band that runs up behind the header. Contents: breadcrumb → eyebrow → `h1` → one paragraph.

**Filters**: `.chip` pills; `.is-active` = black fill; set `aria-pressed`.

**Accordion** (`.accordion`, `.acc-item`): height animates with `grid-template-rows: 0fr → 1fr`. Never use a fixed `max-height`.

**Search** (`.header__search`): floating panel under the header with grouped results (`.search-group`, `.search-hit`).

## 7. Icons

One inline set in `src/components/Icon.jsx`: 24px viewBox, stroke 1.7, `currentColor`, round caps. Use `<Icon name size />`; add new icons to that file in the same style. Typical sizes: 15–18px inline, 20–22px in buttons and cards. Do not add an icon library.

## 8. Motion

- **Easing**: `var(--ease-out)` (`cubic-bezier(0.16, 1, 0.3, 1)`) for anything that moves; plain `ease` for colour and opacity.
- **Durations**: 0.2s hover colour, 0.3–0.45s lifts and panels, 0.7–0.9s scroll reveals.
- **Home** sections use Framer Motion presets from `components/Motion.jsx` (`Reveal`, `RevealGroup`, `Item`, `fadeUp`, `scaleIn`).
- **Interior pages** get reveals automatically from `utils/useAutoReveal.js`. A new block type only needs its selector added to `GROUPS` there.
- **Page changes** play a black curtain wipe (`.page-curtain`).
- Hover: cards lift, images zoom ~6%, arrows slide.
- **Reduced motion** is honoured in CSS and in Framer Motion (`MotionConfig reducedMotion="user"`). Keep it that way: no essential information may depend on an animation.

## 9. Layers

`--z-mobile-nav` 90 → `--z-backdrop` 95 → `--z-header` 100 → `--z-curtain` 150 → `--z-skip-link` 200. Use these tokens for anything that overlays the page.

## 10. Accessibility requirements

- Every interactive element is a real `<a>` or `<button>` with a visible `:focus-visible` ring — black on light surfaces, white on dark ones (see the list of dark surfaces in `global.css`).
- Touch targets ≥ 24px, ideally 44px.
- One `h1` per page; card and section titles use real heading elements.
- Decorative images get `alt=""`; meaningful ones get descriptive alt text.
- Closed panels (search, mobile menu, accordion answers) must leave the tab order: use `visibility: hidden` or `inert`, not only opacity or transform.
- All visible text goes through `t()` and exists in all seven languages.

## 11. Adding something new

1. Start from an existing section of the same type and reuse its classes.
2. Use tokens for colour, radius, easing and z-index. No new hex values.
3. Headings uppercase in the display font; body text sentence case in Inter.
4. Put strings in `src/locales/<lang>.json` or `src/locales/extra/<lang>.json` for every language.
5. Check 390px, 1080px and 1440px widths, keyboard focus, and reduced motion.
