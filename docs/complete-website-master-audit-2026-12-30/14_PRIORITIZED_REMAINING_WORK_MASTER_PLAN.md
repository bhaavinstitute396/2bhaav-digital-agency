# 14 — Prioritized Remaining Work Master Plan (Verified vs. Pending vs. Blocked)

---

## Part A: Classification of All Work Across the Website Project

### A. Completed & Independently Verified Today (`2026-12-30`)
1. **GST Page Desktop Layout & Secondary Bug Fixes (`06`):** `lg:col-span-7`/`5`, `32px` top gap, desktop divider, `disc` bullets, square `18×18` `4px`-radius checkbox, `44px` card CTAs, `scroll-mt-20`, dead selector cleanup, `Blog & Guides` mobile link (`0` errors across `7` viewports).
2. **Homepage Hero Stability & Copy (`01`):** 3-line H1 (`We Build Brands.` / `We Create Experiences.` / `We Drive Growth.`), supporting copy, `#hero-pin` stability (`0` Lighthouse CLS), approved `50` services on `03` (`53` `<h3>` = `50` services + `3` footer headings), clean removal of unwanted homepage sections & unapproved 10 services.
3. **Contact Us Visual Cleanup (`07`):** FuzzyGaze removed cleanly, Silk Ribbon + Navy footer intact, map click-to-load working.
4. **Portfolio Mobile Rescue (`04`):** Lazy GlassFolder shell + case briefs section added; mobile Lighthouse rose from historical `84` -> **fresh median `98` (`92/98/100`)**.
5. **Deterministic On-Page Technical Hygiene (`25` HTML files):** `0` broken local links, `0` missing image `alt`/`width`/`height`, `0` JSON-LD parse errors, `0` `target="_blank"` missing `noopener`, `100%` NAP accuracy across core & pillar pages, clean separation of Bhaav Institute `45` reviews (`GoogleReviewsCarousel.js`, `02` `#agency-accountability`), and `.dataLayer` event bridge (`shared/analytics-bridge.js`).

### B. Previously Claimed Ready / Done — Found Incomplete or Stale on Fresh Inspection
1. **Home (`01`) Mobile Speed (`Claimed 96` vs `Fresh Median 79`):** `mob-01-home` hit `72` (`1743ms TBT`) and `79` (`4089ms LCP`) due to `2.56–5.5 MB` eager streaming of `11.72 MB` `bhaav-hero.mp4` + main-thread layout/script boot (`code.html`, `gsap`, `GoogleReviewsCarousel`).
2. **`.vercelignore` Security Protection (`Claimed Fixed` vs `Actual Bug`):** Ignores `backup_*/` instead of `_backup_*/` — exposing `44.83 MB` (`4` `_backup_*` folders) to deployment!
3. **5 New Service Pillars + 8 Blog Guides Depth & Readiness (`Claimed Launch-Ready` vs `Thin Content & Missing Conversions`):** `/social-media-marketing-delhi/` is `362` words, `/blog/local-seo-delhi-ncr-guide/` is `376` words, `7/8` blog posts are `<550` words, **all `5` service pillars have `0` embedded forms and `0` WhatsApp buttons**, and no dedicated `/ecommerce-development/` URL exists.
4. **Checkboxes Across Forms (`Only 06 Fixed`):** `05` (`#podcast-marketing-consent`) and `07` (`#req-service-0..5`) still render as `16×16` circles (`8px` radius).
5. **Authentic Agency Visuals (`02`, `03`, `05`):** Hero images still carry visible third-party AI/stock brand text (`SYNERGY`, `VERTEX DIGITAL`, `SOUNDWAVE STUDIOS`).

### C. Genuinely Pending (Code/Content Work Possible Immediately Without Domain or Account Logins)
- **`P1` Unify Shared Navbar at `1024px` (`lg`) + Drawer Keyboard Fixes:** Fix `768px–1023px` dual-navbar across all `21` pages (`hidden lg:flex`, `liquid-glass-navbar.css`, `LiquidNavbarMount.js`), add `Escape`-to-close, resize cleanup, sync `Blog & Guides` link in `#mobile-menu` (`01`–`05`, `07`), and restore transition/speculationrules parity on growth pages. *(Small–Medium effort)*
- **`P1` Fix `.vercelignore` (`_backup_*/`) & Form/A11y Parity (`05`, `07`):** Fix `.vercelignore`, square `.rounded` checkboxes on `05` & `07`, and add per-field `aria-describedby` errors + `dataLayer` event emit in `IndustryEnquiryBridge.js`. *(Small effort)*
- **`P1` Stabilize `01` Home Mobile CWV (`79 -> 95+`):** Defer non-critical mobile video prefetch / supply mobile-sized hero video + defer off-screen `GoogleReviewsCarousel.js` & `bhaav-motion.js` DOM scans cleanly. *(Medium effort)*
- **`P1` Root `/` & Clean Homepage Routing Prep + `05` `VideoObject` `uploadDate`:** Configure `/` rewrite/canonical rule in `vercel.json`/`domain-config.json`, add `uploadDate` on `05`, wire homepage `<main>` links into the `5` service pillars & `/blog/`. *(Small effort)*
- **`P1` Expand Thin Blog & Service Pillars + Add Inline Quick-Enquiry Forms / WhatsApp CTAs + Dedicated `/ecommerce-development/` Page:** Expand `362–548w` pages to `1,100–1,500+` words; embed compact enquiry card/WhatsApp CTA on all commercial pillars; split `/ecommerce-development/`. *(Large effort)*
- **`P2` Custom OG Images & Semantic Filenames:** Distinct `1200×630` OG images for the 5 service hubs and blog guides; rename generic `image_1.webp` assets safely. *(Medium effort)*

### D. Blocked by Domain, Owner Input, or External Account Access
- **`P0` Custom Domain Confirmation & DNS/TLS Cutover (`apply-domain.mjs`)**
- **`P0` Google Search Console + Bing Webmaster Tools + IndexNow Verification & Sitemap Submission**
- **`P0` Vercel Serverless `/api/enquiry` Email/CRM Setup & Official Agency Email Address**
- **`P0` Google Business Profile Optimization, Entity Disambiguation (`Bhaav Institute` vs `Bhaav Digital Agency`) & Agency Client Reviews**
- **`P0` GA4 / GTM / Meta Pixel IDs & Verified CSP Updates**
- **`P1` Off-Site Directory Claims (LinkedIn, Justdial, Bing Places, Apple Business Connect, IndiaMART, GoodFirms, Clutch)**
- **`P1` Real Client Case Metrics, Written Permissions, Real Office/Studio Photos & Named Team Bios (`Person` Schema)**

### E. Future High-Leverage Growth Opportunities (Post-Launch)
- **Podcast Studio Guest PR & Co-Linked Episode Library (`05` + `/blog/`):** Turn Bhera Enclave podcast recordings into indexable founder interviews earning natural links & West Delhi brand authority.
- **Interactive Micro-Tools ("Link Magnets"):** GST Registration Document Checklist Tool / Ad Budget & Website Scope Estimator attracting natural SMB links.
- **Vertical Case Studies (`Healthcare`, `Real Estate`, `D2C`, `Manufacturing`)** once client-approved metrics exist.

---

## Part B: Detailed Prioritized Action Register

| Task | Priority | Status | Affected Files / Pages | Root Cause | Recommended Solution | Dependencies | Shared-Component Risk | Effort | Recommended Phase |
|---|---|---|---|---|---|---|---|---|---|
| **Confirm Custom Domain, Canonicalize All URLs & Serve Home at `/`** | **P0** | Blocked (Domain) | `domain-config.json`, `vercel.json`, `index.html`, `sitemap.xml`, `robots.txt`, `llms.txt`, `scripts/apply-domain.mjs`, 23 HTML | Domain undecided; `index.html` client redirect; no canonicals | Point domain to Vercel, rewrite `/` cleanly, run `apply-domain.mjs`, set `Organization.url` in JSON-LD | Owner domain purchase & DNS | Medium (affects site URLs) | Medium | Launch Gate |
| **GSC, Bing Webmaster & IndexNow Setup** | **P0** | Blocked (Account) | `domain-config.json` (`GSC`/`Bing`), external consoles | Unverified staging site (`tier -1` / `tier 0`) | Verify DNS TXT in GSC + Bing, submit `sitemap.xml`, enable IndexNow | Live custom domain + Owner Google/MS accounts | Low | Small | Launch Day |
| **Backend Lead Capture (`/api/enquiry`) + Official Email + `mailto:` Links** | **P0** | Blocked (Owner/Infra) | `vercel.json`, new `api/enquiry.js`, `LeadFormHandler.js`, `IndustryEnquiryBridge.js`, `legal/privacy-policy.html` | Static forms only prepare `wa.me` links; `0` `mailto:` | Deploy Vercel serverless mailer/CRM webhook with official agency email & fallback WhatsApp | Official agency email + SMTP/Resend API key in Vercel env | Medium (shared form JS) | Medium | Launch Gate |
| **Install GA4 / GTM / Meta Pixel + Update CSP (`vercel.json`)** | **P0** | Blocked (Account IDs) | `vercel.json` (CSP), HTML `<head>` / `shared/analytics-bridge.js`, `IndustryEnquiryBridge.js` | No tracker IDs provided; strict `'self'` CSP | Add single GTM ID, fire `generate_lead` on form/tel/wa events, allow GTM/GA4/Meta hosts in CSP | Owner GTM/GA4/Pixel IDs | Medium (CSP & head) | Small | Launch Gate |
| **Claim LinkedIn, Justdial, Bing Places, Apple & B2B Citations + GBP Alignment** | **P0** | Blocked (Owner) | External GBP (`maps.app...`), LinkedIn, Justdial, Bing, Apple, JSON-LD `sameAs` | Entity collision with `bhaav.co.in` & `Bhaav Institute`; 0 agency citations | Verify GBP category/entity rules, claim top P0 free profiles, update `sameAs` graph | Live domain + Owner OTP/logins | Low | Medium | Days 1–30 |
| **Fix `.vercelignore` (`_backup_*/` Bug)** | **P1** | Pending | `.vercelignore` | Rule says `backup_*/` missing leading `_` | Change `backup_*/` -> `_backup_*/` (prevents `44.83 MB` backup exposure) | None | None | Small | Immediate Pre-Launch |
| **Unify Shared Navbar at `1024px` (`lg`) + Drawer `Escape` + Parity** | **P1** | Pending | `liquid-glass-navbar.css`, `LiquidNavbarMount.js`, all `21` HTML `#liquid-navbar-mount` + `#mobile-menu` | `md:flex` (`768px`) overlaps `lg:hidden` (`1024px`); missing `Escape`/resize reset | Standardize on `hidden lg:flex`, add `Escape` & resize handler, sync `Blog & Guides` link across `01`–`05`/`07` | Owner approval | **High** (shared navbar across 21 pages — test all viewports!) | Medium | Immediate Pre-Launch |
| **Stabilize `01` Home Mobile CWV (`79 -> 95+`) & Defer Motion JS (`bhaav-motion.js`)** | **P1** | Pending | `01` Hero `<video>`, `bhaav-hero.mp4`, `bhaav-motion.js`, `GoogleReviewsCarousel.js` | `2.5–5.5 MB` video stream + `2,986ms` style/layout + JS boot contention | Mobile-lighter hero `<video>` (`preload="none"` until interactive/poster first on mobile or 480p), `content-visibility` & idle-defer non-ATF motion | None | Medium (affects `01`–`07` animations — retest!) | Medium | Immediate Pre-Launch |
| **Fix `05` Podcast `VideoObject` `uploadDate` + Form Checkboxes & `07` A11y Errors** | **P1** | Pending | `05` JSON-LD & `#podcast-marketing-consent`, `IndustryEnquiryBridge.js`, `07` | Missing `uploadDate` (`VideoObject`); circular `.rounded` checkboxes; missing per-field `aria-describedby` on `07` | Add authentic YouTube `uploadDate`, set `4px` checkbox radius on `05`/`07`, add `aria-describedby` & `dataLayer` emit on `07` | Verify YouTube upload date for `VQzWma6SGX4` | Low | Small | Immediate Pre-Launch |
| **Replace AI Stock Hero Signage (`02`, `03`, `05`) & Publish Team/Founder `Person` Schema** | **P1** | Blocked (Owner Assets) | `02` (`SYNERGY`), `03` (`VERTEX DIGITAL`), `05` (`SOUNDWAVE STUDIOS`), `/blog/` authors | Generic AI images with third-party names; anonymous editorial bylines | Shoot/supply real Paschim Vihar office, studio & founder photos + team bios/LinkedIn links | Owner photos & founder/specialist details | Low | Medium | Days 1–30 |
| **Deepen Thin Service Pillars & Blog Guides + Embed Service-Page Enquiry CTAs/Forms + Add `/ecommerce-development/`** | **P1** | Pending | `social-media-marketing-delhi/`, `ai-automation/`, `google-meta-ads-agency-delhi/`, `website-development/`, `8` `/blog/` guides, new `/ecommerce-development/`, `01` Home `<main>` | Thin `362–548w` pages; `0` forms/WhatsApp on 5 pillars; E-commerce bundled; weak Home `<main>` links | Expand thin copy (`1,200+` words), add inline compact enquiry/WhatsApp module on pillars, build `/ecommerce-development/`, add Home `<main>` hub strip | Owner confirmation of service packages/timelines | Medium (links in `sitemap.xml`, `domain-config.json`, footers) | Large | Days 1–45 |
| **Split `Evans` & `Banjara` Briefs + Collect Verified Portfolio Client Metrics/Quotes** | **P1** | Blocked (Owner/Client) | `04._portfolio_bhaav_digital_agency/code.html` (`#client-case-briefs`) | `0` quantified client ROI or quotes; `Evans` & `Banjara` merged in 1 card | Collect real analytics/quotes from the 5 clients (`CASE_STUDY_INFORMATION_CHECKLIST.md`) & separate brief cards | Client approvals & real metrics | Low | Medium | Days 15–45 |
| **Add Unique OG Images & Semantic Asset Filenames (`01`–`06`, Pillars, Blog)** | **P2** | Pending | `og-*.jpg`, `image_1.webp`..`image_6.webp` + HTML refs | Pillars share `og-services.jpg`; blog shares `og-home.jpg`; generic names | Create topic-specific `1200×630` OG assets & rename images semantically | None | Low | Medium | Days 30–60 |
| **Podcast Guest Recaps & Interactive Link-Magnet Tools** | **P3** | Future | `05` Studio + `/blog/` | No recurring editorial PR / natural backlink asset | Publish podcast episode summaries with guest cross-links + SMB audit tool | Ongoing podcast shoots | Low | Large | Days 45–90 |
