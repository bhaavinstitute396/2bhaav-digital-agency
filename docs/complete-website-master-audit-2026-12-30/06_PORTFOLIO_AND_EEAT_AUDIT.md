# 06 — Portfolio, Case Studies & E-E-A-T Credibility Audit

**Verified Files:** [04._portfolio_bhaav_digital_agency/code.html](../../04._portfolio_bhaav_digital_agency/code.html), [PortfolioGlassFoldersIsland.js](../../04._portfolio_bhaav_digital_agency/components/PortfolioGlassFoldersIsland.js), [02._about_us_bhaav_digital_agency/code.html](../../02._about_us_bhaav_digital_agency/code.html), [GoogleReviewsCarousel.js](../../01._home_bhaav_digital_agency/components/GoogleReviewsCarousel.js).

---

## 1. Portfolio Inventory & Client Consistency Audit (`04`)

Inspection confirms **`5` primary client projects** plus `3` secondary portfolio builds (`NWI Homes`, `B.S. Tailor Advocate`, `Shivi Business Solutions`) and `1` studio card (`Bhaav Institute & Studio`) across the 9 GlassFolders and `#client-case-briefs`:

| Client Project | Services Stated | Live External Link(s) in Code | Visual Assets on `04` | Quantified Metrics / Quotes Present? | Identity / Scope Consistency |
|---|---|---|---|---|---|
| **Navjyoti Steel (Divij Hardware)** | Website Dev, E-commerce Dev, Social Media Management | `https://navjyotisteel.com/` (`target="_blank" rel="noopener noreferrer"`) | Desktop UI + Brand Logo in GlassFolder | **No** (`Outcome Status: awaiting client sign-off`) | Clean (`Divij Hardware` sub-entity clearly noted) |
| **The Plum Cottage** | Website Dev, Social Media Management | `https://www.theplum.co.in/` | Desktop UI + Resort Brand Logo | **No** (`Outcome Status: awaiting client approval`) | Clean (`Mukteshwar` hospitality specified) |
| **PIOR Beverages** | Website Dev, Social Media Management | `https://piorbeverages.com/` | Real `desktop-home.webp` + `mobile-home.webp` | **No** (`Outcome Status: awaiting client verification`) | Clean (`FMCG & Beverages`) |
| **Evans Healthcare** | Website Dev (`India Pvt. Ltd.`) | `https://evanshealthcare.in/` | Real `desktop-home.webp` + `mobile-home.webp` | **No** (`Outcome Status: pending verified proof`) | Clean (**Note:** Grouped in same `#client-case-briefs` card as Banjara Market — should be split into two distinct `<article>` briefs!) |
| **Banjara Market Dwarka Sec 7 (Anil Banjara)** | Meta Ads, Google Ads, Social Media, Reels, GBP, Website | `https://sites.google.com/view/banjara-market-dwarka?usp=sharing`, `@anil_banjara_dwarka_sec_7` IG, GBP `share.google` link | Reel preview, ceramic/sculpture photos, mobile UI | **No** (`ad ROAS & footfall pending verified approval`) | Mixed branding across "Anil Banjara" vs "Banjara Market Dwarka Sector 7" — keep shop/owner naming consistent; also uses a Google Sites URL rather than a custom domain. |

*(Additional secondary cards: `NWI Homes`, `B.S. Tailor Advocate`, `Shivi Business Solutions` lack live outbound domain URLs (`null` / no site link) and detailed case briefs.)*

---

## 2. Agency vs. Institute Review Separation Audit (PASS — With Remaining Trust Gap)

- **Strict Separation Verified:** Across `01` Home (`L1880–L1962`), `02` About Us (`#agency-accountability` `L329–L447`), `GoogleReviewsCarousel.js` (`VERIFIED_GBP_REVIEWS` `12` quotes of `45`), and `llms.txt`, every mention of the **`5.0 ★ (45 Google Reviews)`** is explicitly labeled as **student/learner feedback for `Bhaav Institute Digital Azadi`** — ZERO Institute reviews are disguised as B2B agency client reviews, and `AggregateRating` is intentionally omitted from Agency `LocalBusiness` schema.
- **Resulting Agency Credibility Gap (`P1`):** Because Bhaav honors non-fabrication cleanly, **Bhaav Digital Agency currently has ZERO B2B client testimonials, ZERO quantified client growth numbers (traffic, leads, conversion rate, ROAS), and ZERO named founders/strategists anywhere on the website**.
- **Visual E-E-A-T Contradiction Spotted in Screenshots (`P1`):**
  - `02` About Us hero image (`02-about-1440.png`) displays a glass wall logo **`SYNERGY`**.
  - `03` Services hero laptop screen (`03-services-1440.png`) displays **`VERTEX DIGITAL`**.
  - `05` Podcast Studio hero neon wall (`05-podcast-1440.png`) displays **`SOUNDWAVE STUDIOS`**.
  Replacing those 3 images with real photographs from `396 Bhera Enclave` is essential for authentic human E-E-A-T.

---

## 3. Per-Client Missing-Information Checklist (Owner Verification Required)

For each of `Navjyoti Steel`, `The Plum Cottage`, `PIOR Beverages`, `Evans Healthcare`, and `Banjara Market Dwarka Sec 7`, collect ONLY verified owner-approved items:
1. Engagement start/end dates & exact ad/SEO/dev channels handled.
2. Specific pre-project baseline challenge (e.g., manual WhatsApp orders, slow mobile catalog, zero Google Ads tracking).
3. Verifiable outcome metric from GSC/GA4/Meta/Google Ads screenshots (or qualitative delivery milestone if metrics are confidential).
4. Signed 2-sentence client quote with client name, role, and permission to publish brand logo/screenshots/numbers (plus splitting `Evans Healthcare` and `Banjara Market Dwarka` into 2 standalone `<article>` briefs on `04`).
