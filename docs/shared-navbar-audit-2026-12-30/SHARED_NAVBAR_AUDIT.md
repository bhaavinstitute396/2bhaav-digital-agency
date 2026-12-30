# Shared Navbar Responsive Audit Report — Bhaav Digital Agency

**Date:** 2026-12-30  
**Scope:** Strict Read-Only Audit (zero files modified outside `docs/shared-navbar-audit-2026-12-30/`; no Git commit, push, or deployment performed)  
**Test Environment:** Live headless Chromium CDP against `http://127.0.0.1:4173/` across all 7 core pages × 11 viewport widths (`1920`, `1440`, `1366`, `1024`, `1023`, `900`, `768`, `767`, `430`, `390`, `360`).

---

## 1. Executive Summary

Across **all seven core pages** (`01` Home through `07` Contact Us), the shared header suffers from a systemic breakpoint split between `768px` (`md`) and `1023px` (`max-width: 1023px`, below Tailwind `lg`):

- At **`768px–1023px`**, **both navigation systems are visible simultaneously**:
  1. The desktop Liquid Glass navigation pill (`#liquid-navbar-mount`) becomes `display: flex` at `768px` (`md:flex` + CSS `@media (min-width: 768px)`), switching into an **unlabeled 7-icon compact mode** (`data-compact="true"`, `w=309px`, `.nimbus-label` visually hidden via `clip: rect(0 0 0 0)` at `max-width: 1023px`).
  2. The mobile hamburger toggle (`#mobile-menu-toggle`) and mobile drawer (`#mobile-menu`) remain active up to `1023px` (`lg:hidden` / `@media (min-width: 1024px) { display: none; }`).

Other shared findings verified across all 7 pages:
- Zero horizontal document overflow (`scrollWidth === clientWidth`) and zero element bounding-box overlap between Logo, `#liquid-navbar-mount`, `Get a Quote` CTA, and `#mobile-menu-toggle` across all 11 tested viewports (`headerH = 73px`, logo `58×58px`).
- Near-zero CLS (`0.0` on 5 pages; `0.000261` max at `1440px` on Home; `0.000189` max at `768px` on Portfolio) and zero console errors across all 77 page-viewport checks.
- **Accessibility & Drawer Gaps Found on All 7 Pages:**
  1. **No `Escape`-to-close handler** on `#mobile-menu` (confirmed live on all 7 pages).
  2. **Stale drawer state across resize:** opening `#mobile-menu` at `768px` and resizing to `>=1024px` hides the drawer visually via `.lg:hidden`, leaving `#mobile-menu` without `hidden` and `#mobile-menu-toggle` stuck at `aria-expanded="true"`.
  3. **No desktop `Industries` menu parity:** `#industries-mega-trigger` is absent from desktop `.nimbus-nav` (explicitly stripped in `LiquidNavbarMount.js:L207`), while mobile/tablet `#mobile-menu` lazy-loads the 10-item `Industries` accordion via `IndustriesMegaMenu.js` on first toggle click.
  4. **Mobile drawer CTA & Blog parity differences:** `#mobile-menu` on `01`–`05` and `07` has `18` links (omitting `Blog & Guides`, whereas `06` has `19` links including `../blog/`); `01`–`04` CTA targets `../07._contact_us_bhaav_digital_agency/code.html#enquiry-form`, while `05` (`#podcast-booking`), `06` (`#gst-consultation`), and `07` (`#enquiry-form`) use page-local booking/consultation anchors.

---

## 2. Root Cause of the Dual-Navbar Issue

Three independent layers enforce **`768px`** as the desktop Liquid Glass turn-on point while **`1024px`** is used as the mobile menu turn-off point:

| Layer | Selector / Variable | Active Rule | Breakpoint | Source |
| :--- | :--- | :--- | :--- | :--- |
| HTML (`#liquid-navbar-mount`) | `class="hidden md:flex ..."` | Shows `#liquid-navbar-mount` as `display: flex` | **`>= 768px`** | All 7 HTML files |
| Shared CSS (`liquid-glass-navbar.css`) | `#liquid-navbar-mount` | `display: none;` overridden by `@media (min-width: 768px) { display: flex; }` | **`>= 768px`** | `liquid-glass-navbar.css:L81-L92` |
| Compiled Tailwind (`bhaav-tailwind.css`) | `.md\:flex` / `.lg\:hidden` | `.md:flex` at `min-width: 768px`; `.lg:hidden` at `min-width: 1024px` | **`768px` vs `1024px`** | `bhaav-tailwind.css` `@60185`, `@61164` |
| Shared CSS (`liquid-glass-navbar.css`) | `.nimbus-nav` compact labels | `@media (max-width: 1023px)` hides `.nimbus-label` visually (`clip: rect(0 0 0 0)`) | **`<= 1023px`** | `liquid-glass-navbar.css:L472-L481` |
| Shared CSS (`liquid-glass-navbar.css`) | `#mobile-menu-toggle` | `display: inline-flex;` hidden only at `@media (min-width: 1024px)` | **`<= 1023px`** | `liquid-glass-navbar.css:L164-L182` |
| HTML (`#mobile-menu-toggle` & `#mobile-menu`) | `class="lg:hidden ..."` | Mobile toggle button and drawer stay active `< 1024px` | **`<= 1023px`** | All 7 HTML files |
| Shared JS (`LiquidNavbarMount.js`) | `desktopMq` vs `mqCompact` | `desktopMq = matchMedia("(min-width: 768px)")` vs `mqCompact = matchMedia("(max-width: 1023px)")` | **`768px` vs `1023px`** | `LiquidNavbarMount.js:L187`, `L221` |
| Shared CTA CSS (`liquid-glass-navbar.css`, `bhaav-motion.css`) | `header.sticky a.bhaav-header-cta` | Hidden below `640px`, `display: inline-flex` at `@media (min-width: 640px)` | **`>= 640px`** | `liquid-glass-navbar.css:L133-L162`, `bhaav-motion.css:L372-L381` |

Because `min-width: 768px` (`#liquid-navbar-mount`) and `max-width: 1023px` (`#mobile-menu-toggle` + `mqCompact`) overlap cleanly for **`768px <= viewport <= 1023px`**, every page renders Logo + 7-icon Liquid Glass Pill + `Get a Quote` CTA + Hamburger Button simultaneously in the `73px`-tall sticky header.

---

## 3. Exact Affected Files & Line Numbers

### Shared Assets
- **`01._home_bhaav_digital_agency/components/liquid-glass-navbar.css`**
  - `L60-L65`: `@media (min-width: 1024px)` increases `header.sticky > div:first-child` horizontal padding from `16px` to `32px`.
  - `L81-L92`: `#liquid-navbar-mount` sets `display: none` overridden at **`@media (min-width: 768px)`** (`display: flex`).
  - `L133-L162`: `header.sticky a.bhaav-header-cta` hidden `< 640px`, shown at **`@media (min-width: 640px)`**.
  - `L164-L182`: `#mobile-menu-toggle` shown `< 1024px`, hidden at **`@media (min-width: 1024px)`**.
  - `L454-L481`: `@media (min-width: 1024px) and (max-width: 1279px)` shrinks `.nimbus-item` padding/font-size (`9px` / `12px`); **`@media (max-width: 1023px)`** hides `.nimbus-label` (`clip: rect(0 0 0 0)`), forcing icon-only mode.
- **`01._home_bhaav_digital_agency/components/LiquidNavbarMount.js`**
  - `L187`: `const desktopMq = window.matchMedia("(min-width: 768px)");` initializes WebGL/Nimbus enhancements starting at `768px`.
  - `L221`: `const mqCompact = window.matchMedia("(max-width: 1023px)");` enables `data-compact="true"` (`title` tooltips, hidden text labels) for `768px–1023px`.
  - `L160-L183`: `wireMobileMenu()` / `closeMobileMenu()` close the drawer on drawer link click and `pageshow`/`popstate`, but contain no `Escape` keydown listener or resize cleanup at `>=1024px`.
- **`01._home_bhaav_digital_agency/components/IndustriesMegaMenu.js`**
  - `L1-L104`: Binds exclusively to `#mobile-menu nav[aria-label="Mobile Navigation"]` on first `#mobile-menu-toggle` click (`once: true`); does not add `Industries` to desktop `.nimbus-nav`.
- **`01._home_bhaav_digital_agency/components/bhaav-motion.css`**
  - `L363-L388`: Controls `.bm-ihb--compact` header CTA (`display: none` at `max-width: 639px`, `display: inline-flex` at `min-width: 640px`).
- **`01._home_bhaav_digital_agency/components/bhaav-tailwind.css`**
  - `@57969`: `.sm:inline-flex` (`640px`)
  - `@60185`: `.md:flex` (`768px`) — note `.md:hidden` is **not compiled** in `bhaav-tailwind.css`, whereas **`.lg:flex` (`@61141`) and `.lg:hidden` (`@61164`) ARE both already compiled**!

### HTML Pages (Identical Header Structure & Bug on All 7)

| Page | `<header>` / Logo | `#liquid-navbar-mount` (`hidden md:flex`) | Header CTA (`Get a Quote`) | `#mobile-menu-toggle` (`lg:hidden`) | `#mobile-menu` (`lg:hidden`) | Mobile Toggle Script (No `Escape`) | Link Imports (`CSS` / `JS`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `01._home_bhaav_digital_agency/code.html` | `L404-L410` | `L412` (`idx=0`) | `L465-L484` (`../07...#enquiry-form`) | `L486-L497` | `L501-L523` (18 links) | `L2334-L2351` | `L38`, `L56`, `L2661`, `L2665` |
| `02._about_us_bhaav_digital_agency/code.html` | `L53-L57` | `L59` (`idx=1`) | `L75-L84` (`../07...#enquiry-form`) | `L86-L91` | `L93-L104` (18 links) | `L595-L612` | `L30`, `L37`, `L613`, `L617` |
| `03._services_bhaav_digital_agency/code.html` | `L51-L54` | `L56` (`idx=2`) | `L71-L79` (`../07...#enquiry-form`) | `L81-L84` | `L86-L97` (18 links) | `L1531-L1549` | `L30`, `L37`, `L1550`, `L1554` |
| `04._portfolio_bhaav_digital_agency/code.html` | `L140-L144` | `L146` (`idx=3`) | `L162-L171` (`../07...#enquiry-form`) | `L173-L177` | `L179-L190` (18 links) | `L949-L966` | `L30`, `L37`, `L1485`, `L1489` |
| `05._bhaav_podcast_studio/code.html` | `L53-L57` | `L59` (`idx=4`) | `L75-L84` (`#podcast-booking`) | `L86-L90` | `L92-L103` (18 links) | `L872-L889` | `L30`, `L37`, `L890`, `L894` |
| `06._gst_business_services/code.html` | `L61-L65` | `L67` (`idx=5`) | `L83-L92` (`#gst-consultation`) | `L94-L98` | `L100-L112` (19 links, includes `../blog/`) | `L582-L599` | `L30`, `L37`, `L600`, `L604` |
| `07._contact_us_bhaav_digital_agency/code.html` | `L48-L52` | `L54` (`idx=6`) | `L70-L79` (`#enquiry-form`) | `L81-L85` | `L87-L98` (18 links) | `L509-L525` | `L30`, `L34`, `L542`, `L545` |

---

## 4. Breakpoint-by-Breakpoint Live Behavior (All 7 Pages Identical)

Every one of the 7 pages behaved identically across all 11 viewport widths (`hdrH = 73px`, logo `58×58px`, `overflow = false`, `overlap = false`, `consoleErrors = 0`):

| Viewport Width | `#liquid-navbar-mount` | Nimbus Mode / Labels | `Get a Quote` CTA | `#mobile-menu-toggle` | Dual-Navbar Conflict? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`1920px`** | Visible (`flex`, `w=759px`) | `compact=false`, Full labels + WebGL `on` | Visible | Hidden (`none`) | No |
| **`1440px`** | Visible (`flex`, `w=759px`) | `compact=false`, Full labels + WebGL `on` | Visible | Hidden (`none`) | No |
| **`1366px`** | Visible (`flex`, `w=759px`) | `compact=false`, Full labels + WebGL `on` | Visible | Hidden (`none`) | No |
| **`1024px`** | Visible (`flex`, `w=665px`) | `compact=false`, Full condensed labels (`12px`, `9px` pad) | Visible | Hidden (`none`) | No |
| **`1023px`** | **Visible** (`flex`, `w=309px`) | **`compact=true`, Icon-only (labels hidden)** | Visible | **Visible (`44×44px`)** | **YES — DUAL NAV** |
| **`900px`** | **Visible** (`flex`, `w=309px`) | **`compact=true`, Icon-only (labels hidden)** | Visible | **Visible (`44×44px`)** | **YES — DUAL NAV** |
| **`768px`** | **Visible** (`flex`, `w=309px`) | **`compact=true`, Icon-only (labels hidden)** | Visible | **Visible (`44×44px`)** | **YES — DUAL NAV** |
| **`767px`** | Hidden (`none`) | Desktop mount inactive | Visible | Visible (`44×44px`) | No |
| **`430px`** | Hidden (`none`) | Desktop mount inactive | Hidden (`<640px`, moved inside drawer) | Visible (`44×44px`) | No |
| **`390px`** | Hidden (`none`) | Desktop mount inactive | Hidden (`<640px`, moved inside drawer) | Visible (`44×44px`) | No |
| **`360px`** | Hidden (`none`) | Desktop mount inactive | Hidden (`<640px`, moved inside drawer) | Visible (`44×44px`) | No |

---

## 5. Page-by-Page Verification Summary

All 7 pages loaded with `0` console errors, `0` header/logo failures (`58×58px`, `complete=true`), `44×44px` hamburger touch targets, working pre-paint active-pill positioning + WebGL handoff (`data-gl="on"`), and zero horizontal overflow across all 11 viewports and open mobile drawers (`scrollW=390/390`, `drawerHeight=764px` at `390px`):

| Page | Active Pill (`idx`) | `CLS` (`1440px` / `768px`) | Dual Nav at `768–1023px` | Drawer + `Industries` Accordion (10 items) | Escape Closes Drawer? | Drawer Stale on `768->1024` Resize? | Network Note (`1440/768` hard reload) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `01._home_bhaav_digital_agency` | `0` (`Home`) | `0.000261` / `0.0` | **Yes (`768, 900, 1023`)** | Works (`18` total links expanded) | **No** (`closedAfterEscape: false`) | **Yes** (`aria-expanded="true"`, no `hidden`) | `0` errors |
| `02._about_us_bhaav_digital_agency` | `1` (`About Us`) | `0.00003` / `0.0` | **Yes (`768, 900, 1023`)** | Works (`18` total links expanded) | **No** (`closedAfterEscape: false`) | **Yes** (`aria-expanded="true"`, no `hidden`) | `1` aborted image during reload (`net::ERR_ABORTED`, non-header) |
| `03._services_bhaav_digital_agency` | `2` (`Services`) | `0.0` / `0.0` | **Yes (`768, 900, 1023`)** | Works (`18` total links expanded) | **No** (`closedAfterEscape: false`) | **Yes** (`aria-expanded="true"`, no `hidden`) | `1` aborted image during reload (`net::ERR_ABORTED`, non-header) |
| `04._portfolio_bhaav_digital_agency` | `3` (`Portfolio`) | `0.0` / `0.000189` | **Yes (`768, 900, 1023`)** | Works (`18` total links expanded) | **No** (`closedAfterEscape: false`) | **Yes** (`aria-expanded="true"`, no `hidden`) | `0` errors |
| `05._bhaav_podcast_studio` | `4` (`Podcast Studio`) | `0.0` / `0.0` | **Yes (`768, 900, 1023`)** | Works (`18` total links expanded) | **No** (`closedAfterEscape: false`) | **Yes** (`aria-expanded="true"`, no `hidden`) | `1` aborted image during reload (`net::ERR_ABORTED`, non-header) |
| `06._gst_business_services` | `5` (`GST Services`) | `0.0` / `0.0` | **Yes (`768, 900, 1023`)** | Works (`19` total links incl. `Blog & Guides`) | **No** (`closedAfterEscape: false`) | **Yes** (`aria-expanded="true"`, no `hidden`) | `1` aborted image during reload (`net::ERR_ABORTED`, non-header) |
| `07._contact_us_bhaav_digital_agency` | `6` (`Contact Us`) | `0.0` / `0.0` | **Yes (`768, 900, 1023`)** | Works (`18` total links expanded) | **No** (`closedAfterEscape: false`) | **Yes** (`aria-expanded="true"`, no `hidden`) | `0` errors |

*(Technical note on `.nimbus-nav`: `nav.scrollWidth` reads `773px` vs `navClientW=759px` at desktop because `<canvas class="nimbus-water">` is intentionally sized `width = navWidth + 28` at `left: -14px` with `overflow: visible` for fluid edge refraction glow; `documentElement.scrollWidth` stays cleanly equal to `clientWidth` at every viewport.)*

---

## 6. Recommended Single Consistent Breakpoint Strategy

### Recommendation: Option A — Full Desktop Pill at `>= 1024px` (`lg`), Mobile Drawer at `<= 1023px` (`< lg`)

Use **`1024px` (`lg`)** as the single mutual-exclusion switch between the desktop Liquid Glass navbar and the mobile hamburger/drawer:

- **Desktop (`>= 1024px` / `lg`):**
  - `#liquid-navbar-mount` is **`display: flex`** (`class="hidden lg:flex ..."` + `@media (min-width: 1024px)` in `liquid-glass-navbar.css` + `matchMedia("(min-width: 1024px)")` in `LiquidNavbarMount.js`).
  - `#mobile-menu-toggle` and `#mobile-menu` are **`display: none`** (`lg:hidden`).
  - Header container uses crisp `32px` side padding (`lg:px-gutter-xl`), and condensed `1024–1279px` spacing (`liquid-glass-navbar.css:L454-L457`) already keeps full-word labels cleanly visible (`w=665px`) without crowding the logo or `Get a Quote` button.
- **Tablet & Mobile (`<= 1023px` / `< lg`):**
  - `#liquid-navbar-mount` stays **`display: none`** (`hidden lg:flex`), eliminating the confusing, unlabeled 7-icon pill (`w=309px`) and stopping `LiquidNavbarMount.js` from compiling WebGL shaders on tablets.
  - `#mobile-menu-toggle` + `#mobile-menu` provide labeled links + `Industries` accordion (`10` items).
  - `Get a Quote` CTA stays cleanly visible at `640px–1023px` (next to the hamburger button) and moves inside `#mobile-menu` below `640px`.

**Why Option A is superior to Option B (`768px` desktop icon-only pill + `md:hidden` mobile toggle):**
1. Option B leaves `768px–1023px` visitors with 7 raw icons and **zero visible labels** (`data-compact="true"`) AND hides access to the `10`-item `Industries` accordion inside `#mobile-menu` (since `#mobile-menu-toggle` would be hidden at `>=768px`).
2. `01._home_bhaav_digital_agency/components/bhaav-tailwind.css` **already compiles `.lg:flex` (`@61141`) and `.lg:hidden` (`@61164`)**, whereas `.md:hidden` is **not** compiled into `bhaav-tailwind.css`. Option A therefore requires **zero Tailwind CSS recompilation** and matches the existing `1024px` breakpoints in `#mobile-menu-toggle`, `#mobile-menu`, `lg:px-gutter-xl`, and `.nimbus-nav` compact rules.

---

## 7. Potential Impact & Exact Files Needed for Future Fix

### Files Requiring Modification (Future Implementation Phase)
1. **Shared CSS & JS (2 files):**
   - `01._home_bhaav_digital_agency/components/liquid-glass-navbar.css`: update `L88` `@media (min-width: 768px)` -> `@media (min-width: 1024px)` for `#liquid-navbar-mount`, and remove or simplify the then-unused `@media (max-width: 1023px)` `.nimbus-nav` compact rule (`L472-L481`).
   - `01._home_bhaav_digital_agency/components/LiquidNavbarMount.js`: update `L187` `desktopMq = window.matchMedia("(min-width: 1024px)")`, add central `Escape`-to-close (returning focus to `#mobile-menu-toggle`), and call `closeMobileMenu()` when entering `>=1024px` via `desktopMq` change listener so `aria-expanded` and `hidden` never go stale on resize.
2. **HTML Header Class Update Across All 7 Pages (7 files — 1 class change each):**
   - Change `class="hidden md:flex items-center justify-center min-w-0"` -> `class="hidden lg:flex items-center justify-center min-w-0"` on `#liquid-navbar-mount` in:
     - `01._home_bhaav_digital_agency/code.html` (`L412`)
     - `02._about_us_bhaav_digital_agency/code.html` (`L59`)
     - `03._services_bhaav_digital_agency/code.html` (`L56`)
     - `04._portfolio_bhaav_digital_agency/code.html` (`L146`)
     - `05._bhaav_podcast_studio/code.html` (`L59`)
     - `06._gst_business_services/code.html` (`L67`)
     - `07._contact_us_bhaav_digital_agency/code.html` (`L54`)
   - *(Optional parity cleanup during the same pass: mirror `Blog & Guides` (`../blog/`) inside `#mobile-menu` on pages `01`–`05` and `07` to match `06` and the global footer.)*

### Impact Assessment
- **Zero visual/animation impact** on desktop (`>=1024px`) or phones (`<=767px`): `1024px–1920px` and `360px–767px` look identical to today.
- **Immediate UX & performance improvement on tablets (`768px–1023px`):** removes the redundant icon-only pill, keeps `[Logo]` left and `[Get a Quote] [Hamburger]` right cleanly, avoids compiling WebGL shaders until `>=1024px`, and makes `Industries` accessible on iPad portrait (`768px`).
- **Pre-paint & View-Transition safety:** `curEl.offsetWidth` is `0` when `#liquid-navbar-mount` is `display: none`, so the inline pre-paint script (`curEl.offsetWidth` guard) already exits cleanly `<1024px` without runtime errors.

---

## 8. Before Screenshots at Affected Breakpoints

### Dual-Navbar Bug (`768px–1023px`) — Icon Pill + CTA + Hamburger Simultaneously Visible
- Home `1023px`: [nav-01_home-1023.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/shared-navbar-audit-2026-12-30/screenshots/nav-01_home-1023.png)
- Home `900px`: [nav-01_home-900.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/shared-navbar-audit-2026-12-30/screenshots/nav-01_home-900.png)
- Home `768px`: [nav-01_home-768.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/shared-navbar-audit-2026-12-30/screenshots/nav-01_home-768.png)
- Home `768px` with drawer + `Industries` accordion open: [nav-01_home-768-drawer-open.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/shared-navbar-audit-2026-12-30/screenshots/nav-01_home-768-drawer-open.png)
- Services `768px` / `1023px`: [nav-03_services-768.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/shared-navbar-audit-2026-12-30/screenshots/nav-03_services-768.png) | [nav-03_services-1023.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/shared-navbar-audit-2026-12-30/screenshots/nav-03_services-1023.png)
- GST Services `768px` / `1023px`: [nav-06_gst-768.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/shared-navbar-audit-2026-12-30/screenshots/nav-06_gst-768.png) | [nav-06_gst-1023.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/shared-navbar-audit-2026-12-30/screenshots/nav-06_gst-1023.png)
- Contact Us `768px` / `1023px`: [nav-07_contact-768.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/shared-navbar-audit-2026-12-30/screenshots/nav-07_contact-768.png) | [nav-07_contact-1023.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/shared-navbar-audit-2026-12-30/screenshots/nav-07_contact-1023.png)

### Adjacent Working Breakpoints (`>=1024px` Desktop & `<=767px` Mobile)
- Home `1920px` (full desktop): [nav-01_home-1920.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/shared-navbar-audit-2026-12-30/screenshots/nav-01_home-1920.png)
- Home `1024px` (lowest desktop width, condensed labeled pill): [nav-01_home-1024.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/shared-navbar-audit-2026-12-30/screenshots/nav-01_home-1024.png)
- Home `767px` (mobile toggle + tablet CTA): [nav-01_home-767.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/shared-navbar-audit-2026-12-30/screenshots/nav-01_home-767.png)
- Home `390px` (mobile toggle only, CTA in drawer): [nav-01_home-390.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/shared-navbar-audit-2026-12-30/screenshots/nav-01_home-390.png)
