# Prioritized 90-Day SEO, GEO, Local & Conversion Roadmap

This roadmap separates **immediate launch/technical unlocking** (`Days 1–7`) from **commercial architecture & local authority** (`Days 8–30`), **topical expansion & E-E-A-T proof** (`Days 31–60`), and **compounding acquisition & measurement** (`Days 61–90`).

---

## Phase 1: Days 1–7 — Production Domain, Indexing & Tracking Cutover (`P0`)

- **Goal:** Move off staging (`2bhaav-digital-agency.vercel.app`) onto a live canonical custom domain with verified tracking and Webmaster access.
- **Tasks:**
  1. Finalize and attach custom domain in Vercel (`apex` <-> `www` `301` redirect with clean TLS).
  2. Fix root `/` delivery so homepage serves directly at `/` instead of `index.html` client meta/JS redirect (`301` redirect legacy `01._.../code.html` path if clean URLs adopted simultaneously).
  3. Populate `domain-config.json` and run `node scripts/apply-domain.mjs --domain https://YOURDOMAIN.com` -> injects `<link rel="canonical">`, `og:url`, absolute `og:image`, live `sitemap.xml`, `robots.txt` `Sitemap:`, and full `llms.txt` URLs.
  4. Verify **Google Search Console** (DNS TXT preferred) & **Bing Webmaster Tools** (plus **IndexNow**); submit `sitemap.xml` and inspect core URLs.
  5. Install **GA4 via Google Tag Manager** with custom events on `tel:`, `wa.me`, header CTA, and `LeadFormHandler.js` valid submissions (`generate_lead`).
  6. Add **email/CRM form backend delivery** (e.g., Vercel Serverless Function + Resend/SMTP) + verified official `mailto:` address so WhatsApp is not a single point of failure.
  7. Update live website URL on Google Business Profile (`https://maps.app.goo.gl/iawi2pcXh889oA7TA`) with UTM parameters (`?utm_source=gbp&utm_medium=organic`).

---

## Phase 2: Days 8–30 — Commercial Architecture, Entity Disambiguation & Citations (`P0 / P1`)

- **Goal:** Stop cramming 610 agency keywords onto 7 broad URLs and resolve the `bhaav.co.in` / `digitalazadi.com` entity overlap.
- **Tasks:**
  1. **Clean URL Refactor (if adopting clean slugs):** Migrate `02._...`–`07._...` to `/about/`, `/services/`, `/portfolio/`, `/podcast-studio/`, `/gst-services/`, `/contact/` with exact `301` rules in `vercel.json`.
  2. **Launch Top 4 High-Intent Commercial Service Pages** (`1,200–1,800+` words each, `Service` + `OfferCatalog` + FAQ + Process + CTA):
     - `/services/seo-services-delhi/` (covering local SEO, technical SEO, GEO — targeting the 50 SEO keywords)
     - `/services/website-ecommerce-development-delhi/` (custom web + Shopify/WooCommerce — targeting 79 web/ecom keywords)
     - `/services/google-meta-ads-agency-delhi/` (performance PPC + lead gen — targeting 60 Google/Meta Ads keywords)
     - `/services/ai-whatsapp-automation/` (WhatsApp Business API + AI calling agents — targeting 50 high-margin automation keywords)
  3. **E-E-A-T Upgrade on About Us (`02`):** Add named Founder & leadership bios, headshots, credentials, real Delhi agency story, and valid `Person` schema.
  4. **Tier-1 Directory & Entity Sprint:** Create/claim consistent `Bhaav Digital Agency (Paschim Vihar, New Delhi)` profiles on **LinkedIn Company Page**, **Justdial**, **Sulekha**, **IndiaMART**, **Clutch**, **GoodFirms**, **Bing Places**, and **Apple Business Connect**; add verified profile URLs into `Organization.sameAs`.
  5. **GBP Disambiguation & Optimization:** With owner access, audit primary/secondary GBP categories (`Marketing agency`, `Website designer`, `Video production service`), add itemized GBP Services, and decide whether an independent Agency GBP or co-structured single GBP complies best with Google guidelines.

---

## Phase 3: Days 31–60 — Proof, Topical Authority Blog & Local Differentiation (`P1 / P2`)

- **Goal:** Close the content & proof gap against `Techmagnate`, `PageTraffic`, and `WeBeeSocial`.
- **Tasks:**
  1. **Quantified Case Studies on Portfolio (`04`):** Upgrade `Navjyoti Steel`, `PIOR Beverages`, `Evans Healthcare`, `The Plum Cottage`, `NWI Homes`, and `Banjara Market Dwarka` with real verified metrics (Problem -> Execution -> Outcome + client quote).
  2. **Agency Client Review Campaign:** Collect `10–15` new **service-client** Google & Clutch reviews explicitly referencing SEO, website design, ads, podcast shoots, or GST support in Paschim Vihar / West Delhi.
  3. **Launch `/blog/` Content Hub (First 6 Pillar/Cluster Articles with `BlogPosting` + `Person` schema):**
     - Cost & scope guide: *Digital Marketing Agency Pricing & Retainers in Delhi NCR (SME Breakdown)*
     - *SEO vs. Google Ads vs. Meta Ads: Which Channel Should West Delhi Businesses Prioritize?*
     - *WhatsApp Business API & AI Calling Agents for Indian SMEs: Practical Use Cases*
     - *Complete GST Registration & MSME Udyam Checklist for New Delhi Businesses*
     - *How B2B & Clinic Websites Rank in Paschim Vihar & West Delhi Local Map Pack*
     - *Studio Podcast & Short-Form Reels Production Workflow for Delhi Founders*
  4. **Schema Polish:** Add itemized `OfferCatalog` & `SpeakableSpecification` across primary service pillars; clean up legacy `image_1`–`image_6` filenames when modifying pages.

---

## Phase 4: Days 61–90 — Scale, Digital PR, Backlinks & GSC/CrUX Optimization (`P1 / P2`)

- **Goal:** Turn initial indexing into Page-1 movement and qualified inbound pipeline.
- **Tasks:**
  1. **First Real Data Audit (GSC + GA4 + CrUX):** Analyze top queries ranked positions `8–25`, CTR gaps (optimize titles/descriptions based on real GSC impressions), and CrUX real-user `INP`/`LCP`/`CLS` telemetry (`PageSpeed API`).
  2. **Local & Industry Outreach Backlinks:**
     - Publish podcast guest episode summaries on `/blog/` or `/podcast-studio/` so Delhi founders link back to their episode.
     - Request editorial partner/case-study links from live client sites and Paschim Vihar / West Delhi business associations.
     - Publish 1 original link-magnet benchmark (e.g., *2027 West Delhi & NCR SME Digital Growth Benchmark* or an interactive GST/Marketing ROI calculator).
  3. **Expand Dedicated Industry / Remaining Service Pages (`Stage 2`):** Add vertical landing pages for top converting sectors (`Healthcare/Clinics`, `Real Estate/Interiors`, `B2B Manufacturing/Steel`, `D2C/E-commerce`) plus `Social Media Management` and `Corporate Video Production`.
  4. **AI Citation & GEO Re-Audit:** Test ChatGPT Search, Perplexity, and Google AI Overviews on branded & non-branded Delhi queries; double down on topics showing impressions and GA4 AI referral visits.
