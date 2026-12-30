# 03 — Implemented Optimizations (`2026-12-30`)

Every optimization targeted a verified bottleneck without changing branding, copy, hero layout, visual polish, or desktop scroll choreography.

---

## Modified Files Summary (`5` Files)

| File | Scope | Summary of Changes | Safe for Other Pages? |
| :--- | :--- | :--- | :--- |
| [01._home_bhaav_digital_agency/code.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/01._home_bhaav_digital_agency/code.html) | Homepage only | Progressive hero video hydration (`preload="none"`, `data-src`, IO + intent/idle play); `loading="lazy" fetchpriority="low"` on `#hero-depth-right` `image_5.webp`/`image_6.webp`; removed eager `GoogleReviewsCarousel.js` `modulepreload`; switched `speculationrules` prefetch `eagerness` to `moderate`; added `.bhaav-cv-section` (`content-visibility: auto; contain-intrinsic-size: auto 600px`) on non-pinned below-the-fold sections (4–9 + footer); isolated `#hero-orb-1/2` & `#hero-grid-bg` with `contain: layout style paint`; deferred `ScrollTrigger` setup inside `#cinematic-hero-script` until user scroll or post-`load` idle while preserving crisp hero entrance. | Homepage-only (`01`). |
| [01._home_bhaav_digital_agency/components/bhaav-motion.js](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/01._home_bhaav_digital_agency/components/bhaav-motion.js) | Shared UI motion runtime | Replaced synchronous `el.offsetParent` layout check with `el.closest("[hidden], .hidden")`; separated Phase 1 layout reads (`getBoundingClientRect`) from Phase 2 DOM attribute/style writes in `setupScrollReveals()`; scheduled `start()` via `requestIdleCallback({ timeout: 250 })` / `requestAnimationFrame` after first paint. | Yes — spot-checked across `02`–`07` with `0` console errors; above-the-fold CTAs retain static `.bm-ihb` HTML. |
| [01._home_bhaav_digital_agency/components/GoogleReviewsCarousel.js](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/01._home_bhaav_digital_agency/components/GoogleReviewsCarousel.js) | Reviews carousel (Home & About) | Replaced synchronous `DOMContentLoaded` DOM replacement/layout read with `IntersectionObserver` (`rootMargin: "650px 0px"`), `pointerdown`/`focusin` triggers, and a `3.2s` post-`load` fallback while preserving static anti-CLS fallback slides in HTML. | Yes — checked on `01` (all 12 slides mount smoothly on scroll) and `02` (`0` errors). |
| [shared/stretchy-footer.js](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/shared/stretchy-footer.js) | Shared footer overscroll effect | Deferred `createStretchyFooter()` initialization until first scroll/wheel/touchstart or `requestIdleCallback` post-`load` (`0 ms` main-thread work at initial paint). | Yes — `0` errors across `02`–`07`. |
| [01._home_bhaav_digital_agency/components/LiquidNavbarMount.js](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/01._home_bhaav_digital_agency/components/LiquidNavbarMount.js) | Shared navbar runtime (`21` pages) | Kept lightweight CSS liquid pill `.nimbus-drop` active after initial paint (`handoffToWebGL(false)`) and deferred synchronous WebGL shader compilation (`activateWebGLOnDemand()`) to first navbar pointer interaction (`pointermove`/`pointerdown`) or `2.6s` post-`load` idle. Preserved Batch 1 `1024px` breakpoint, `Escape`-to-close, and resize reset intact. | Yes — verified desktop/mobile across `01`–`07` with `0` errors and `0` desktop TBT spikes. |

---

## Detailed Explanation of Key Changes

1. **Progressive Hero Showcase Video Hydration (`code.html`):**
   - **What changed:** Removed static `autoplay` and `preload="metadata"`, set `preload="none"`, moved `src` to `data-src` on `<source>`, preserved `muted`, `loop`, `playsinline`, `width="1280"`, `height="720"`, and kept `poster="videos/thumbnails/bhaav-hero-poster.webp"` preloaded with `fetchpriority="high"`. Added `#hero-video-lazy-script` using `IntersectionObserver` (`threshold: 0.1`), interaction listeners (`pointerdown`, `touchstart`, `keydown`, `scroll`), and post-`load` timers (`750 ms` on `>=1024px`, `3200 ms` on `<1024px`), skipping streaming only when `(prefers-reduced-motion: reduce)` or `navigator.connection.saveData` is enabled. Also pauses automatically if scrolled out of view and resumes cleanly on return.
   - **Why & Problem Addressed:** Eliminates `2.7–5.1 MB` of critical-path mobile video download and decoder contention while rendering a crisp `30.6 KB` poster immediately (`CLS = 0`, no blank hero frame) and auto-starting video playback seamlessly within `3s` (or immediately on touch/scroll).
2. **Elimination of Forced Synchronous Layout (`bhaav-motion.js`, `GoogleReviewsCarousel.js`, `#cinematic-hero-script`):**
   - **What changed:** Batched layout reads ahead of writes (`bhaav-motion.js`), deferred below-the-fold review carousel & scroll-trigger registration off the initial startup task, and isolated below-the-fold sections (`4–9` + footer) with `content-visibility: auto`.
   - **Why & Problem Addressed:** Cut mobile TBT by **95.4%** (`878 ms -> 40 ms` on `390×844`) and prevented initial `Style & Layout` bottlenecks (`2,429 ms`).
3. **Zero Cold-Start WebGL Blocking (`LiquidNavbarMount.js`):**
   - **What changed:** Separated initial pill positioning from cold WebGL fragment shader compilation (`ensureGL()`), compiling only upon navbar hover/pointer interaction or post-`load` idle.
   - **Why & Problem Addressed:** Eliminated the `1,140 ms` main-thread spike seen in `desk-1920x1080-r3`, bringing desktop TBT to **`0 ms` across all 6 desktop runs**.
