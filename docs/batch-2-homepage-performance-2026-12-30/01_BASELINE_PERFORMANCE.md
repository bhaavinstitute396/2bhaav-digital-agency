# 01 — Baseline Performance Measurement Report (`2026-12-30`)

**Target Page:** [01._home_bhaav_digital_agency/code.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/01._home_bhaav_digital_agency/code.html)  
**Benchmark Server:** Local Brotli/Gzip + HTTP Range server (`127.0.0.1:4174`, mirroring [vercel.json](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/vercel.json) cache/compression headers)  
**Pre-Optimization Backup:** `C:\Users\user\Desktop\bhaav agency website\_backup_batch2_performance_20261230` (`333 files`, `54.17 MB`)

---

## 1. Baseline Median & Individual Lighthouse Runs (3 Runs per Viewport)

| Viewport | Perf (r1 / r2 / r3) | Median Perf | FCP | LCP | TBT | CLS | Speed Index | Total Transfer | JS Transfer | Video Transfer | Requests |
| :--- | :---: | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Mobile `390×844`** | `72 / 96 / 77` | **`77`** | `1,237 ms` | `1,996 ms` | **`878 ms`** *(peak `1,694 ms`)* | `0` | `2,588 ms` | **`3,697 KB`** *(peak `5,489 KB`)* | `75 KB` | `3,332 KB` (`1` req) | `28` |
| **Mobile `360×800`** | `95 / 99 / 96` | **`96`** | `1,244 ms` | `2,338 ms` | `113 ms` | `0` | `1,784 ms` | **`3,377 KB`** *(peak `4,397 KB`)* | `75 KB` | `3,012 KB` (`1` req) | `28` |
| **Desktop `1440×900`** | `89 / 100 / 100` | **`100`** | `359 ms` | `636 ms` | `61 ms` *(peak `266 ms`)* | `0` | `802 ms` | `5,523 KB` | `75 KB` | `5,121 KB` (`1` req) | `29` |
| **Desktop `1920×1080`** | `100 / 100 / 69` | **`100`** | `371 ms` | `646 ms` | `3 ms` *(peak `1,090 ms`)* | `0` | `889 ms` | `3,542 KB` | `75 KB` | `3,140 KB` (`1` req) | `29` |

All 12 baseline runs achieved `100 / 100 / 100` for Accessibility, Best Practices, and SEO.

---

## 2. Actual LCP Element, Asset & Main-Thread Baseline

- **Primary LCP Element:**
  - `mob-390x844-r2`, `mob-360x800-r1`, `desk-1440x900-r1`: `<video id="hero-visual-img">` (`poster="videos/thumbnails/bhaav-hero-poster.webp"`, `30.6 KB` transferred, `fetchpriority="high"` preloaded). On `mob-390x844-r2`, poster load took `616 ms` (`resourceLoadDuration`) plus `266 ms` `elementRenderDelay`.
  - `mob-390x844-r1`: Below-poster `<p class="font-body text-body-lg text-on-surface text-pretty">` measured `elementRenderDelay: 1,061 ms` while style/layout and video decoding contended.
- **Hero Video Asset (`ffprobe` + disk inspection):**
  - [bhaav-hero.mp4](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/01._home_bhaav_digital_agency/videos/optimized/bhaav-hero.mp4): `12,004.3 KB` (`12,292,380` bytes), H.264 `1280×720`, `30 fps`, `57.17s` duration, `1,720 kbps` bitrate.
  - [bhaav-hero-poster.webp](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/01._home_bhaav_digital_agency/videos/thumbnails/bhaav-hero-poster.webp): `30.2 KB` (`30.6 KB` over wire).
- **Image Loading Behavior on Baseline (`mob-390x844-r1`):**
  - `4` images (`166 KB` total) loaded immediately on mobile despite only `2` being visible (`bhaav-hero-poster.webp` `30.6 KB`, `bhaav-logo.webp` `5.1 KB`): hidden `#hero-depth-right` thumbnails `image_5.webp` (`69.9 KB`) and `image_6.webp` (`60.4 KB`) lacked `loading="lazy"` (`130.3 KB` wasted above-the-fold bandwidth on `<768px`). Stacked Card `02` (`image_1.webp`, `37.6 KB`) also loaded eagerly enough to be fetched during mobile runs when layout wasn't `content-visibility`-scoped.
- **Blocking Time Contributors Confirmed:**
  - `mob-390x844-r1`: `Style & Layout` **`2,429 ms`**, `code.html` bootup **`2,976 ms`** (`932 ms` and `586 ms` long tasks), `gsap.min.js` **`1,038 ms`**, `GoogleReviewsCarousel.js` **`226 ms`** (`111 ms` long task), `bhaav-motion.js` **`212 ms`** (`105 ms` long task), `ScrollTrigger.min.js` **`167 ms`**.
  - `desk-1920x1080-r3`: **`LiquidNavbarMount.js` single `1,140 ms` long task** at `412.8 ms` from eager WebGL shader compilation (`initGL(canvas)`) during first idle inside the Lighthouse TBT window.

---

## 3. Baseline Evidence Locations

- **JSON & HTML Reports (`12` runs + `summary_baseline.json`):** [lighthouse/baseline/](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-2-homepage-performance-2026-12-30/lighthouse/baseline/)
- **Baseline Screenshots (`390×844`, `360×800`, `1440×900`, `1920×1080`):** [screenshots/before/](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-2-homepage-performance-2026-12-30/screenshots/before/)
