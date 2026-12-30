# What Is Still Missing or Incomplete — Gap Register

This document isolates every item that is **not completed, blocked on external accounts/domain, or structurally missing** relative to what top-ranking Delhi NCR agencies have in production.

---

## 1. Domain, Indexing & Webmaster Foundations (`P0 — Launch Blockers`)

1. **No Custom Production Domain Attached:** Website runs only on Vercel preview host `https://2bhaav-digital-agency.vercel.app/` (`domain-config.json` `"productionDomain"` is empty `""`).
2. **Zero Active Canonical Tags or `og:url`:** Verified `canonical=0` and `og:url=0` on all 7 primary pages, `legal/*.html`, and `404.html`. Search engines have no declared canonical origin.
3. **Placeholder XML Sitemap & Commented `robots.txt` Sitemap:** `sitemap.xml` uses `https://REPLACE-WITH-PRODUCTION-DOMAIN/...`; `robots.txt` has `# Sitemap:` commented out. Neither Search Console nor Bing can ingest a live sitemap yet.
4. **Google Search Console & Bing Webmaster Tools Unverified (`Not Verified`):** `google_auth.py` returns `tier: -1` (no credentials); `domain-config.json` has blank `googleSiteVerification` and `bingMsValidate`; `backlinks_auth.py` returns `tier: 0` (no Bing API key).
5. **Client-Side Root Redirect (`index.html`):** Visiting `/` triggers an HTTP refresh (`content="0; url=01._home_bhaav_digital_agency/code.html"`) + `window.location.replace(...)` instead of serving the homepage directly at the root `/` URL. Root equity and clean URL memorability suffer.
6. **Legacy Folder & Filename URLs (`url-underscores`):** Live URLs remain `/01._home_bhaav_digital_agency/code.html` .. `/07._contact_us_bhaav_digital_agency/code.html` (`vercel.json` sets `cleanUrls: false`).

## 2. Measurement, Analytics & Lead Capture (`P0`)

7. **Zero Analytics & Conversion Tracking:** Verified `has_ga=False` across all pages and `LeadFormHandler.js` — no GA4 (`G-...`), no Google Tag Manager, no Meta Pixel (`fbq`), and no event tracking on `tel:` (`19` links), `wa.me` (`9` links), or form briefs (`3` forms).
8. **WhatsApp-Only Form Handoff & Zero Email Contact (`mailto=0`):** `LeadFormHandler.js` constructs a `wa.me/919266347226?text=...` URL and copy-text box without sending leads to a backend inbox, CRM, or database (`"No enquiry data is stored in a remote database on this static site"`). Zero `mailto:` links exist anywhere on the site. Desktop/B2B prospects without active WhatsApp Web experience friction and dropped enquiries.

## 3. Search Intent Architecture & Content Depth (`P0 / P1`)

9. **Missing Dedicated Commercial Service Landing Pages:** `50` distinct approved services sit on one long page (`03._services_bhaav_digital_agency/code.html`). High-intent keywords from the `690`-keyword bank (`"SEO company in Delhi"`, `"website development company in Delhi"`, `"e-commerce website development Delhi"`, `"Google Ads agency Delhi"`, `"WhatsApp Business API provider"`, `"AI calling agent"`) lack dedicated URLs, unique titles, H1s, process breakdowns, pricing context, and focused proof.
10. **Zero Blog / Informational Content Hub:** `0` `Article`/`BlogPosting` pages, `0` `/blog/` routes, and `0` answer-engine guides covering the `20` AEO questions or commercial evaluation queries.
11. **Thin & Non-Quantified Portfolio Case Studies (`04`):** `04` Portfolio displays screenshots and outbound client links (`navjyotisteel.com`, `theplum.co.in`, `piorbeverages.com`, `evanshealthcare.in`), plus `643` words total, with **zero quantified results** (`%` traffic gain, lead volume, ROAS, CAC, before/after UX metrics).

## 4. Trust, E-E-A-T & Entity Disambiguation (`P0 / P1`)

12. **Critical Off-Site Brand / Entity Collision:** Public `search_web` queries for `"Bhaav Digital"` / `"Bhaav Digital Agency"` predominantly surface an unrelated established Gurugram healthcare/digital agency (`bhaav.co.in`, founded ~2016, 50–200 employees) OR `Bhaav Institute Digital Azadi` (`digitalazadi.com`, training franchise at the same Paschim Vihar address).
13. **Zero Named Founders / Leadership Bios / `Person` Schema (`02`):** `02._about_us_bhaav_digital_agency/code.html` contains zero named team members, founder bio, experience years, certifications, or `Person` structured data (`Person=False`).
14. **Zero Agency-Client Reviews (Institute Reviews Only):** `GoogleReviewsCarousel.js` and `02` display `5.0 rating | 45 reviews` explicitly attributed to **`Bhaav Institute Digital Azadi`** (students/learners), not B2B digital agency retainer clients.

## 5. Off-Page Authority, Local GBP & Field CWV (`P0 / P1`)

15. **Missing Verified Off-Site Directory Citations & Agency Backlinks:** Public search showed zero verified `Bhaav Digital Agency` profiles on LinkedIn Company Pages (distinct from `bhaav.co.in`), Clutch, GoodFirms, Justdial (agency category), Sulekha, IndiaMART, or Bing Places (`Not Verified` via backlink APIs).
16. **GBP Category, Website URL & Review Separation Pending Owner Access:** Google Business Profile (`https://maps.app.goo.gl/iawi2pcXh889oA7TA`) is named `Bhaav Institute Digital Azadi`, lacks the final custom agency URL, and cannot be audited for primary/secondary categories or Insights without owner login.
17. **Real-User CrUX `INP` / `LCP` / Live GSC Performance Unverified:** Only synthetic local/staging Lighthouse lab metrics exist; zero live Google Search Console query data or Chrome UX Report field metrics exist (`Not Verified`).

## 6. Low-Priority Polish (`P2 / P3`)

18. **Generic Legacy Asset Filenames:** `01`–`06` still use `images/optimized/image_1.webp`–`image_6.webp` instead of semantic keyword-rich filenames.
19. **Advanced Schema Extensions Not Yet Added:** Competitor `Mayank Digital Labs` uses `OfferCatalog` + `SpeakableSpecification`; Bhaav's `Organization` `sameAs` array only links the Maps pin and Instagram handle rather than a full verified entity graph.
20. **CSP `'unsafe-inline'` Directive:** Necessary while inline JSON-LD/config scripts exist, but flagged `Low` (`csp-weak`) by `transport_check.py`.
