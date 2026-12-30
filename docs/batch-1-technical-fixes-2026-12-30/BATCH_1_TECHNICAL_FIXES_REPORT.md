# BHAAV DIGITAL AGENCY – BATCH 1 TECHNICAL FIXES REPORT

**Date:** 2026-12-30  
**Source Audit:** [00_EXECUTIVE_SUMMARY.md](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/complete-website-master-audit-2026-12-30/00_EXECUTIVE_SUMMARY.md)  
**External Pre-Fix Backup:** `C:\Users\user\Desktop\bhaav agency website\_backup_batch1_20261230` (`317 files`, `53.22 MB`, excluding `.git` and nested `_backup_*` folders)  
**Verification Scope:** 21 indexable HTML pages × 11 viewports (`231` matrix checks) + interactive drawer/keyboard/resize checks + form & GST non-regression checks + `.vercelignore` exclusion checks + JSON-LD check  
**Verification Result:** `0` failures (`231 / 231` viewport matrix checks passing, `0` console/runtime errors across all 21 pages)

---

## 1. Modified Files (24 Total)

No commits, pushes, or deployments were made. Only Batch 1 approved files were modified:

| Category | File Path | Exact Change |
| :--- | :--- | :--- |
| Deployment Ignore | [.vercelignore](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/.vercelignore) | Added `_backup_*/` alongside `backup_*/` so all `_backup_*` folders stay excluded from Vercel deploys without touching production assets. |
| Shared Navbar CSS | [liquid-glass-navbar.css](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/01._home_bhaav_digital_agency/components/liquid-glass-navbar.css) | Unified desktop pill mount query from `@media (min-width: 768px)` to `@media (min-width: 1024px)` (`#liquid-navbar-mount { display: flex; }`); removed obsolete `@media (max-width: 1023px)` icon-only compact pill rule. |
| Shared Navbar JS | [LiquidNavbarMount.js](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/01._home_bhaav_digital_agency/components/LiquidNavbarMount.js) | Switched `desktopMq` to `window.matchMedia("(min-width: 1024px)")`; upgraded `closeMobileMenu(restoreFocus = false)` and `wireMobileMenu()` with `data-escape-bound` (`Escape` closes `#mobile-menu` and restores focus to `#mobile-menu-toggle`); added persistent `desktopMq` change listener closing the mobile drawer and re-applying `enhanceDesktopNimbus()` on entering `>=1024px`. |
| Main Page HTML (`01`–`07`) | [01._home_bhaav_digital_agency/code.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/01._home_bhaav_digital_agency/code.html)<br>[02._about_us_bhaav_digital_agency/code.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/02._about_us_bhaav_digital_agency/code.html)<br>[03._services_bhaav_digital_agency/code.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/03._services_bhaav_digital_agency/code.html)<br>[04._portfolio_bhaav_digital_agency/code.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/04._portfolio_bhaav_digital_agency/code.html)<br>[05._bhaav_podcast_studio/code.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/05._bhaav_podcast_studio/code.html)<br>[06._gst_business_services/code.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/06._gst_business_services/code.html)<br>[07._contact_us_bhaav_digital_agency/code.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/07._contact_us_bhaav_digital_agency/code.html) | Replaced `hidden md:flex` with `hidden lg:flex` on `#liquid-navbar-mount` across all 7 main pages.<br>On `05`, also styled `#podcast-marketing-consent` (`18×18px`, `4px` radius, `accent-color: #0047B8`) and added verifiable `"uploadDate":"2026-11-25T00:12:45-08:00"` to `VideoObject` JSON-LD.<br>On `07`, also styled `#enquiry-industry-services input[type="checkbox"]` (`18×18px`, `4px` radius, `accent-color: #0047B8`). |
| Service Pillar HTML (5 Pages) | [seo-services-delhi/index.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/seo-services-delhi/index.html)<br>[website-development/index.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/website-development/index.html)<br>[google-meta-ads-agency-delhi/index.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/google-meta-ads-agency-delhi/index.html)<br>[ai-automation/index.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/ai-automation/index.html)<br>[social-media-marketing-delhi/index.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/social-media-marketing-delhi/index.html) | Replaced `hidden md:flex` with `hidden lg:flex` on `#liquid-navbar-mount`. |
| Blog Hub & Articles (9 Pages) | [blog/index.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/blog/index.html)<br>[blog/seo-vs-geo-2027/index.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/blog/seo-vs-geo-2027/index.html)<br>[blog/how-to-choose-digital-marketing-agency-delhi/index.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/blog/how-to-choose-digital-marketing-agency-delhi/index.html)<br>[blog/google-ads-vs-meta-ads-lead-generation/index.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/blog/google-ads-vs-meta-ads-lead-generation/index.html)<br>[blog/website-development-cost-delhi/index.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/blog/website-development-cost-delhi/index.html)<br>[blog/shopify-vs-woocommerce-ecommerce/index.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/blog/shopify-vs-woocommerce-ecommerce/index.html)<br>[blog/whatsapp-business-automation-small-business/index.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/blog/whatsapp-business-automation-small-business/index.html)<br>[blog/local-seo-delhi-ncr-guide/index.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/blog/local-seo-delhi-ncr-guide/index.html)<br>[blog/why-business-website-not-generating-enquiries/index.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/blog/why-business-website-not-generating-enquiries/index.html) | Replaced `hidden md:flex` with `hidden lg:flex` on `#liquid-navbar-mount`. |

*Note:* Non-navbar utility pages (`legal/privacy-policy.html`, `legal/terms.html`, `404.html`, `index.html`) were inspected and confirmed to have no `#liquid-navbar-mount` header.

---

## 2. Root Causes & Applied Repairs

1. **`.vercelignore` Backup Leakage Risk**
   - **Root Cause:** `.vercelignore` previously listed `backup_*/` without the leading underscore, leaving four project-root snapshot folders (`_backup_complete_seo_20261230/`, `_backup_hero_6s_20261229/`, `_backup_hero_scroll_audit_20261229/`, `_backup_seo_growth_20261230/`, totaling `44.83 MB`) eligible for Vercel deployment uploads.
   - **Fix:** Added `_backup_*/` to `.vercelignore` while keeping `backup_*/` and leaving every production directory untouched.

2. **Shared Navbar Dual-Navigation Bug (`768px–1023px`) Across All 21 Indexable Pages**
   - **Root Cause:** Mobile drawer trigger (`#mobile-menu-toggle`) used `lg:hidden` (visible `<1024px`), while `#liquid-navbar-mount` used `hidden md:flex` (`>=768px`), `@media (min-width: 768px)` in `liquid-glass-navbar.css`, and `matchMedia("(min-width: 768px)")` in `LiquidNavbarMount.js`. Between `768px` and `1023px`, CSS rendered a compact icon-only pill *simultaneously* alongside the mobile hamburger toggle.
   - **Fix:** Unified all three layers (HTML Tailwind class `hidden lg:flex`, CSS `@media (min-width: 1024px)`, and JS `matchMedia("(min-width: 1024px)")`) to `1024px`. Added `Escape`-to-close with focus return to `#mobile-menu-toggle` and automatic drawer closure when resizing across `>=1024px`.

3. **Circular Form Checkboxes on Podcast (`05`) & Contact (`07`)**
   - **Root Cause:** Pre-existing utility/component checkbox styling caused `#podcast-marketing-consent` (`05`) and `#enquiry-industry-services input[type="checkbox"]` (`req-service-0..5` on `07`) to render as circular controls rather than standard rectangular checkboxes matching the fixed `#gst-marketing-consent` control on `06`.
   - **Fix:** Applied explicit scoped CSS (`width: 1.125rem; height: 1.125rem; border-radius: 4px; flex-shrink: 0; accent-color: #0047B8;`) matching `06` while keeping all native keyboard, screen-reader, and form submission handlers intact.

4. **Missing `uploadDate` in Podcast `VideoObject` Schema (`05`)**
   - **Root Cause:** The `VideoObject` JSON-LD block for YouTube video `VQzWma6SGX4` omitted `uploadDate`.
   - **Fix:** Verified the real publication timestamp directly from public YouTube video metadata (`<meta itemprop="uploadDate" content="2026-11-25T00:12:45-08:00">`) and added `"uploadDate":"2026-11-25T00:12:45-08:00"` cleanly without inventing any date.

---

## 3. Before / After Screenshot Evidence

| Scenario | Before | After |
| :--- | :--- | :--- |
| Home Navbar at `768px` (Dual Nav -> Mobile Toggle Only) | [before-01-home-768.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-1-technical-fixes-2026-12-30/before/before-01-home-768.png) | [after-01-home-768.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-1-technical-fixes-2026-12-30/after/after-01-home-768.png) |
| Home Navbar at `1023px` (Dual Nav -> Mobile Toggle Only) | [before-01-home-1023.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-1-technical-fixes-2026-12-30/before/before-01-home-1023.png) | [after-01-home-1023.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-1-technical-fixes-2026-12-30/after/after-01-home-1023.png) |
| Home Navbar at `900px` & `1024px` Threshold | — | [after-01-home-900.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-1-technical-fixes-2026-12-30/after/after-01-home-900.png)<br>[after-01-home-1024.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-1-technical-fixes-2026-12-30/after/after-01-home-1024.png) |
| SEO Pillar (`768px`) | [before-seo-pillar-768.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-1-technical-fixes-2026-12-30/before/before-seo-pillar-768.png) | [after-pillar-seo-768.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-1-technical-fixes-2026-12-30/after/after-pillar-seo-768.png) |
| Blog Article (`768px`) | [before-blog-post-768.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-1-technical-fixes-2026-12-30/before/before-blog-post-768.png) | [after-blog-seo-geo-768.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-1-technical-fixes-2026-12-30/after/after-blog-seo-geo-768.png) |
| Podcast Consent Checkbox (`1440px`) | [before-05-checkbox-1440.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-1-technical-fixes-2026-12-30/before/before-05-checkbox-1440.png) | [after-05-checkbox-1440.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-1-technical-fixes-2026-12-30/after/after-05-checkbox-1440.png) |
| Contact Multi-Select Checkboxes (`1440px`) | [before-07-checkboxes-1440.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-1-technical-fixes-2026-12-30/before/before-07-checkboxes-1440.png) | [after-07-checkboxes-1440.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-1-technical-fixes-2026-12-30/after/after-07-checkboxes-1440.png) |
| GST Non-Regression (`1440px`) | — | [after-06-gst-regression-1440.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-1-technical-fixes-2026-12-30/after/after-06-gst-regression-1440.png) |

---

## 4. Verification Matrix & Interactive Results

### 4.1 All 21 Indexable Pages × 11 Viewports (`1920, 1440, 1366, 1024, 1023, 900, 768, 767, 430, 390, 360px`)

Verified via headless Chrome CDP (`verify_batch1_all21.py`):

| Page Key | Single Nav Only (11/11 VPs) | Dual Nav (`768–1023`) | Horizontal Overflow | Overlap | Escape -> Toggle Focus | `768 -> 1024` Resize Reset | Console Errors |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `01-home` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `02-about` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `03-services` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `04-portfolio` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `05-podcast` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `06-gst` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `07-contact` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `pillar-seo` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `pillar-web` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `pillar-ads` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `pillar-ai` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `pillar-smm` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `blog-index` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `blog-seo-geo` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `blog-choose-agency` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `blog-ads-vs` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `blog-web-cost` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `blog-shop-woo` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `blog-wa` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `blog-local-seo` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |
| `blog-enquiries` | Pass (`true`) | `false` | `false` | `false` | Pass (`mobile-menu-toggle`) | Pass (`true`) | `0` |

### 4.2 Targeted Functional, Schema & Exclusion Checks

- **Podcast (`05`) Checkbox & Booking Form:** `#podcast-marketing-consent` measured `18×18px`, `border-radius: 4px`, checked toggle confirmed (`checked: true`), and form submission generated `#podcast-enquiry-summary` with valid `wa.me` link (`formSummaryOk: true`).
- **Contact (`07`) Checkboxes & Enquiry Form:** All 6 `#enquiry-industry-services input[type="checkbox"]` (`req-service-0` through `req-service-5`) measured `18×18px`, `border-radius: 4px`; `#req-service-0` toggled `checked: true`; form submission produced `#enquiry-compiled-summary` with valid `wa.me` link (`formSummaryOk: true`).
- **GST (`06`) Non-Regression:** `#gst-compliance-callout` desktop 7:5 grid intact (`leftW: 661`, `rightW: 465`), `#gst-marketing-consent` intact (`18×18px`, `4px`), `[data-gst-preselect]` CTA touch height intact (`44px`).
- **Podcast `VideoObject` Schema:** Valid JSON-LD containing `"uploadDate": "2026-11-25T00:12:45-08:00"`.
- **`.vercelignore` Pattern Check:** `_backup_complete_seo_20261230/`, `_backup_hero_6s_20261229/`, `_backup_hero_scroll_audit_20261229/`, and `_backup_seo_growth_20261230/` all evaluate `excluded: true`; production directories (`01._home_bhaav_digital_agency/`, `seo-services-delhi/`, `blog/`, `shared/`) all evaluate `excluded: false`.

---

## 5. Shared Component Impact

- **Navbar (`LiquidNavbarMount.js` + `liquid-glass-navbar.css` + `#liquid-navbar-mount`):** Because every indexable page shares the same CSS/JS navbar bundle while carrying its own static `#liquid-navbar-mount` wrapper in `<header>`, updating both the HTML utility class (`hidden md:flex` -> `hidden lg:flex`) and the shared CSS/JS `1024px` breakpoint prevents any page-to-page mismatch, flash, or dual-bar artifact across main pages, service pillars, and blog articles.
- **Desktop Liquid Glass Pill & Mobile Drawer:** At `>=1024px`, `enhanceDesktopNimbus()` runs cleanly and any previously opened mobile drawer is closed; below `1024px`, the mobile drawer opens cleanly via `#mobile-menu-toggle`, closes via `Escape` with focus restored to `#mobile-menu-toggle`, and includes all links cleanly.

---

## 6. Remaining Issues Outside Batch 1 Scope (Pending Batch 2+ Approval)

The following items from the Master Audit remain untouched and ready for subsequent batches or owner action:
1. Home (`01`) mobile Core Web Vitals optimization (previous audit recorded Mobile Lighthouse Performance `79` on Home).
2. Service pillar & blog editorial expansion (content depth optimization + planned `/ecommerce-development/` pillar if approved).
3. Production domain confirmation, running `scripts/apply-domain.mjs`, and verifying root `/` deployment routing/redirects.
4. Search Console / Bing Webmaster ownership verification & sitemap submission; GA4/GTM/Meta Pixel activation (deferred until consent/IDs are provided) and backend `/api/enquiry` CRM webhook integration if moving beyond WhatsApp/tel formatting.
5. Off-site GBP synchronization, local citations, original studio/team photography replacement where still needed, and verified client outcome metrics.

---

## 7. Git Status Summary & Backup Location

- **Backup Directory:** `C:\Users\user\Desktop\bhaav agency website\_backup_batch1_20261230` (`317 files`, `53.22 MB`).
- **Working Tree State (`git status --short` preserved without commits/resets):**
  - Modified tracked files: `.vercelignore`, `01._home_bhaav_digital_agency/code.html`, `01._home_bhaav_digital_agency/components/IndustriesMegaMenu.js`, `01._home_bhaav_digital_agency/components/LeadFormHandler.js`, `01._home_bhaav_digital_agency/components/LiquidNavbarMount.js`, `01._home_bhaav_digital_agency/components/liquid-glass-navbar.css`, `02._about_us_bhaav_digital_agency/code.html` through `07._contact_us_bhaav_digital_agency/code.html`, `domain-config.json`, `legal/*.html`, `llms.txt`, `robots.txt`, `scripts/apply-domain.mjs`, `sitemap.xml`.
  - Untracked working directories preserved: `ai-automation/`, `blog/`, `google-meta-ads-agency-delhi/`, `seo-services-delhi/`, `shared/`, `social-media-marketing-delhi/`, `website-development/`, and `docs/`.
- **Next Action:** Stopping cleanly here for owner review before Batch 2.
