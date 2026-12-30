# 04 — Keyword Bank, Google Ranking & Dedicated Service Page Gap Analysis

**Verified Data Sources:** Parsed all `690` rows of `media_1798280398505_702f0bbb.xlsx` (`Keyword Bank` + `Implementation Guide`) and cross-checked against [KEYWORD_TO_URL_MAPPING.csv](../seo-growth-project-2026-12-30/KEYWORD_TO_URL_MAPPING.csv) and all `21` indexable URLs on disk.

---

## 1. Honest Verification of Keyword Workbook & Metrics

- **`media_1798280398505_702f0bbb.xlsx` Contents Confirmed:**
  - Exact **`690` keyword rows** across **`16` categories**: **`610` Agency/Service keywords** + **`80` Institute/Course keywords** (`Digital Marketing Institute & Courses`: `50`; `Course Long-tail & Questions`: `30`).
  - As confirmed in Sheet 2 (`Implementation Guide`) and in live tool status (`google_auth.py: tier -1`, `DataForSEO` absent), **exact monthly search volume, keyword difficulty (KD), and live SERP rankings are `Not Verified`** — zero numbers are invented here.

---

## 2. Keyword Group Coverage, Content Readiness & Cannibalization Matrix

| Keyword Group (`Row Count`) | Primary Intent | Mapped Page on Staging | Current Content Coverage | Missing Content / Coverage Gap | Cannibalization Risk | Priority |
|---|---|---|---|---|---|---|
| **Digital Marketing Agency + Local Agency (`50` + `67` = `117`)** | Commercial / Local | `01` Home (`1,658w`), `07` Contact (`539w`), `/blog/how-to-choose-...` (`548w`) | Well positioned on `01` & `07` copy/FAQs (`Paschim Vihar`, `West Delhi`, `Dwarka`, `Janakpuri`, `Rohini`, `Pitampura`). | No live domain authority, no named leadership/E-E-A-T proof, no client reviews, off-site collision with `bhaav.co.in`. | **Low-Medium** (keep agency terms clear of `Institute`) | **P0** |
| **SEO Services + Local SEO/GEO (`50` + ~`24` Local SEO = `74`)** | Commercial / Local | `/seo-services-delhi/` (`705w`), `/blog/seo-vs-geo-2027/` (`693w`), `/blog/local-seo-...` (`376w`) | Dedicated pillar URL exists on staging with `OfferCatalog` schema and clean H1/Title. | `705w` pillar + `376w` Local SEO guide need expansion (`1,200–1,800+` words), audit deliverables sample, & real client ranking proof; unlinked from `01` Home main body. | **Low** (`03` cards link cleanly to `/seo-services-delhi/`) | **P0** |
| **Website Development (`50` + ~`21` Local Web = `71`)** | Commercial / Local | `/website-development/` (`500w`), `/blog/website-development-cost-delhi/` (`524w`), `/blog/why-business-website-...` (`398w`) | Staging URL exists covering business sites, Shopify, WooCommerce, redesigns, and web apps. | `500w` tries to cover BOTH Website Dev & E-commerce (`29` keywords); needs split or `1,500+` word depth, architecture/tech-stack tables, & quantified portfolio links. | **Medium** (splits authority with E-commerce queries inside one page) | **P0** |
| **E-commerce Development (`29` + ~`12` Local E-com = `41`)** | Commercial / Local | **MISSING Dedicated URL** (currently bundled into `/website-development/` + `/blog/shopify-vs-woocommerce-...` `416w`) | Single H2 subsection & FAQ inside `/website-development/`. | **Missing Dedicated Service Landing Page (`/ecommerce-development/` or `/ecommerce-development-delhi/`):** High-intent queries (`"Shopify website development"`, `"WooCommerce store design"`, `"ecommerce website developer in Delhi"`) lack a focused landing URL. | **Medium** (Shopify vs WooCommerce commercial vs blog query overlap must stay clean) | **P1** |
| **Google Ads + Meta Ads + Local Ads (`30` + `30` + `20` = `80`)** | Commercial / Local | `/google-meta-ads-agency-delhi/` (`498w`), `/blog/google-ads-vs-meta-ads-...` (`443w`) | Clean URL and clear Search vs Social framing. | Only `498` words (`<500w`); lacks transparent campaign KPI frameworks, tracking readiness (`GA4`/`CAPI`/`GTM`), & verifiable campaign case results; also evaluate whether Google Ads and Meta Ads deserve sub-anchors or expanded sections. | **Low** | **P0** |
| **AI & WhatsApp Automation + Local AI (`50` + `18` = `68`)** | Commercial / Local | `/ai-automation/` (`466w`), `/blog/whatsapp-business-automation-...` (`418w`) | Strong strategic differentiator page; linked from `01` Home main body + `03`. | Thin `466w` copy lacks workflow architecture diagrams, Meta Cloud API vs WABA cost clarity, real-estate/healthcare/e-commerce use-case tabs, & interactive demo/form. | **Low** | **P0** |
| **Social Media Management + Local SMM (`50` + `16` = `66`)** | Commercial / Local | `/social-media-marketing-delhi/` (`362w`), `05` Podcast Studio (`804w`) | Dedicated route exists on staging. | **Thinnest service pillar (`362` words):** lacks monthly deliverable cadence, Reels workflow visuals, creative samples, or client growth metrics. | **Low-Medium** (coordinate Reels links cleanly with `05`) | **P1** |
| **Video Production & Creative (`50` + `12` Video + `23` Creative)** | Commercial | `05` Podcast Studio (`804w`), `03#creative-branding` (`2,437w` hub) | `05` strongly targets podcast/video production (`VideoObject` needs `uploadDate`). | Branding & Creative (`23` keywords) stays appropriately bundled inside `03` until real brand-identity portfolio case metrics justify a dedicated hub. | **Low** | **P2** |
| **GST & Business Services (`20` + `8` Local = `28`)** | Commercial / Local | `06._gst_business_services/code.html` (`797w`) | Layout bugs fixed (`7:5` desktop grid verified cleanly); strong FAQ + preselect form. | Needs verified practitioner credentials / transparent onboarding timelines / pricing guide if applicable. | **Low** | **P1** |
| **Industry-Specific (`30`)** | Commercial / Vertical | `#smart-industry-discovery` JS tabs on `01`, `#client-case-briefs` on `04` | Client-side interactive explorer works visually on `01`. | Zero indexable standalone vertical pages yet (hold off creating thin industry pages until client metrics for each vertical exist to prevent doorway risk). | **High if thin doorway pages created prematurely** | **P2** |
| **Question-Based / AEO (`20`)** | Informational | `/blog/` (`8` guides) + `<details>` FAQs | Direct match on core questions. | Blog guides are currently `376`–`693` words; expand top commercial/AEO guides to `1,000–1,500+` words. | **Low** | **P1** |
| **Institute / Courses (`80`)** | Informational / Edu | **Excluded from Agency** (served off-site on `digitalazadi.com`) | Zero course pages on Bhaav Agency site; `02` explains separation clearly. | Maintain strict domain/GBP separation so agency SERP intent never mixes with student course queries. | **Controlled** | **Guardrail** |

---

## 3. Verdict on Dedicated Service Landing Pages (5 Requested Pillars)

- **4 of 5 High-Intent Pillars Already Built on Staging (Require Content Expansion & Conversion Forms):**
  1. `/seo-services-delhi/` (`705` words -> expand to `1,200+`)
  2. `/website-development/` (`500` words -> expand to `1,200+`)
  3. `/google-meta-ads-agency-delhi/` (`498` words -> expand to `1,200+`)
  4. `/ai-automation/` (`466` words -> expand to `1,200+`)
  *(Plus `/social-media-marketing-delhi/` built at `362` words -> expand to `1,000+`.)*
- **5th Recommended Pillar Still Missing Its Own URL — E-commerce Development (`/ecommerce-development/`):**
  With `29` dedicated E-commerce keywords + `12` Delhi E-commerce local keywords in the spreadsheet (`41` total) AND verified Shopify/WooCommerce/Navjyoti portfolio proof, **creating a dedicated `/ecommerce-development/` landing page is justified by distinct buyer search intent** (payment gateways, shipping rules, Shopify vs WooCommerce architecture) rather than bundling it permanently inside general website development.
- **Keep All 50 Approved Services Without Thin Doorway Pages:** Preserve `03` as the clean 50-service directory; do NOT generate 50 thin service subpages.
