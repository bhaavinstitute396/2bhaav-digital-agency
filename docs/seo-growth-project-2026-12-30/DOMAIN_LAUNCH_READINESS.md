# Domain & Production SEO Launch Readiness

**Skills Applied:** `seo-technical`, `seo-sitemap`, `seo-google`, `seo-bing`, `deployments-cicd` concepts  
**Status Label:** **OWNER INPUT REQUIRED** *(All staging domain cutover templates & scripts upgraded for all 21 indexable URLs; production domain & DNS verification pending owner purchase)*

---

## 1. Staging Readiness Completed (Zero Guessed Domains Published)

| Asset / Config | What Was Updated for New Architecture | Status |
|---|---|---|
| [domain-config.json](../../domain-config.json) | Expanded `canonicalPages` from `7` to all **`21` indexable URLs** (`01`–`07`, `5` service pillars, `/blog/`, `8` blog articles); `productionDomain`, `googleSiteVerification`, and `bingMsValidate` remain empty `""` cleanly. | **COMPLETED AND VERIFIED** |
| [scripts/apply-domain.mjs](../../scripts/apply-domain.mjs) | Upgraded `toCanonicalRel()` so `/index.html` routes canonicalize cleanly to trailing-slash URLs (`https://DOMAIN/seo-services-delhi/`, `https://DOMAIN/blog/seo-vs-geo-2027/`), plus `legal/*.html`, `sitemap.xml`, `robots.txt`, and `llms.txt`. | **COMPLETED AND VERIFIED** |
| [sitemap.xml](../../sitemap.xml) | Expanded to all `21` staging URLs (`lastmod: 2026-12-30`); removed ignored `<priority>`/`<changefreq>`; validated XML well-formedness (`ET.parse` clean). | **COMPLETED AND VERIFIED** |
| [robots.txt](../../robots.txt) | Explicit RFC 9309 crawler allowances (`Googlebot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`) + `Content-Signal: search=yes, ai-input=yes`; production `Sitemap:` commented until cutover. | **COMPLETED AND VERIFIED** |
| [vercel.json](../../vercel.json) | Preserves security headers (`nosniff`, `SAMEORIGIN`, `HSTS`) and clean static caching. CSP allows `self` scripts cleanly for new `analytics-bridge.js` & forms. | **COMPLETED AND VERIFIED** |

---

## 2. Exact Production Cutover Runbook (Run ONLY After Owner Confirms Domain)

1. **Attach Domain in Vercel & Choose Canonical Host (`Apex` vs. `www`):**
   - Point DNS to Vercel and configure Vercel Domains to `301`-redirect `www` -> apex (or apex -> `www`) so TLS covers both variants cleanly (`transport_check.py` flagged preview `www` mismatch previously).
2. **Resolve Root `/` Redirect (`index.html`):**
   - Before final indexing, serve homepage directly at `/` (or configure a clean Vercel rewrite + `301` redirect from `/01._home_bhaav_digital_agency/code.html` -> `/`) rather than client-side JS/meta-refresh in `index.html`. Decide whether legacy `02._...`–`07._...` routes should also `301`-redirect to clean `/about/`, `/services/`, `/portfolio/`, `/podcast-studio/`, `/gst-services/`, `/contact/` paths.
3. **Run Domain Application Script:**
   ```bash
   node scripts/apply-domain.mjs --domain https://YOURCONFIRMEDDOMAIN.com
   ```
   *(Optionally pass `--gsc "<token>"` and `--bing "<token>"` if using HTML meta verification instead of DNS TXT.)*
4. **Verify Google Search Console & Bing Webmaster Tools:**
   - Verify DNS TXT ownership in GSC, inspect `/` and key service URLs, and submit `https://YOURCONFIRMEDDOMAIN.com/sitemap.xml`.
   - Import property into Bing Webmaster Tools + enable **IndexNow** for fast ChatGPT Search / Copilot discovery.
5. **Re-run Live Verification Post-Deploy:** Run `page_checks.py`, `agentic_check.py`, `sitemap_discovery.py`, and Rich Results Test against live production HTTPS URLs (never `.vercel.app` staging).
