# 15 — Owner Input & External Access Checklist (Actionable Execution Guide)

---

## Top 10 Most Important Pending Tasks (Ranked)

1. **Confirm Final Custom Production Domain & Configure Vercel DNS/HTTPS + Root `/` Rewrite** (`P0` — unblocks canonical URLs, `sitemap.xml`, `robots.txt`, GSC, Bing, citations, and production analytics).
2. **Verify Google Search Console & Bing Webmaster Tools (+ IndexNow) & Submit Live Sitemap** (`P0` — unblocks Google & ChatGPT/Copilot indexation and real keyword impression/query tracking).
3. **Add Serverless Enquiry Endpoint (`/api/enquiry`) + Official Business Email + `mailto:` Links** (`P0` — eliminates desktop WhatsApp-only lead drop-off).
4. **Resolve Off-Site Brand Collision (`bhaav.co.in`) & Optimize Google Business Profile** (`P0` — separates `Bhaav Digital Agency` in Paschim Vihar from Gurugram `bhaav.co.in` and `Bhaav Institute` training).
5. **Claim Top Free Indian & B2B Citations (`LinkedIn`, `Justdial`, `Bing Places`, `Apple Business Connect`, `IndiaMART`, `GoodFirms`, `Clutch`) & Wire JSON-LD `sameAs`** (`P0/P1`).
6. **Fix Shared `768px–1023px` Dual-Navbar Across All 21 Pages (`1024px` `lg` Breakpoint) + Drawer `Escape` Accessibility** (`P1` — ready immediately pre-domain).
7. **Fix Home (`01`) Mobile Lighthouse Performance Regression (`Median 79 -> 95+`) & Defer `bhaav-motion.js` Boot Contention** (`P1` — ready immediately pre-domain).
8. **Fix `.vercelignore` (`_backup_*/`), Circular Checkboxes (`05`, `07`), `05` `VideoObject` `uploadDate`, and Homepage `<main>` Internal Links** (`P1` — ready immediately pre-domain).
9. **Expand Thin Service Pillars & `/blog/` Guides (`362–548w -> 1,200+w`), Add Dedicated `/ecommerce-development/`, & Embed Forms/WhatsApp CTAs on Pillars** (`P1` — code/content ready pre-domain, metrics/author details owner-assisted).
10. **Collect Verified Client Case-Study Metrics/Quotes (`5` Clients), B2B Agency Google Reviews, & Real Paschim Vihar Office/Studio/Founder Photos** (`P1` — replaces `SYNERGY`/`VERTEX`/`SOUNDWAVE` AI visuals & Institute-only reviews).

---

## What Can Be Done Immediately Without Production Domain vs. What Must Wait vs. Owner Access

| Category | Exact Tasks |
|---|---|
| **Can Be Completed Immediately (Zero Domain / Zero External Logins Needed)** | • Fix `.vercelignore` (`_backup_*/`)<br>• Unify shared navbar breakpoint at `1024px` (`lg`) across all 21 HTML + CSS + JS + `Escape`/resize drawer fix + mobile drawer `Blog & Guides` link on `01`–`05`/`07`<br>• Fix `01` Home mobile video buffering/bootup (`P=79 -> 95+`) & defer `bhaav-motion.js` work<br>• Fix `05`/`07` square `.rounded` checkboxes & `07` field-level `aria-describedby` errors<br>• Add `05` `VideoObject` `uploadDate` (check YouTube publish date of `VQzWma6SGX4`), add root `/` rewrite config in `vercel.json`, link `5` pillars & `/blog/` from `01` Home `<main>`<br>• Expand thin `/social-media-marketing-delhi/`, `/ai-automation/`, `/google-meta-ads-agency-delhi/`, `/website-development/` + `/blog/` articles (`362–548w -> 1,200+w`), embed quick-enquiry/WhatsApp card on pillars, build `/ecommerce-development/`, split `Evans`/`Banjara` brief cards on `04` |
| **Must Wait for Confirmed Production Domain (`domain-config.json`)** | • Run `scripts/apply-domain.mjs` (injects `canonical`, `og:url`, absolute `og:image`, live `sitemap.xml`, `robots.txt` `Sitemap:`, `llms.txt` absolute URLs, `Organization.url`)<br>• Verify Vercel `www` <-> apex `301` redirect, TLS cert & CSP headers<br>• Submit live `sitemap.xml` to GSC & Bing/IndexNow<br>• Create external citations/backlinks (`LinkedIn`, `Justdial`, `IndiaMART`, `Clutch`, `GoodFirms`, `Bing Places`, `Apple Business Connect`)<br>• Launch GA4, GTM, Meta Pixel & live CrUX / GSC keyword tracking |
| **Requires Owner Input & External Account Logins** | 1. Confirmed custom domain (`https://...`) & Vercel DNS access<br>2. Official agency email address + Resend/SMTP API key (stored only in Vercel Env Vars)<br>3. Google Search Console, Bing Webmaster Tools, GA4 (`G-...`), GTM (`GTM-...`), Meta Pixel (`fbq`), Google Ads logins<br>4. Google Business Profile Manager login (`maps.app.goo.gl/iawi2pcXh889oA7TA`) & decision on Agency vs Institute listing separation<br>5. Indian mobile OTPs & GST/business KYC for `Justdial`, `IndiaMART`, `Sulekha`, `Clutch`, `GoodFirms`, `LinkedIn`, `Bing Places`, `Apple Business Connect`<br>6. Authentic real-world photos of Paschim Vihar office (`396 Bhera Enclave`), `Bhaav Podcast Studio`, and leadership portraits + names/roles/bios for `Person` schema<br>7. Client-approved metrics, quotes & permissions for `Navjyoti Steel`, `The Plum Cottage`, `PIOR Beverages`, `Evans Healthcare`, and `Banjara Market Dwarka Sec 7` (plus actual B2B client Google/Clutch reviews) |

---

## 30 / 60 / 90-Day Realistic Execution Roadmap

### Days 1–30 — Staging Polish, Production Domain Launch & Entity Foundation
- **Week 1 (Pre-Launch Code Batch):** Fix `.vercelignore`, `1024px` shared navbar across 21 pages, `01` Home mobile video/TBT optimization, `05`/`07` checkboxes & `VideoObject` `uploadDate`, expand thinnest service/blog pages (`362–418w`) & add inline conversion cards + `/ecommerce-development/`.
- **Week 2 (Domain & Tracking Cutover):** Connect custom domain on Vercel (`301` canonical host + `/` Home rewrite), run `scripts/apply-domain.mjs`, attach GTM/GA4/Meta Pixel + update `vercel.json` CSP, deploy optional `/api/enquiry` serverless webhook with official inbox.
- **Weeks 3–4 (Indexing & Off-Site Identity):** Verify GSC + Bing Webmaster Tools + IndexNow; submit `sitemap.xml`; claim `LinkedIn Company Page`, `Bing Places`, `Apple Business Connect`, and `Justdial`; optimize GBP categories & replace stock hero photos (`02`, `03`, `05`) with genuinePaschim Vihar studio/office photography.

### Days 31–60 — Authority, Proof & Local Pack Momentum
- Publish client-approved metrics, quotes, and split case studies on `04` Portfolio + add named founder/specialist `Person` schemas on `02` and `/blog/`.
- Complete B2B agency listings on `IndiaMART`, `GoodFirms`, `DesignRush`, `Clutch.co`, and `Sulekha` linking cleanly to custom domain & JSON-LD `sameAs`.
- Start systematic post-project Google & Clutch review requests specifically from **website, SEO, ads, podcast, and GST business clients** (distinct from Institute students).
- Finish expanding remaining blog guides (`1,200–1,500+` words), create distinct OG images for service pillars & blog, and review first 28 days of GSC queries & GA4 `generate_lead` funnels.

### Days 61–90 — Scale Rankings, Content Clusters & AI Search Citations
- Prune/refine keyword targets using **real Search Console impression, click, and CTR data** (validating `690` keyword workbook priorities empirically).
- Launch Podcast Studio guest episode show-note pages (`05` -> `/blog/` cross-links) to generate authentic local founder PR & editorial backlinks.
- Add interactive link-worthy SMB tools (e.g., GST Compliance Checklist or Website/Ad Readiness Estimator) and evaluate data-backed West Delhi/industry landing pages ONLY where verified proof exists.
- Run first live **Search & Entity Grounding + CrUX CWV 90-day benchmark recheck** across Google Search, Maps, ChatGPT Search, Gemini, and Perplexity.
