# 13 — Domain Confirmation & Production Launch Readiness

**Confirmed Constraint:** The final custom production domain has NOT been supplied yet (`domain-config.json` `"productionDomain": ""`). Do NOT guess a domain or push staging URLs.

---

## 1. Staging Configuration Audit (`domain-config.json`, `scripts/apply-domain.mjs`, `vercel.json`)

- **`scripts/apply-domain.mjs` Coverage Confirmed:** Properly rejects `localhost`, `127.0.0.1`, `.vercel.app`, and `example.com`. When run with `--domain https://<CONFIRMED_DOMAIN>`, it updates:
  - Canonical `<link rel="canonical">` and `<meta property="og:url">` across all `21` routes in `domain-config.json` + `legal/*.html`
  - Absolute HTTPS `og:image` and `twitter:image` URLs
  - Optional `google-site-verification` and `msvalidate.01` meta tags
  - Production `sitemap.xml` (`21` routes)
  - Active `Sitemap: https://<DOMAIN>/sitemap.xml` inside `robots.txt`
  - Absolute links inside `llms.txt`
- **4 Important Pre-Launch Configuration Gaps Found in Audit:**
  1. **`index.html` Root `/` Redirect (`P0`):** `index.html` uses `<meta http-equiv="refresh" content="0; url=01._home_bhaav_digital_agency/code.html">` + JS `window.location.replace`. At production cutover, **`/` MUST serve the homepage cleanly (via Vercel rewrite `/` -> `/01._home_bhaav_digital_agency/code.html` + `301` redirect from `/01._home_bhaav_digital_agency/code.html` -> `/` OR updating canonical `/` inside `domain-config.json` & `sitemap.xml`)** so Google indexes `https://<domain>/` cleanly as the canonical homepage rather than a messy `/01._home_bhaav_digital_agency/code.html` URL!
  2. **`.vercelignore` Bug (`P1`):** Must change `backup_*/` -> `_backup_*/` before Vercel production deploy so `44.83 MB` of `_backup_*` directories are NOT uploaded to production!
  3. **`vercel.json` CSP Updates Before Third-Party Trackers (`P1`):** Adding GA4 / GTM / Meta Pixel requires updating `Content-Security-Policy` in `vercel.json` (`script-src`, `connect-src`, `img-src`), otherwise Vercel's strict CSP (`default-src 'self'`) will block those tags in production browsers!
  4. **JSON-LD `url` / `@id` Production Domain Binding (`P2`):** Currently `scripts/apply-domain.mjs` updates `<link rel="canonical">` and `og:url`, **but does NOT update JSON-LD `Organization.url` or `WebSite.url`** inside the `<script type="application/ld+json">` blocks! Adding `url` during domain cutover strengthens schema graph authority cleanly.

---

## 2. Exact Post-Domain Production Launch Sequence

1. **Pre-Cutover Prep (Before DNS Switch):** Fix `.vercelignore` (`_backup_*/`), finalize shared `1024px` navbar, update `05` `VideoObject` `uploadDate`, add `/` homepage rewrite/redirect decision in `vercel.json`.
2. **Owner Confirms Custom Domain (`https://...`) & Connects DNS on Vercel:** Choose canonical `apex` vs `www` host and set `301` redirect in Vercel Domains so TLS (`www` + apex) succeeds with zero host mismatch.
3. **Run `node scripts/apply-domain.mjs --domain https://<DOMAIN>`** (+ set production `Organization.url` and `/` homepage canonical).
4. **Verify Production HTTPS, Headers & Blocking:** Confirm HTTP->HTTPS `301`, active TLS cert, `200` on `/`, `404` on `/docs/` and `/_backup_*/`, valid live `sitemap.xml`, `robots.txt`, and `llms.txt`.
5. **Verify Google Search Console & Bing Webmaster Tools:** Verify via DNS TXT record (recommended over meta tag), submit `https://<DOMAIN>/sitemap.xml` in both GSC and Bing, enable **IndexNow** on Bing, request indexing for `/` and the 5 service hubs.
6. **Connect Analytics & Tracking:** Install GTM/GA4/Meta Pixel + update `vercel.json` CSP + deploy optional `/api/enquiry` backend endpoint.
7. **Post-Launch Inspection (`1–4 Weeks After Launch`):** Verify live URLs in GSC URL Inspection + Rich Results Test, monitor indexation coverage, and begin collecting real 28-day CrUX CWV telemetry (`INP`, `LCP`, `CLS`).
