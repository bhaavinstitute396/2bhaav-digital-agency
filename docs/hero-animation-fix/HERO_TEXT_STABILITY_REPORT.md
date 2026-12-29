# Homepage Hero Text Stability Report — Root Cause & Verification

**Date:** 2026-12-29  
**Scope:** Homepage hero (`01._home_bhaav_digital_agency/code.html`) — headline lines (`We Build Brands.` / `We Create Experiences.` / `We Drive Growth.`), supporting copy (`Everything You Need to Build, Market & Grow.`), and primary CTA buttons (`Explore Our Services`, `Book a Free Consultation`).  
**Backup Location:** `C:\Users\user\Desktop\bhaav agency website\_backup_hero_fix_20261229\`

---

## 1. Root Cause Identified

Live Chrome/Chromium CDP frame-by-frame profiling (`scratch/diagnose_hero_jerk.py`) captured the exact three-stage sequence causing the hero text to visibly jerk approximately three times on both hard refreshes and normal refreshes:

1. **Jerk 1 — Late Post-Paint Class Injection (`t = 182 ms` normal / `696 ms` hard):**
   - `01._home_bhaav_digital_agency/code.html` painted initial Frame 1 at `y = 0` (`h1Top: 357.5`, `supTop: 573.5`, `ctaTop: 625.5`) while `./components/bhaav-motion.css` loaded asynchronously via `<link rel="preload" as="style" onload="...">`.
   - When `DOMContentLoaded` executed `./components/bhaav-motion.js`, `enhanceSemanticTargets()` injected `.bm-hero-rise`, `.bm-hero-rise-delay-1`, and `.bm-hero-rise-delay-2` (`@keyframes bmHeroEnter` starting at `translate3d(0, 10px, 0)`) directly onto `#hero-main-headline`, `#hero-support-copy`, and `#hero-cta-group`, causing the already-painted text to snap **+10px downward** (`h1Top: 357.5 → 367.5`, `supTop: 573.5 → 583.5`, `ctaTop: 625.5 → 635.5`).

2. **Jerk 2 — CSS Keyframes vs. GSAP ScrollTrigger `pin` & Overlapping Targets (`t = 224–247 ms` normal / `694–729 ms` hard):**
   - `#cinematic-hero-script` initialized GSAP `ScrollTrigger` with `pin: pinEl` on `#cinematic-hero-pin` and scroll-scrubbed tweens on `#hero-support-copy` and `#hero-cta-group`.
   - Because `tl.to([supportCopy, ctaGroup], { y: -24, opacity: 0 }, 0)` sampled `getComputedStyle(el).transform` while `.bm-hero-rise-delay-1/2` was active at `translate(0px, 10px)`, GSAP locked inline `style="transform: translate(0px, 10px)"` onto `#hero-support-copy` and `#hero-cta-group` at scroll `0`, colliding with the CSS keyframe.
   - Simultaneously, wrapping `#cinematic-hero-pin` inside `<div class="pin-spacer">` detached/re-attached the pinned container in the DOM, resetting Chromium CSS keyframe state.

3. **Jerk 3 — `window.load` `ScrollTrigger.refresh()` Restarted `bmHeroEnter` (`t = 596–631 ms` normal / `803–1215 ms` hard):**
   - When `window.load` fired, GSAP `ScrollTrigger.refresh()` re-measured `.pin-spacer` height (`pin-spacer-hero-cinematic-desktop`) and re-applied `progress(0)`.
   - Re-mutating `.pin-spacer` caused `#hero-main-headline` (`h1Top`) to snap **back down mid-rise from `358.7px` to `367.5px` (`h1Tx: 1.165px → 10px`)** and replay `bmHeroEnter` from `0%` a third time (`631 ms → 1303 ms`).

Secondary checks confirmed fonts (`Instrument Sans` & `Wix Madefor Display`, already preloaded in `<head>`) did not shift `h1` height (`h1H: 192px` constant) and `#hero-visual-frame` did not cause hero text layout shift (`CLS = 0` on hero text nodes).

---

## 2. Exact Files Modified

1. `01._home_bhaav_digital_agency/code.html`
2. `01._home_bhaav_digital_agency/components/home-usability.css`
3. `01._home_bhaav_digital_agency/components/bhaav-motion.js`

No other website pages (`02`–`07`), navigation bar rules, hero copy, CTA destinations, or unrelated sections were changed.

---

## 3. Changes Made

1. **Excluded `#cinematic-hero-section` from shared CSS keyframe injection (`bhaav-motion.js` & `home-usability.css`):**
   - Updated `enhanceSemanticTargets()` in `bhaav-motion.js` so `.bm-hero-rise*` classes are only applied when `firstHero.id !== "cinematic-hero-section"`, keeping pages `02`–`07` untouched.
   - Added a Home-scoped defensive rule in `home-usability.css` disabling `bmHeroEnter` inside `body.bhaav-home #cinematic-hero-section`.
2. **Pre-paint critical offset without downward jump (`01._home_bhaav_digital_agency/code.html` `<head>`):**
   - Added a synchronous pre-paint `<script>` / `<style>` block adding `html.bhaav-hero-pre` (when `prefers-reduced-motion` is not active, with a `1800ms` failsafe cleanup) setting initial `transform: translate3d(0, 10px, 0)` on inner elements: `#hero-eyebrow`, `#hero-main-headline > span`, `#hero-support-copy > .hero-copy-line`, and `#hero-cta-group > a`. Opacity remains `1` to protect LCP.
3. **Single coordinated, isolated GSAP entrance (`#cinematic-hero-script`):**
   - Wrapped `#hero-support-copy` text inside `<span class="hero-copy-line block">` so ScrollTrigger (`#hero-text-col`, `#hero-support-copy`, `#hero-cta-group`) never animates the same DOM nodes as the entrance sequence (`#hero-eyebrow`, `#hero-main-headline > span`, `#hero-support-copy > .hero-copy-line`, `#hero-cta-group > a`).
   - Added double-init guards (`window.__bhaavHeroMotionInit`, `window.__bhaavHeroEntered`), scroll-position check (`scrollY <= 40` so scrolled refreshes skip entrance replay), seamless `gsap.set(..., { y: 10 })` handoff when removing `bhaav-hero-pre`, and a single `gsap.to(..., { y: 0, duration: 0.56, stagger: 0.06, ease: 'power3.out', clearProps: 'transform' })`.
   - Bumped version query strings on `home-usability.css` (`?v=20261229-2`) and `bhaav-motion.js` (`?v=20261229-9`) in `01._home_bhaav_digital_agency/code.html`.

---

## 4. Before / After Verification Results

### Before (Baseline `diagnose_hero_jerk.py` at `1440×900`)
- Initial paint `h1Top: 357.5` → snapped down to `367.5` at `DOMContentLoaded` (`t=182ms` / `696ms`) → rose toward `358.7` → snapped **back down to `367.5`** at `window.load` (`t=631ms`) → finally settled at `357.5` (`1303ms` normal / `1627ms` hard).

### After (`verify_hero_stability.py` in headless Chrome CDP on `http://localhost:4173/01._home_bhaav_digital_agency/code.html`)
- **5 Consecutive Hard Refreshes (`1440×900`, `cacheDisabled: true`):**
  - `HARD_1`..`HARD_5`: `reversals: []` (0 downward snaps/restarts on `l1`, `l2`, `l3`, `sup`, `cta`), `h1H_range: (192, 192)`, `l1_range: (367.5, 357.5)`, `sup_range: (583.5, 573.5)`, `cta_range: (639.5, 629.5)`, `settled_pre: False`, `errs: 0`, `bad_reqs: []`.
- **5 Consecutive Normal Refreshes (`1440×900`, cached):**
  - `NORMAL_1`..`NORMAL_5`: `reversals: []`, `h1H_range: (192, 192)`, `l1_range: (367.5, 357.5)`, `sup_range: (583.5, 573.5)`, `cta_range: (639.5, 629.5)`, `settled_pre: False`, `errs: 0`, `bad_reqs: []`.
- **Multi-Viewport Verification (uncached initial load):**
  - Desktop `1440×900`: `reversals: []`, `h1H: 192`, `scrollWidth: 1425 <= 1440`, `fontsLoaded: loaded`, `errs: 0`, `cls: []`.
  - Desktop `1366×768`: `reversals: []`, `h1H: 192`, `scrollWidth: 1351 <= 1366`, `fontsLoaded: loaded`, `errs: 0`.
  - Mobile `390×844`: `reversals: []`, `h1H: 172`, `scrollWidth: 390 == 390`, `fontsLoaded: loaded`, `errs: 0`, `cls: []`.
  - Mobile `360×800`: `reversals: []`, settled check verified `pre: False`, `l1Tx: 'none'`, `supTx: 'none'`, `ctaTx: 'none'`, `h1Top: 197`, `scrollWidth: 360 == 360`.

*(Minor negligible browser CLS `0.000031`–`0.00034` observed in two runs originated from below-fold/nav `srcs: ['A']`/`[None]` outside hero text.)*

---

## 5. Remaining Limitations

- Automated verification ran in headless Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`) via CDP against the local preview server (`http://localhost:4173/01._home_bhaav_digital_agency/code.html`), as interactive Chrome Remote Debugging confirmation dialogs are not auto-approved. Visually confirm in your interactive Chrome tab at `http://localhost:4173/01._home_bhaav_digital_agency/code.html` when ready.
