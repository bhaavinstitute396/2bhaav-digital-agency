# 10 — Performance & Core Web Vitals Audit (Fresh 2026-12-30 Measurements)

**Measurement Honest Scope:**
- **Lab Measurements:** Measured freshly today (`2026-12-30`) via **Lighthouse CLI against Brotli/Gzip compressed local staging (`127.0.0.1:4174`, mirroring Vercel compression & cache headers)** across `16` mobile runs and `7` desktop runs (`lh_master_20261230/`).
- **Real-User CrUX Field Data:** **`Not Available / Not Verified`** (`google_auth.py: tier -1`, zero live custom-domain traffic; `INP` field data requires CrUX/GSC after production launch).

---

## 1. Fresh Mobile & Desktop Lighthouse Results (`2026-12-30`)

| Page | Mobile Perf (`Today`) | Mobile LCP | Mobile TBT | Mobile CLS | Mobile Size | Desktop Perf | Desktop LCP | Desktop TBT | A11y / BP / SEO |
|---|---|---|---|---|---|---|---|---|---|
| **`01` Home** *(3 runs)* | **Median `79`** (`72`, `79`, `98`) | **`2,257 ms`** (`2054–4089ms`) | **`295 ms`** (`81–1743ms`) | `0` | `2.9–5.5 MB` (`3,889 KB` med) | **`92`** | `598 ms` | **`233 ms`** | `100 / 100 / 100` |
| **`02` About Us** | `96` | `1,376 ms` | `215 ms` | `0` | `202 KB` | `100` | `387 ms` | `0 ms` | `100 / 100 / 100` |
| **`03` Services** | `92` | `1,639 ms` | **`322 ms`** | `0` | `184 KB` | `100` | `389 ms` | `0 ms` | `100 / 100 / 100` |
| **`04` Portfolio** *(3 runs)* | **Median `98`** (`92`, `98`, `100`) | `1,236 ms` (`1235–2187ms`) | `176 ms` (`76–298ms`) | `0` | `168–424 KB` | `95` | `360 ms` | `190 ms` | `100 / 100 / 100` |
| **`05` Podcast Studio** *(3 runs)* | **Median `100`** (`100`, `100`, `94`) | `1,337 ms` (`1232–1709ms`) | `22 ms` (`22–248ms`) | `0` | `215 KB` | `100` | `441 ms` | `0 ms` | `100 / 100 / 100` |
| **`06` GST Services** | `98` | `1,782 ms` | `129 ms` | `0.0024` | `166 KB` | `100` | `354 ms` | `0 ms` | `100 / 100 / 100` |
| **`07` Contact Us** | `99` | `1,900 ms` | `0 ms` | `0` | `136 KB` | `100` | `495 ms` | `31 ms` | `100 / 100 / 100` |
| `/seo-services-delhi/` | `99` | `1,922 ms` | `0 ms` | `0` | `134 KB` | *(Mob only)* | — | — | `100 / 100 / 100` |
| `/blog/seo-vs-geo-2027/` | `99` | `2,017 ms` | `12 ms` | `0` | `134 KB` | *(Mob only)* | — | — | `100 / 100 / 100` |

---

## 2. Critical Performance Findings (Comparing Prior Claims vs. Fresh Evidence)

1. **`01` Home Mobile Regression Investigated (`P=72–98`, Median `79` vs Prior Claim `96`):**
   - **Root Cause #1 — Hero Video Initial Transfer (`2,560.5 KB` to `~5.2 MB` during throttled mobile load):** Even with `preload="metadata"`, `<video autoplay muted loop playsinline>` inside the viewport begins streaming the `11.72 MB` `01._home_bhaav_digital_agency/videos/optimized/bhaav-hero.mp4` immediately on page load, flooding mobile bandwidth (`2.9–5.5 MB` transferred) and occasionally stretching LCP to `4,089 ms`.
   - **Root Cause #2 — Main-Thread Style/Layout + Script Contention (`TBT` spikes to `1,743 ms`):** On `mob-01-home-r1.json`, `Style & Layout` consumed `2,986 ms`, `code.html` bootup `2,402 ms`, `gsap.min.js` `1,682 ms`, and `GoogleReviewsCarousel.js` `1,112 ms` (`14` long tasks total). Deferring non-hero GSAP/reviews work past first idle & serving a lighter mobile hero video stream (`<=2.5–3 MB` 720p/480p or delayed `autoplay` on slow mobile connections) will stabilize `01` Home mobile at `95+`.
2. **`04` Portfolio Mobile Status Re-Checked (Previously `84` -> Now Median `98`):**
   - Lazy-shell GlassFolder optimization succeeded in lifting Portfolio above `84`: 3-run median today is **`98`** (`92`, `98`, `100`, LCP `1,236 ms`). Only minor `TBT` (`76–298 ms` mobile / `190 ms` desktop) remains from DOM card styling & `bhaav-motion.js` enhancement scans.
3. **`05` Podcast Studio Fluctuation Root Cause (Previously `85–98` -> Now `100 / 100 / 94`):**
   - Hero image weights are already well optimized (`image_1-640.webp` = `20.9 KB`, `image_1-800.webp` = `26.6 KB`, `fetchpriority="high"`). The occasional dip to `94` (`r3`) came NOT from images, but from **`bhaav-motion.js` (`809 ms` bootup on r3 -> `TBT=248 ms`)** coinciding with LCP `1,709 ms`. Notice `03` Services (`bhaav-motion.js: 951 ms`, `TBT=322 ms`) and `02` About (`bhaav-motion.js: 752 ms`, `TBT=215 ms`) show the same pattern because `bhaav-motion.js` queries & enhances large sets of DOM cards/anchors synchronously on load!
4. **Podcast Reels Heavy Video Files (`05`):** `podcast-reel-1.mp4` (`9.47 MB`), `podcast-reel-2.mp4` (`8.35 MB`), `podcast-reel-3.mp4` (`6.56 MB`) are cleanly deferred/lazy-played via user gesture or reel interaction so they do not hurt initial load (`215 KB`), though lighter mobile compression can save user data.
5. **Render-Blocking / Cache Hygiene:** `vercel.json` sets `Cache-Control: max-age=0, must-revalidate` on **all `.js` and `.css` files** (`L37-L41`) even though HTML imports already use explicit `?v=20261229-...` query strings — allowing short or immutable cache headers on versioned assets (`bhaav-tailwind.css`, `gsap.min.js`, `bhaav-fonts.css`) can cut repeat-visit TTFB.
6. **Live Domain TTFB & Field `INP`:** **`Not Measurable`** locally (`127.0.0.1`); must be measured on Vercel production edge + GSC CrUX post-launch.
