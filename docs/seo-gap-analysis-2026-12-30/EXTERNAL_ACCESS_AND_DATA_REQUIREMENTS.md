# External Access, Accounts & Owner Inputs Required

Many competitive SEO barriers cannot be fixed or verified inside static repository files alone. Everything below is explicitly flagged **Not Verified / Pending Owner Access**.

---

## 1. External Tools & APIs Checked During Audit

| Tool / Integration | Checked Status (`2026-12-30`) | What Is Blocked Today | Action Needed From Owner |
|---|---|---|---|
| **Google Search Console (`gsc`)** | `tier: -1` (`google_auth.py` — no credentials; `domain-config.json` token empty) | Live index coverage, manual actions, real query impressions, clicks, CTR, average positions, sitemap crawl errors. | Attach custom domain, verify GSC ownership (DNS TXT), submit `sitemap.xml`, grant read/API access if desired. |
| **Google PageSpeed / CrUX API (`psi`, `crux`)** | `tier: -1` (`Not Verified`) | Real-user field Core Web Vitals (**INP**, field **LCP**, field **CLS**) over 28-day window. | Configure `GOOGLE_API_KEY` or check GSC Core Web Vitals report 28 days post-domain launch. |
| **Google Analytics 4 (`ga4`) & GTM** | Missing (`has_ga=False` on `01`–`07`) | Organic sessions, landing-page conversions (`tel:`, `wa.me`, form submits), AI referral traffic (`chatgpt`, `perplexity`). | Create GA4 property & GTM container; authorize snippet installation. |
| **Bing Webmaster Tools & IndexNow** | `tier: 0` (`backlinks_auth.py` — `BING_WEBMASTER_API_KEY` missing; `bingMsValidate` empty) | Bing/Copilot indexation, Bing link data, Search performance in ChatGPT/Copilot ecosystem. | Import property from GSC into Bing Webmaster Tools & verify `msvalidate.01`. |
| **Google Business Profile (GBP)** | Live pin exists (`iawi2pcXh889oA7TA` = `Bhaav Institute Digital Azadi`), dashboard unverified | Exact primary/secondary categories, Services tab, GBP Insights (calls/direction requests), live review count beyond static snapshot, and agency URL attachment. | Log into GBP Manager -> confirm entity structure (`Agency` vs `Institute`), attach custom URL, audit categories/reviews. |
| **Backlink & Keyword Suites (`Ahrefs` / `Semrush` / `DataForSEO`)** | Not connected (`Not Verified`) | Verified monthly keyword search volumes, keyword difficulty, competitor backlink profiles, anchor distribution, DR/DA scores. | Supply DataForSEO / Semrush / Ahrefs exports or API credentials if third-party competitive metrics are needed. |
| **Social / Directory Admin Access** | `search_web` found Gurugram `bhaav.co.in` & Institute profiles; Agency directories unverified | LinkedIn Company Page, Justdial, Sulekha, IndiaMART, Clutch, GoodFirms, YouTube (`@bhaavdigitalagency`), Apple Business Connect, Bing Places. | Claim/verify official profiles under consistent Paschim Vihar NAP and production domain URL. |

---

## 2. Owner Business Information Required Before Phase 2 Execution

1. **Confirmed Production Domain & Canonical Format:** Exact `https://` apex (`https://bhaavdigital.com` or `.in`) vs `www.` choice + Vercel Domains DNS configuration.
2. **Official Business Email & Lead Inbox:** Needed to replace WhatsApp-only form friction with real email/CRM notifications + public `mailto:` links on `01`–`07` and `legal/`.
3. **Brand & Entity Positioning Decision:** Explicit approval on how **Bhaav Digital Agency** separates itself cleanly from **Bhaav Institute Digital Azadi** (reviews, GBP listing, course keywords vs agency keywords) and differentiates from Gurugram's **bhaav.co.in**.
4. **Verified Leadership / Team Details (`02` About Us):** Founder(s) and key team member full names, designations, experience background, real photos, and LinkedIn URLs for credible E-E-A-T & `Person` schema.
5. **Verified Client Case Study Metrics (`04` Portfolio):** Authentic, permissioned performance numbers (e.g., traffic %, keyword rankings, ROAS, lead count, conversion lift, or delivery outcomes) and client quotes for `Navjyoti Steel`, `PIOR Beverages`, `Evans Healthcare`, `The Plum Cottage`, `NWI Homes`, `B.S. Tailor Advocate`, and `Banjara Market Dwarka`.
6. **Verified Agency Testimonials & Pricing Philosophy:** Genuine B2B agency client reviews (distinct from Institute student reviews) and confirmation of whether indicative starting retainer ranges or transparent package tiers can be published on commercial service pages.
7. **URL Migration Preference:** Approval to transition legacy `01._home_bhaav_digital_agency/code.html` paths to clean URLs (`/services/`, `/portfolio/`, `/contact/`) with `vercel.json` `301` redirects when cutting over to the custom domain.
