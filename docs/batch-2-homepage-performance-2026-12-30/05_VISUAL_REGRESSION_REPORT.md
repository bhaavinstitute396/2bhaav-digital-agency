# 05 — Visual & Functional Regression Report (`2026-12-30`)

**Verification Script:** `batch2_visual_verify.json` (Chromium CDP headless verification on live local staging)  
**Result:** **`0` Failures** across all 11 viewports, 15-second zero-interaction stability test, deferred interactive mounts, and cross-page smoke tests.

---

## 1. 11-Viewport Visual, Layout & Navbar Check (`01._home_bhaav_digital_agency/code.html`)

| Viewport | Width × Height | Single Nav Only | Overflow | Hero `h1` `top` (px) | Hero Media Frame (`W×H`) | Broken Eager Images | Console Errors |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Desktop Ultra-Wide | `1920×1080` | `True` | `False` | `444` | `592×389` | `0` | `0` |
| Desktop Standard | `1440×900` | `True` | `False` | `354` | `592×389` | `0` | `0` |
| Laptop HD | `1366×900` | `True` | `False` | `354` | `592×389` | `0` | `0` |
| Small Desktop Boundary | `1024×900` | `True` | `False` | `322` | `457×335` | `0` | `0` |
| Tablet Boundary (Below `lg`) | `1023×900` | `True` | `False` | `173` | `976×605` | `0` | `0` |
| Tablet Wide | `900×900` | `True` | `False` | `173` | `853×536` | `0` | `0` |
| Tablet Portrait | `768×900` | `True` | `False` | `173` | `721×461` | `0` | `0` |
| Mobile Large Boundary | `767×900` | `True` | `False` | `173` | `735×469` | `0` | `0` |
| Mobile Large | `430×900` | `True` | `False` | `173` | `398×303` | `0` | `0` |
| Mobile Primary | `390×844` | `True` | `False` | `173` | `358×280` | `0` | `0` |
| Mobile Compact | `360×800` | `True` | `False` | `189` | `328×280` | `0` | `0` |

Visual review confirms identical visual design across [after-390x844.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-2-homepage-performance-2026-12-30/screenshots/after/after-390x844.png), [after-360x800.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-2-homepage-performance-2026-12-30/screenshots/after/after-360x800.png), [after-1440x900.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-2-homepage-performance-2026-12-30/screenshots/after/after-1440x900.png), and [after-1920x1080.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-2-homepage-performance-2026-12-30/screenshots/after/after-1920x1080.png): the crisp Hero poster displays on paint with zero blank video box, and the looping video plays smoothly once hydrated.

---

## 2. 15-Second Zero-Interaction Stability & Video Hydration Check (`390×844`)

Observed without scrolling, clicking, or keyboard input:

| Elapsed Time | `window.scrollY` | `#hero-main-headline` `top` | `<source src>` Hydrated | `video.readyState` | `video.paused` |
| :---: | :---: | :---: | :---: | :---: | :---: |
| `0s` *(0.5s sample)* | `0` | `173 px` | `false` *(poster shown cleanly)* | `0` | `true` |
| `3s` | `0` | `173 px` | `true` | `4` *(HAVE_ENOUGH_DATA)* | `false` *(playing)* |
| `6s` | `0` | `173 px` | `true` | `4` | `false` |
| `9s` | `0` | `173 px` | `true` | `4` | `false` |
| `12s` | `0` | `173 px` | `true` | `4` | `false` |
| `15s` | `0` | `173 px` | `true` | `4` | `false` |

Result: **`0 px`** scroll jump and **`0 px`** vertical hero headline movement across the full 15 seconds while the hero showcase video automatically transitioned from its static poster to active playback.

---

## 3. Interactive Component & Peer-Page Non-Regression Verification

- **Homepage Interactive Checks (`mob-390x844`):**
  - Mobile drawer open (`mobOpen: true`) & Escape-to-close (`mobEscClosed: true`) preserved from Batch 1.
  - Scrolling to `#digital-marketing-react-root` cleanly mounted `#smart-industry-discovery` (`industryMounted: true`).
  - Scrolling to `#testimonials` cleanly hydrated `#google-reviews-carousel` (`data-gr-ready="1"`, `12` slides: `reviewsMounted: true`).
- **Shared Module Smoke Check on Other Core Pages (`1440×900`):**
  - `02` About Us (`errs: 0`, `singleNav: true`)
  - `03` Services (`errs: 0`, `singleNav: true`)
  - `04` Portfolio (`errs: 0`, `singleNav: true`)
  - `05` Podcast Studio (`errs: 0`, `singleNav: true`)
  - `06` GST Business Services (`errs: 0`, `singleNav: true`)
  - `07` Contact Us (`errs: 0`, `singleNav: true`)
