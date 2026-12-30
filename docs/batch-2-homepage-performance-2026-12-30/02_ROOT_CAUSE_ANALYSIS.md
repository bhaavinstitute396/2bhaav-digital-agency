# 02 — Root Cause Analysis (`2026-12-30`)

Fresh Chrome traces and Lighthouse diagnostics (`mob-390x844-r1/r3`, `desk-1440x900-r1`, `desk-1920x1080-r3`) confirmed five distinct root causes behind homepage mobile instability (`Perf=72–96`) and occasional desktop TBT spikes (`69–89`).

---

## Root Cause 1: Eager `bhaav-hero.mp4` (`11.72 MiB`) Network & Decoder Contention
- **Evidence:** In baseline HTML (`<video id="hero-visual-img" autoplay muted loop playsinline preload="metadata" ...>` with `<source src="videos/optimized/bhaav-hero.mp4">`), Chromium ignores `preload="metadata"` whenever static `autoplay` is set on an in-viewport `<video>`.
- **Impact:** Every baseline run immediately issued a `206 Partial Content` range stream pulling **`2,689 KB – 5,124 KB`** of `bhaav-hero.mp4` during initial page load. On simulated mobile 4G, this competed directly with fonts and the preloaded `30.6 KB` `bhaav-hero-poster.webp` (`resourceLoadDuration: 616 ms`) and woke media decoder threads inside the critical TBT window (`Other: 1,427–1,601 ms`).

## Root Cause 2: Full-Document Style & Layout Recalculation (`2,429 ms` on Mobile)
- **Evidence:** Only 3 homepage blocks (`#digital-marketing-react-root`, `#google-reviews-carousel`, `#home-faq`) used `content-visibility: auto`. Sections 4–7 (`Why Choose Bhaav`, `Featured Portfolio`, `Our Working Process`, `Podcast & GST Highlights`), Section 8 (`#testimonials`), Section 9 (`Final CTA`), and `<footer>` were all fully laid out on initial load — and three `<link rel="preload" as="style">` stylesheets (`stretchy-footer.css`, `fuzzy-gaze-footer.css`, `google-reviews.css`) injected right after `FCP` (`~298 ms`) while JS scripts measured layout.
- **Impact:** Mobile `Style & Layout` reached **`2,429 ms`**, driving `code.html` bootup to `2,976 ms` (`932 ms` + `586 ms` long tasks).

## Root Cause 3: Forced Synchronous Reflows & Eager Below-the-Fold JS Execution
- **Evidence:** On `DOMContentLoaded`, four separate UI scripts ran synchronously across the entire page:
  1. [bhaav-motion.js](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/01._home_bhaav_digital_agency/components/bhaav-motion.js) (`212–233 ms`): mutated DOM inside `enhanceAllSiteButtons()` (rebuilding `<button>`/`<a>` children) and immediately called `el.offsetParent` + `el.getBoundingClientRect()` inside `setupScrollReveals()`, forcing synchronous layout thrashing (`105–115 ms` long task).
  2. [GoogleReviewsCarousel.js](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/01._home_bhaav_digital_agency/components/GoogleReviewsCarousel.js) (`151–226 ms`): replaced static fallback markup at Section 8 (`~16,000 px` down) and read container dimensions via `computeLayout()` during startup (`72–111 ms` long task), even though [code.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/01._home_bhaav_digital_agency/code.html) already had static anti-CLS fallback slides and preloaded the module eagerly via `<link rel="modulepreload">`.
  3. `#cinematic-hero-script`: registered `ScrollTrigger` and triggered `ScrollTrigger.refresh()` across the whole document on `DOMContentLoaded` (`gsap.min.js` `1,038–1,182 ms` total cost, `ScrollTrigger.min.js` `167 ms`).
  4. [stretchy-footer.js](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/shared/stretchy-footer.js) (`84 ms`): appended `<div class="bsf-layer"><canvas>` and ran `getComputedStyle` checks on load even when the user was at `scrollY = 0`.

## Root Cause 4: Eager Cold-Start WebGL Shader Compilation on Desktop (`1,140 ms` Spike)
- **Evidence:** In `desk-1920x1080-r3`, `LiquidNavbarMount.js` hit a single **`1,140 ms` long task** at `412.8 ms` (`Score=69`, `TBT=1,090 ms`). `handoffToWebGL()` was calling `ensureGL()` (`gl.compileShader(fs)` + `gl.linkProgram()`) inside a `requestIdleCallback({ timeout: 1500 })` that fired inside Lighthouse's cold startup TBT measurement window.

## Root Cause 5: Un-lazy Hidden Hero Depth Images & Eager Speculation Prefetch
- **Evidence:** Inside `#hero-depth-right` (`class="... opacity-0 hidden md:flex ..."`), `image_5.webp` (`69.9 KB`) and `image_6.webp` (`60.4 KB`) had no `loading="lazy"` attribute, causing mobile (`<768px`, where `#hero-depth-right` is `display: none`) to transfer **`130.3 KB`** of hidden images during initial load. Additionally, `<script type="speculationrules">` used `"eagerness": "eager"` for navbar links.
