# 05 — Blog & Content Marketing Audit

**Files Verified:** [blog/index.html](../../blog/index.html) + all `8` `/blog/<slug>/index.html` directories + [shared/growth-pages.css](../../shared/growth-pages.css).

---

## 1. Current Infrastructure Status (What Exists vs. What Is Missing)

Contrary to earlier pre-expansion reports (`WHAT_IS_STILL_MISSING.md`), **the `/blog/` hub and all `8` English starter guides ALREADY EXIST on local staging**:
- Interactive topic filtering on `/blog/` (`All Topics (8)`, `SEO & GEO`, `Digital Marketing`, `Google & Meta Ads`, `Website & E-commerce Development`, `AI & Business Automation`, `GST & Business Services`).
- Clean editorial CSS (`.bhaav-answer-box`, responsive `.bhaav-table-wrap`), valid `BlogPosting` + `BreadcrumbList` + `FAQPage` JSON-LD, sticky `73px` navbar, zero console errors, `99` mobile Lighthouse on sampled post.

**However, `6` significant content, E-E-A-T, and discovery gaps remain before the blog can drive competitive non-branded rankings:**

| Audit Check | Verified Reality Today | Gap & Impact |
|---|---|---|
| **Word Depth Across All `8` Articles** | Measured via `page_checks.py`: `seo-vs-geo-2027` (`693w`), `how-to-choose-...` (`548w`), `website-development-cost-delhi` (`524w`), `google-ads-vs-meta-ads` (`443w`), `whatsapp-business-automation` (`418w`), `shopify-vs-woocommerce` (`416w`), `why-business-website-not-generating-enquiries` (`398w`), `local-seo-delhi-ncr-guide` (`376w`). | **`7` of `8` articles are under `550` words** (`local-seo-delhi-ncr-guide` is only `376` words). Competitive "vs", "cost in Delhi", and "how-to" topics typically require `1,200–2,000+` words with worked examples, local checklists, and transparent nuance to win Page 1 & AI citations. |
| **Author Identity & `Person` Schema** | Every article uses `{"@type": "Organization", "name": "Bhaav Digital Agency Editorial Team"}`. | Zero named human authors, practitioner bios, headshots, credentials, or `sameAs` links — weakens E-E-A-T *"Experience & Expertise"* on YMYL-adjacent business cost/ad spend/GST topics. |
| **Internal Linking & Top-Nav Discovery** | `blog/` is omitted from `01` Home main body, omitted from desktop `.nimbus-nav`, and omitted from `#mobile-menu` on `01`–`05` and `07`. Also desktop `.nimbus-nav` highlights **`Home`** (`data-active-index="0"`) while browsing `/blog/`. | Blog sits semi-orphaned in the footer only on 6/7 core pages; loses internal PageRank flow from Home (`1,658w`) and creates navbar active-state confusion. |
| **Article Visuals & Unique OG Previews** | Zero in-article diagrams, flowcharts, screenshots, or real Bhaav client screenshots (`Navjyoti`, `Plum Cottage`); all 9 `/blog/` URLs share generic `01`'s `og-home.jpg`. | Zero custom social sharing visuals or original process diagrams for visual engagement & image search. |
| **Commercial Content Gap (`GST` & `AI` Guides)** | Zero standalone guides in `/blog/` covering **GST Registration/Return Filing pitfalls** (linked cleanly to `06`) or **AI Calling Agents / CRM Automation ROI**. | Missed organic funnel for `06` GST Services & `/ai-automation/`. |
| **Content Duplication / Thin Risk** | Short summary tables + 4 bullets per section make some articles read like concise outlines rather than deep first-hand playbooks. | Risk of failing Google's *Helpful Content / Information Gain* bar once indexed alongside deep Delhi competitors. |

---

## 2. Article-by-Article Inspection Scorecard

| Article URL | Words (`page_checks`) | Schema Present | Target Service Funnel Link | Recommended Upgrade Before/After Launch |
|---|---|---|---|---|
| `/blog/seo-vs-geo-2027/` | `693` | `BlogPosting`, `FAQPage` | `/seo-services-delhi/` | Strongest starter; add real Bhaav `robots.txt` / JSON-LD examples + named author (`Target: 1,400w`). |
| `/blog/how-to-choose-digital-marketing-agency-delhi/` | `548` | `BlogPosting`, `FAQPage` | `07` Contact / `03` Services | Add downloadable RFP checklist + contract red flags (`Target: 1,300w`). |
| `/blog/website-development-cost-delhi/` | `524` | `BlogPosting`, `FAQPage` | `/website-development/` | Expand scope-by-tier cost breakdowns + timeline & ongoing maintenance realities (`Target: 1,400w`). |
| `/blog/google-ads-vs-meta-ads-lead-generation/` | `443` | `BlogPosting`, `FAQPage` | `/google-meta-ads-agency-delhi/` | Add Indian SME industry selection matrix (Clinics, Real Estate, B2B, Retail) + budget testing logic (`Target: 1,300w`). |
| `/blog/whatsapp-business-automation-small-business/` | `418` | `BlogPosting`, `FAQPage` | `/ai-automation/` | Add real Meta Cloud API workflow diagram + Opt-in compliance rules + lead routing flow (`Target: 1,200w`). |
| `/blog/shopify-vs-woocommerce-ecommerce/` | `416` | `BlogPosting`, `FAQPage` | `/website-development/` (or future `/ecommerce-development/`) | Add Razorpay/Shiprocket integration, INR fee comparison & B2B vs D2C decision tree (`Target: 1,300w`). |
| `/blog/why-business-website-not-generating-enquiries/` | `398` | `BlogPosting`, `FAQPage` | `/website-development/`, `07` Contact | Expand with UX/speed/WhatsApp handoff diagnostic checklist (`Target: 1,100w`). |
| `/blog/local-seo-delhi-ncr-guide/` | `376` | `BlogPosting`, `FAQPage` | `/seo-services-delhi/` | Currently **thinnest post (`376w`)** — add Paschim Vihar/West Delhi GBP checklist, NAP examples, review policy & Maps workflow (`Target: 1,500w`). |
