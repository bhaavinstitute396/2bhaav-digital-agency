# Service Landing Page Architecture

**Skills Applied:** `seo-sxo`, `seo-page`, `seo-schema`, `seo-content`, `seo-local`  
**Status Label:** **IMPLEMENTED – NEEDS APPROVAL** (Live on local staging pending visual/browser QA verification and domain cutover)

---

## 1. Strategic Architecture Shift

Rather than diluting 610 agency keywords across one monolithic 50-card page (`03._services_bhaav_digital_agency/code.html`), `03` now acts as the **Master Service Directory & Internal Linking Hub** (retaining 100% of the 50 approved `<h3>` services intact), branching cleanly into **7 dedicated commercial topic pillars** (5 newly built + 2 strengthened existing verticals):

| Pillar Service Page | Actual File / URL | Primary Commercial Scope | Existing 50-Service Linkages | Status |
|---|---|---|---|---|
| **SEO & GEO Services Delhi** | [seo-services-delhi/index.html](../../seo-services-delhi/index.html) (`/seo-services-delhi/`) | Technical SEO, Local SEO, GBP, SEO Audits, GEO, AI Search Visibility, Migration SEO | Category 01 (`SEO`, `GEO`) + Home/Portfolio SEO proof | **IMPLEMENTED – NEEDS APPROVAL** |
| **Website & E-commerce Development** | [website-development/index.html](../../website-development/index.html) (`/website-development/`) | Business websites, Shopify, WooCommerce, WordPress/Strapi, Redesign, Web Apps | Categories 02 & 08 (`Web/App` & `E-commerce/Migration`) | **IMPLEMENTED – NEEDS APPROVAL** |
| **Google & Meta Ads Agency Delhi** | [google-meta-ads-agency-delhi/index.html](../../google-meta-ads-agency-delhi/index.html) (`/google-meta-ads-agency-delhi/`) | Google Search Ads, Meta (FB & IG) Ads, YouTube Ads, Shopping Feeds, Account Audits | Category 01 (`Google Ads`, `Meta Ads`, `YouTube Ads`, `Lead Generation`) | **IMPLEMENTED – NEEDS APPROVAL** |
| **AI & WhatsApp Automation** | [ai-automation/index.html](../../ai-automation/index.html) (`/ai-automation/`) | WhatsApp Business API, AI Calling Agents, Chatbots, CRM Lead Management, Process Automation | Category 05 (`AI & Business Automation` — 6 services) | **IMPLEMENTED – NEEDS APPROVAL** |
| **Social Media Marketing Delhi** *(Phase 1.2 E opportunity)* | [social-media-marketing-delhi/index.html](../../social-media-marketing-delhi/index.html) (`/social-media-marketing-delhi/`) | Monthly calendars, Instagram Reels growth, creative carousels, LinkedIn positioning | Category 01 (`Social Media Management`) + Category 03 creatives + Studio Reels | **IMPLEMENTED – NEEDS APPROVAL** |
| **Bhaav Podcast Studio & Video** | [05._bhaav_podcast_studio/code.html](../../05._bhaav_podcast_studio/code.html) | 4K Multi-cam podcasts, corporate shoots, Reels production | Categories 04 & 07 | **COMPLETED AND VERIFIED** |
| **GST & Business Services** | [06._gst_business_services/code.html](../../06._gst_business_services/code.html) | GST Registration, Return Filing, Notices, ITR, Company & MSME Udyam | Category 06 | **COMPLETED AND VERIFIED** |

---

## 2. Internal Linking & Navigation Decisions

- **Navbar Preservation (`LiquidNavbarMount.js`):** Preserved the exact 7-link top Liquid Glass navigation pill (`Home` through `Contact Us`) and `72px` header height with `data-active-index="2"` highlighting `Services` across all 5 service pillar pages—avoiding nav crowding, height changes, or CLS regressions.
- **Hub Integration (`03._services_bhaav_digital_agency/code.html`):** Added a top *"Deep-Dive Guides"* pill bar + per-category right-aligned links (`#digital-marketing`, `#web-app-development`, `#ai-ml-automation`, `#ecommerce-platform-development`) while leaving all 50 `<h3>` service cards untouched.
- **Site-Wide Footer Equity (`01`–`07` + new pages):** Updated `Our Services` in the shared footer across all pages to link straight to `/seo-services-delhi/`, `/website-development/`, `/social-media-marketing-delhi/`, `/google-meta-ads-agency-delhi/`, `/ai-automation/`, `05`, and `06`, plus `Blog & Guides` (`/blog/`) in `Quick Links`.
- **Duplicate Prevention Check:** Evaluated Creative Design/Branding (`23` keywords) and Industry vertical landing pages (`30` keywords) — kept bundled under `03#creative-branding` and `04` Portfolio case briefs for now to avoid thin pages until verified sector case metrics arrive.
