# 05 — Portfolio Case Study & Media Report

**Target File:** `04._portfolio_bhaav_digital_agency/code.html` (`#client-case-briefs`)

## 1. Upgrade Overview
Previously `#client-case-briefs` presented `5` text-only cards (creating an uneven 5th stretched card and omitting `NWI Homes`, `B.S. Tailor Advocate`, and `Shivi Business Solutions` from the detailed brief section). It now presents all **8 agency portfolio engagements** in an even `4 x 2` desktop grid (`grid-cols-1 md:grid-cols-2`) with verified local `.webp` UI screenshots, transparent challenge/strategy context, honest outcome status, internal service links, and prefilled `?service=` enquiry CTAs.

## 2. Verified 8 Case Studies & Asset Mapping
| # | Client / Brand | Preview Asset Path | Natural Size | Verified Delivered Scope |
|---|---|---|---|---|
| 1 | Navjyoti Steel (Divij Hardware) | `images/portfolio/navjyoti-steel/desktop-home.webp` | `1200x790` | E-commerce Development, Website Development, Social Media Management |
| 2 | The Plum Cottage | `images/portfolio/the-plum-cottage/desktop-home.webp` | `1200x790` | Website Development, Social Media Management |
| 3 | PIOR Beverages | `images/portfolio/pior-beverages/desktop-home.webp` | `1280x736` | Website Development, Social Media Management |
| 4 | Evans Healthcare India Pvt. Ltd. | `images/portfolio/evans-healthcare/desktop-home.webp` | `1280x608` | Website Development, Technical SEO Structure |
| 5 | Banjara Market Dwarka Sector 7 | `images/portfolio/anil-banjara-dwarka/screenshots/desktop-website-home.webp` | `1280x800` | Meta & Google Ads, Instagram Reels & SMM, Website Management |
| 6 | NWI Homes | `images/optimized/image_1.webp` | `1200x896` | Business Website Design, Responsive UI, Enquiry Funnel |
| 7 | B.S. Tailor Advocate | `images/optimized/image_2.webp` | `1200x896` | Website Development, Legal Content Structure, Contact Integration |
| 8 | Shivi Business Solutions | `images/optimized/image_3.webp` | `1200x896` | Business Website, Service Architecture, Consultation Forms |

## 3. Visual & Performance Verification
- Switching cards to `aspect-[16/10]` with `object-contain bg-white`, `loading="lazy"`, `decoding="async"`, and explicit `width`/`height` prevented cropping UI headlines (confirmed visually on `screenshots/portfolio-8cases-1440.png`).
- `verify_batch4_final.py` confirmed `count=8` and `allImgsLoaded=True`.
- Lighthouse on `04._portfolio` measured Mobile Perf **97**, Desktop Perf **100**, A11y **100**, BP **100**, SEO **100**, CLS **0**.
