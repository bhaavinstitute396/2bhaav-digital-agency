# 09 — Batch 3 QA, Browser Verification & Lighthouse Report

**Verification Run Scripts:**
- [`verify_batch3_all22.py`](file:///C:/Users/user/.gemini/antigravity/brain/e85e929d-c0eb-4c8f-b67f-6edbde2851dc/scratch/verify_batch3_all22.py) → [`batch3_verify_all22.json`](file:///C:/Users/user/.gemini/antigravity/brain/e85e929d-c0eb-4c8f-b67f-6edbde2851dc/scratch/batch3_verify_all22.json)
- [`run_batch3_lighthouse.mjs`](file:///C:/Users/user/.gemini/antigravity/brain/e85e929d-c0eb-4c8f-b67f-6edbde2851dc/scratch/run_batch3_lighthouse.mjs) → [`lighthouse/summary_batch3.json`](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-3-seo-content-lead-generation-2026-12-30/lighthouse/summary_batch3.json)
- **Visual Captures:** [`screenshots/`](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-3-seo-content-lead-generation-2026-12-30/screenshots/) (`ecommerce-desktop-1440.png`, `ecommerce-mobile-390.png`, `seo-inline-form-1440.png`, `contact-prefill-ecommerce-1440.png`, `portfolio-split-case-briefs-1440.png`)

---

## 1. Comprehensive 22-Page × 11-Viewport QA Summary

- **Total Pages Checked:** All `22` indexable pages (`01`–`07`, all `6` service pillars including `/ecommerce-development/`, `blog/index.html`, and all `8` blog posts).
- **Total Viewport Checks:** `242` (`1920, 1440, 1366, 1024, 1023, 900, 768, 767, 430, 390, 360px`).
- **Failures Count:** **`0`** across all checks:
  - `all11SingleNav = True`, `anyDualNav = False` on all `22` pages (`Batch 1` `1024px` fix intact).
  - `anyOverflow = False`, `anyOverlap = False` on all `22` pages.
  - `consoleErrCount = 0`, `netErrCount = 0`, `brokenImgs = []` across all `22` pages.
  - `validJsonLd = True` and `h1Count = 1` across all `22` pages.
- **Interactive Inline Form Verification (`6/6` Service Pages):** Empty submission error gate (`errGate = True`), valid summary rendering (`summaryOk = True`), formatted WhatsApp URL (`waOk = True`), and XSS payload neutralization (`xssSafe = True`) passed on `seo`, `website`, `ecommerce`, `ads`, `ai`, and `smm`.
- **Contact `?service=` Prefill Verification (`6/6` Slugs on `07`):** Verified exact option selection (`match = True`), visible `#enquiry-prefill-banner` (`banner = True`), and `#enquiry-contact-method` selector (`method = True`) for `seo`, `website`, `ecommerce`, `ads`, `ai`, and `smm`.

---

## 2. Lighthouse Non-Regression & New Page Results

| Target Page | Form Factor | Perf (Median) | A11y / BP / SEO | FCP | LCP | TBT | CLS | Total Transfer | Batch 2 Comparison |
| :--- | :--- | :---: | :---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **`01` Home** (`3 runs`) | Mobile (`390×844`) | **`99`** | `100 / 100 / 100` | `1,242 ms` | `2,144 ms` | `40 ms` | `0` | `236 KB` | Matches Batch 2 median (`99`, `0 CLS`, `236 KB`) — **0 regression** |
| **`01` Home** (`3 runs`) | Desktop (`1440×900`) | **`100`** | `100 / 100 / 100` | `355 ms` | `542 ms` | `0 ms` | `0` | `4,245 KB` | Matches Batch 2 median (`100`, `0ms TBT`, `0 CLS`) — **0 regression** |
| **`/ecommerce-development/`** (`1 run`) | Mobile (`390×844`) | **`99`** | `100 / 100 / 100` | `1,079 ms` | `1,993 ms` | `0 ms` | `0` | `140 KB` | Baseline new pillar |
| **`/ecommerce-development/`** (`1 run`) | Desktop (`1440×900`) | **`100`** | `100 / 100 / 100` | `336 ms` | `633 ms` | `0 ms` | `0` | `140 KB` | Baseline new pillar |
