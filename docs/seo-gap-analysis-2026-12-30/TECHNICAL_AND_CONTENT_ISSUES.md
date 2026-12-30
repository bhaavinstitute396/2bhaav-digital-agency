# Technical, Content, E-E-A-T & Conversion Issues Breakdown

Every issue below was verified directly in codebase files, `vercel.json`, Chrome runtime reports, and tool checks (`2026-12-30`).

---

## 1. Technical SEO & Infrastructure Issues

| Issue | Exact Location / Evidence | Severity | Real Fix Required |
|---|---|---|---|
| **No Custom Production Domain** | `domain-config.json` `"productionDomain": ""`; preview host `2bhaav-digital-agency.vercel.app` | **Critical** | Attach custom `.com`/`.in` domain on Vercel; run `scripts/apply-domain.mjs`. |
| **Zero `<link rel="canonical">` & `og:url`** | Verified `canonical=0`, `og:url=0` on `01`–`07`, `legal/*.html`, `404.html` | **Critical** | Automated via `scripts/apply-domain.mjs` once domain is set. |
| **Template `sitemap.xml` & Commented `robots.txt`** | `sitemap.xml` holds `REPLACE-WITH-PRODUCTION-DOMAIN`; `# Sitemap:` commented in `robots.txt` | **Critical** | Generate production URLs via `apply-domain.mjs`; submit to GSC & Bing. |
| **Root `/` Client-Side Redirect Instead of Direct Serve** | `index.html` lines 8–13 use `<meta http-equiv="refresh">` + `location.replace('01._home_bhaav_digital_agency/code.html')` | **High** | Serve homepage directly at `/` on production launch (or rewrite cleanly via Vercel routing) and `301`-redirect legacy URLs. |
| **Underscored Legacy Folder URLs (`url-underscores`)** | `01._home_bhaav_digital_agency/code.html` .. `07._...`; `vercel.json` `"cleanUrls": false` | **Medium-High** | Migrate to clean semantic paths (`/about/`, `/services/`, `/portfolio/`, `/podcast-studio/`, `/gst-services/`, `/contact/`) with `301` redirects from old folder paths. |
| **Weak CSP `'unsafe-inline'` & Preview `www` TLS** | `vercel.json` line 13 (`script-src 'self' 'unsafe-inline'`); `transport_check.py` `tls-sibling-not-covered` on `www.2bhaav...` | **Low** | Bind apex + `www` redirect cleanly in Vercel Domains; move inline JSON-LD/Tailwind config cleanly if strict nonce/hash CSP is required later. |
| **Field CWV (`INP` / `LCP`) Unknown** | Staging uses lab `TBT`; `google_auth.py` `tier: -1` (no CrUX field data) | **Medium** | Enable GSC & PageSpeed Insights field monitoring 28 days post-launch. |

---

## 2. Content, Keyword Architecture & Cannibalization Issues

| Issue | Exact Location / Evidence | Severity | Real Fix Required |
|---|---|---|---|
| **50 Services Consolidated on One Page (`03`)** | `03._services_bhaav_digital_agency/code.html` holds 50 `<h3>` entries (`2,384` words total -> ~`30–50` words per service) | **Critical** | Create standalone pillar landing pages for core revenue categories (`SEO Delhi`, `Web & E-commerce Dev`, `Google & Meta Ads`, `AI & WhatsApp Automation`) linking back to `03` hub. |
| **Zero Educational Blog / Topic Clusters** | `0` `/blog/` routes, `0` `BlogPosting` schemas, `0` how-to/cost/comparison guides | **High** | Build `/blog/` hub targeting high-intent Delhi SME questions (`cost`, `timelines`, `SEO vs Ads`, `GEO`, `GST checklist`). |
| **Generic Legacy Image Filenames (`image_1`–`image_6`)** | `01`–`06` reference `images/optimized/image_1.webp`–`image_6.webp` (`10+` refs on `01` & `04`) | **Low** | Rename gradually to descriptive asset slugs (keeping redirects/references synced) during new page builds. |
| **Industry Matrix Stuck Inside JS Island Only** | `#smart-industry-discovery` on `01` Home highlights 6+ industries inside UI tabs rather than crawlable industry pages (`30` industry keywords in Excel) | **Medium** | Create dedicated crawlable industry pages or deep static sections if targeting sector SEO (`Healthcare`, `Real Estate`, `B2B Manufacturing`, `D2C`). |

---

## 3. E-E-A-T, Trust & Credibility Issues

| Issue | Exact Location / Evidence | Severity | Real Fix Required |
|---|---|---|---|
| **Zero Quantified Case Studies on Portfolio (`04`)** | `04._portfolio_bhaav_digital_agency/code.html` (`643` words): displays thumbnails + external URLs (`navjyotisteel.com`, `theplum.co.in`, `piorbeverages.com`, `evanshealthcare.in`), zero outcome metrics (`ROAS`, leads, traffic) | **Critical** | Add verified Challenge -> Solution -> Quantified Outcome blocks and client testimonials per case study. |
| **Zero Named Leadership / Team Bios / `Person` Schema** | `02._about_us_bhaav_digital_agency/code.html`: `Person=False`; zero founder/specialist names, roles, headshots, or LinkedIn verification | **High** | Add real leadership/team section with credentials, headshots, `Person` schema, and `sameAs` LinkedIn links. |
| **Reviews Shown Are Institute Student Reviews, Not Agency Clients** | `GoogleReviewsCarousel.js` & `02` display `5.0 / 45` explicitly labeled `Bhaav Institute Digital Azadi` | **High** | Preserve honest attribution while proactively collecting **Bhaav Digital Agency** B2B client testimonials & video/text reviews. |
| **Entity Name Collision (`bhaav.co.in` Gurugram & `digitalazadi.com`)** | Public `search_web` returns `bhaav.co.in` (2016 Gurugram agency) & `digitalazadi.com` (training center) above Delhi agency identity | **Critical** | Reinforce `Paschim Vihar, New Delhi` branding, distinct domain, LinkedIn Company Page, Clutch, and updated `sameAs` graph. |

---

## 4. Analytics & Conversion Optimization (SXO) Issues

| Issue | Exact Location / Evidence | Severity | Real Fix Required |
|---|---|---|---|
| **Zero Analytics / Conversion Tracking Installed** | `has_ga=False` (`0` `gtag`/`GTM`/`fbq`/`dataLayer` references across `01`–`07` & `LeadFormHandler.js`) | **Critical** | Install GTM + GA4 (`generate_lead`, `whatsapp_click`, `phone_call_click`, CTA placement events) immediately upon domain deployment. |
| **WhatsApp-Only Form Submission & Zero Email Inbox** | `LeadFormHandler.js` creates `wa.me/919266347226?text=...` only (`"No enquiry data is stored in a remote database"`); `mailto=0` across entire site | **High** | Add server-side/API email/CRM lead delivery alongside WhatsApp handoff + verified business `mailto:` contact link so non-WhatsApp desktop visitors don't drop off. |
| **Podcast & GST Form Friction** | `05` (`podcast`) and `06` (`gst`) also rely exclusively on client-side WhatsApp prefill (`LeadFormHandler.js`) without booking confirmation email or calendar slot | **Medium** | Connect email confirmation / calendar callback or serverless form webhook. |
