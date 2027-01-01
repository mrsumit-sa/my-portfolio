# Testing & Performance Log

Portfolio: https://mrsumit-sa.github.io/my-portfolio/
Repository: https://github.com/mrsumit-sa/my-portfolio
Date: 2 January 2027

## Lighthouse audits (mobile)

Tool: Lighthouse 13.9.1 (Chrome 159 headless), default mobile form factor —
412 × 823 emulated viewport (Moto G Power class), simulated Slow-4G-style
throttling ("simulate" throttling method). Categories: Performance,
Accessibility, Best Practices, SEO. The **same page and settings** were used
for the before and after runs.

### Before (original static page, local dev server)

| Category | Score |
| --- | --- |
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 96 |
| SEO | 100 |

- FCP 0.8 s · LCP 0.8 s · Speed Index 0.9 s · TBT 0 ms · CLS 0.
- Best Practices lost points for one console error: the missing
  `/favicon.ico` returned 404.
- Functionally the old page was also incomplete for later modules: no
  Education section, projects were one line of static text, `js/script.js`
  was empty and unreferenced, and there was no theme switcher or form.

### After (rebuilt page with ES6 modules, theme, form, dynamic projects)

Local run on the final code (identical page served from the dev server):

| Category | Score |
| --- | --- |
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

- FCP 0.8 s · LCP 0.8 s · Speed Index 0.8 s · TBT 0 ms · CLS 0.

Deployed run against the public GitHub Pages URL (same settings, 2 Jan 2027):

| Category | Score |
| --- | --- |
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

- Across two deployed runs: FCP 1.1–1.2 s · LCP 1.1–1.2 s · Speed Index
  1.4–1.6 s · TBT 0–30 ms · CLS 0 — the small increase over localhost is
  real network latency to GitHub Pages, not extra page weight, and the
  run-to-run spread is normal jitter; no binary audit failed in any
  category. (The Lighthouse report screenshots submitted with the
  coursework are from the 1.1 s / 0 ms run.)
- No horizontal scrolling at the 412 px mobile viewport (emulated
  screenshot checked); navigation wraps and the project grid collapses
  to one column.

Optimizations implemented and explained:

1. **Favicon 404 fixed** — added `favicon.svg` + `favicon.ico`, clearing
   the only Best Practices console error.
2. **Zero web fonts** — system font stack only, so first paint never waits
   on a font download/swap.
3. **Zero external images** — project thumbnails are inline SVG data URIs
   with explicit `width`/`height` and CSS `aspect-ratio: 16/9`, reserving
   each card's box before render (CLS stays 0) and removing image
   requests from the waterfall. Images also use `loading="lazy"` (they
   are below the fold) with meaningful `alt` text.
4. **One small stylesheet, deferred module scripts** — a single
   `css/style.css`; JavaScript is native ES modules (`type="module"`),
   deferred by specification, and split into small files
   (data/render/utils/theme/form) with no framework or bundle overhead,
   so Total Blocking Time stayed 0 ms.
5. **Accessibility fixes** — semantic landmarks (`header/nav/main/section/
   footer`), skip link, labelled form fields with `aria-describedby`
   errors and `aria-invalid`, `aria-live` form status, visible
   `:focus-visible` outlines, AA-contrast palettes in both themes,
   correct heading order, and `prefers-reduced-motion` handling.
6. **Stable layout** — `scroll-padding-top` for anchor jumps under the
   sticky header; fixed-ratio thumbnails; no late-injected content
   above the fold.

### Core Web Vitals: lab vs field

- These Lighthouse numbers are **lab measurements**: synthetic Moto-G-class
  device, simulated network/CPU throttling, single page load. LCP here is
  the hero heading text (no hero image), INP is approximated by Total
  Blocking Time/interaction audits under lab conditions, and CLS is
  measured during the lab load.
- **Field data** (real users, e.g. Chrome UX Report) is not available for
  this site — it has no CrUX record and no analytics consent pipeline —
  so no field LCP/INP/CLS is claimed. The design choices above (reserved
  media boxes, no web fonts, small deferred modules) are the ones that
  protect the field metrics if/when traffic arrives.

## Cross-browser testing

Same deployed/local page tested in two different browser engines:

| Browser | Engine | Version | How tested |
| --- | --- | --- | --- |
| Safari | WebKit | 27.0.1 (macOS) | Live load of the deployed URL in Safari; JS-driven checks of rendering (6 cards, CSS Grid), theme persistence and form validation, plus a screenshot of the deployed page (submitted side-by-side with Chrome for the cross-browser task) |
| Google Chrome | Blink | 159.0.8154.113 (macOS) | Headless screenshots at 1280 px, 768 px and (via Lighthouse emulation) 412 px; console checked |

Checks run in both browsers (identical results):

- All six sections present (Home, About, Skills, Projects, Education, Contact).
- Six project cards rendered by JavaScript into the CSS Grid
  (`display: grid` computed in both engines); images, titles, descriptions,
  technology tags and links present on every card.
- Theme toggle flips `data-theme`, sets `aria-pressed`, writes
  `localStorage["sumit-portfolio-theme"]`, and the saved theme is restored
  after reload.
- Contact form: empty submit shows a specific error under every field and
  focuses the first one; a bad email shows the email-format message; a
  valid submit shows the success message — all without the URL changing
  (no reload).
- No horizontal overflow at desktop width in Safari; mobile emulation
  screenshot (412 px) shows wrapped navigation and single-column cards.

Differences observed and fixes applied:

- **Headless-Chrome screenshot artefact:** `--window-size=412` screenshots
  cropped content because Chrome's headless layout width is clamped above
  412 px while the capture stays 412 px. Verified with Lighthouse's
  device emulation instead (correct 412 px rendering) — a tooling
  difference, not a page bug. As a hardening fix, the mobile nav list now
  takes the full nav width (`width: 100%`) so its links always wrap inside
  the container in either engine.
- **Scrollbar/console noise locally:** the dev server's missing-favicon
  404 appeared in Chrome's console; fixed in the page (see above), so the
  deployed site logs no 404s in either browser.
- **Font rendering:** both engines render the system-ui stack with their
  native UI font (SF on macOS in both cases here), so typography is
  consistent with no web-font FOUT/CLS risk.
- **Focus outlines:** Safari and Chrome both honour `:focus-visible`;
  a plain `outline` fallback via the same rule keeps keyboard focus
  visible in either engine.

Responsive spot-checks (Chrome): 1280 px desktop (4→2 column project grid,
side-by-side contact layout), 768 px tablet (contact stacks), 412 px
mobile emulation (single-column cards, wrapping nav, no h-overflow).
