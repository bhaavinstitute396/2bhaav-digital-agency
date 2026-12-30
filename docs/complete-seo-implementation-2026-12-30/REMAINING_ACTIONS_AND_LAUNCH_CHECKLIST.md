# Remaining Actions & Production Launch Checklist

**Date:** December 30, 2026  
**Repository Status:** Local staging changes verified; awaiting explicit user authorization before any GitHub commit/push or deployment.

---

## 1. Account / Domain-Gated Items (`NEEDS ATTENTION` After Domain Decision)

1. **Finalize Custom Production Domain (`domain-config.json` & `scripts/apply-domain.mjs`):**
   - Enter your confirmed HTTPS domain in `domain-config.json` (`"productionDomain": "https://YOURDOMAIN.com"`).
   - Run `node scripts/apply-domain.mjs` to inject production `<link rel="canonical">` across `01`–`07` and `legal/*.html`, convert `og:image`/`twitter:image` and `og:url` to absolute HTTPS URLs, generate production `sitemap.xml` (`2026-12-30`), update `robots.txt` with live `Sitemap:` URL (preserving explicit AI search groups and `Content-Signal`), and convert `llms.txt` relative paths to full URLs.
   - *(Note: On `.vercel.app` preview domains, `www.` returns a wildcard TLS mismatch as observed in `transport_check.py`; bind apex + `www` redirect cleanly in Vercel Domains when attaching the custom domain.)*
2. **Google Search Console (`NOT VERIFIED` until owned domain added):**
   - Add Domain or URL-prefix property, add DNS TXT or paste verification token into `domain-config.json` -> `"googleSiteVerification"`, redeploy, verify ownership, submit `/sitemap.xml`, and inspect all 7 URLs + Rich Results Test (`01`, `04`, `05`, `06`).
3. **Bing Webmaster Tools & IndexNow (`NOT VERIFIED` until account login):**
   - Verify site (`bingMsValidate` -> `msvalidate.01` or GSC import) and submit `/sitemap.xml`.
4. **Google Business Profile Website URL & External Listings (`NEEDS ATTENTION`):**
   - Once the custom domain is live, update the website URL in Google Business Profile (`https://maps.app.goo.gl/iawi2pcXh889oA7TA`) and Bing Places / Apple Business Connect so all external profiles point to the canonical production URL rather than preview/staging links.
5. **Post-Launch CrUX / PageSpeed Insights & GA4/GTM (`NOT VERIFIED` until live):**
   - Run Google PageSpeed Insights (`mobile` & `desktop`) on the live custom domain and connect verified GA4 / GTM conversion tracking (`tel:`, `wa.me`, form brief submissions) with owner account authorization.

---

## 2. Optional Future Enhancements (Low Priority / Non-Blocking)

- **Clean URL slugs (`url-underscores`):** Current `01._...`–`07._...` folder names match the Stitch structure and are preserved intentionally to avoid breaking existing links. If clean extensionless routes (e.g., `/services`, `/portfolio`) are ever desired on a new domain, configure `vercel.json` redirects (`301`) + canonical migration together rather than breaking old paths.
- **Image Filename Semantic Polish (`image_1.webp`–`image_6.webp`):** Images already serve compressed WebP with `width`/`height` and descriptive `alt` text (`cls=0`); semantic filenames remain optional.
- **Pre-edit Backups Hygiene:** `_backup_complete_seo_20261230/`, `_backup_hero_6s_20261229/`, and `_backup_hero_scroll_audit_20261229/` are safely ignored by `.gitignore` (`_backup_*/`).
