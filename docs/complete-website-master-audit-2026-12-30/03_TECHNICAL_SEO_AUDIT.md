# 03 — Technical SEO & Schema Audit (All 25 HTML Files + Root Configs)

**Verification Tools Used:** `claude-seo` deterministic `page_checks.py` (`47` checks per page), XML parser verification (`sitemap.xml`), `json.loads` JSON-LD validation across all `25` HTML files, local broken-link resolver across every `href`/`src`.

---

## 1. Site-Wide Indexability & Root Technical Files

| File | Current Observed State | Verdict | Issue / Blocker |
|---|---|---|---|
| `domain-config.json` | Contains all `21` indexable paths (`01`–`07`, `5` service pillars, `/blog/`, `8` articles); `"productionDomain": ""`, `"googleSiteVerification": ""`, `"bingMsValidate": ""`. | **Staging-Ready** | Blocked on confirmed custom domain & GSC/Bing tokens. |
| `robots.txt` | Allows `*` plus explicit `Googlebot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot` with `Content-Signal: search=yes, ai-input=yes`. `# Sitemap:` line is commented out. | **Staging-Ready** | **No active `Sitemap:` directive** until `scripts/apply-domain.mjs` runs post-domain confirmation. |
| `sitemap.xml` | Valid XML (`21` `<url>` entries, `lastmod: 2026-12-30`, excludes `legal/`, `404.html`, `index.html`). All `<loc>` use `https://REPLACE-WITH-PRODUCTION-DOMAIN/...`. | **Staging-Ready** | Template URLs — must NOT be submitted to GSC/Bing until custom domain is applied. |
| `llms.txt` | Valid Markdown with verified Paschim Vihar NAP, `5` service hubs, `/blog/`, `8` guides, client URLs, and legal pages. Relative URLs locally. | **Staging-Ready** | Relative URLs convert to absolute HTTPS via `scripts/apply-domain.mjs`. |
| **`index.html`** | `11` words: uses `<meta http-equiv="refresh" content="0; url=01._home_bhaav_digital_agency/code.html">` + `window.location.replace(...)`; `0` H1, `0` canonical, `0` OG, `0` JSON-LD. | **P0 SEO Gap** | Root `/` performs a client-side redirect instead of serving Home HTTP `200` directly or issuing a permanent server-side HTTP redirect/rewrite in `vercel.json`. |
| `404.html` | Branded recovery page (`48` `page_checks` words, `<meta name="robots" content="noindex">`, `h1=1`, `0` broken local links). | **PASS** | Expected `noindex`; lacks OG tags (acceptable for 404). |
| `vercel.json` | `cleanUrls: false, trailingSlash: false`, security headers + static `Cache-Control`, **zero `rewrites`/`redirects`**. | **P1 Cutover Config Needed** | Needs root `/` rewrite or clean URL `301` redirect strategy before launch. |

---

## 2. Deterministic Page-by-Page Check Results (`page_checks.py` + Schema Audit)

All **25 HTML files** have `0` broken local `href`/`src` links, `0` `href` missing anchor text, `0` images missing `alt` or `width`/`height`, and `0` invalid JSON-LD blocks (`json.loads` clean):

| Route | Words (`page_checks`) | Title (`len`) | Desc (`len`) | `H1` | Canonical / `og:url` | `page_checks` Findings | JSON-LD Types & Audit Notes |
|---|---|---|---|---|---|---|---|
| `01._home_bhaav_digital_agency/code.html` | `1,658` | `55` | `141` | `1` | Missing (Staging) | `missing-canonical`, `url-underscores` | `Organization, LocalBusiness, WebSite, WebPage, BreadcrumbList, Service, FAQPage` — clean (`geo` & dual phones present) |
| `02._about_us_bhaav_digital_agency/code.html` | `969` | `56` | `138` | `1` | Missing (Staging) | `missing-canonical`, `url-underscores` | `Organization, LocalBusiness, AboutPage, BreadcrumbList, FAQPage` — lacks `Person` founder/team schema |
| `03._services_bhaav_digital_agency/code.html` | `2,437` | `57` | `148` | `1` | Missing (Staging) | `missing-canonical`, `url-underscores` | `Organization, LocalBusiness, WebPage, BreadcrumbList, Service, FAQPage` — clean |
| `04._portfolio_bhaav_digital_agency/code.html` | `948` | `51` | `149` | `1` | Missing (Staging) | `missing-canonical`, `url-underscores` | `Organization, LocalBusiness, CollectionPage, BreadcrumbList, FAQPage` — clean |
| `05._bhaav_podcast_studio/code.html` | `804` | `57` | `149` | `1` | Missing (Staging) | `missing-canonical`, `url-underscores` | `Organization, LocalBusiness, WebPage, BreadcrumbList, Service, VideoObject, FAQPage` — **`VideoObject` missing required `uploadDate` (`P1`)** |
| `06._gst_business_services/code.html` | `797` | `58` | `149` | `1` | Missing (Staging) | `missing-canonical`, `url-underscores` | `Organization, LocalBusiness, WebPage, BreadcrumbList, Service, FAQPage` — clean |
| `07._contact_us_bhaav_digital_agency/code.html` | `539` | `55` | `150` | `1` | Missing (Staging) | `missing-canonical`, `url-underscores` | `Organization, LocalBusiness, ContactPage, BreadcrumbList, FAQPage` — clean |
| `seo-services-delhi/index.html` | `705` | `54` | `155` | `1` | Missing (Staging) | `missing-canonical` | `Organization, LocalBusiness, WebPage, BreadcrumbList, Service (OfferCatalog), FAQPage` |
| `website-development/index.html` | `500` | `54` | `143` | `1` | Missing (Staging) | `missing-canonical` | `Organization, LocalBusiness, WebPage, BreadcrumbList, Service, FAQPage` |
| `google-meta-ads-agency-delhi/index.html` | `498` | `56` | `146` | `1` | Missing (Staging) | `missing-canonical` | Same as above — borderline concise for high-CPC PPC competition |
| `ai-automation/index.html` | `466` | `59` | `151` | `1` | Missing (Staging) | `missing-canonical` | Same as above |
| `social-media-marketing-delhi/index.html` | `362` | `51` | `140` | `1` | Missing (Staging) | `missing-canonical` | **Sub-400 words (`362w`) — light for competitive Delhi SERPs** |
| `blog/index.html` | `593` | `60` | `145` | `1` | Missing (Staging) | `missing-canonical` | `Organization, LocalBusiness, CollectionPage, BreadcrumbList` |
| `blog/` (`8` individual guides) | `376`–`693` | `54`–`57` | `143`–`160` | `1` | Missing (Staging) | `missing-canonical` | `Organization, LocalBusiness` (omits `hasMap` on blogs), `BlogPosting` (`author` = Organization), `BreadcrumbList`, `FAQPage` |
| `legal/privacy-policy.html` & `terms.html` | `206`, `251` | `37`, `39` | `130`, `132` | `1` | Missing (Staging) | `missing-canonical` | Utility pages; clean indexable HTML |

---

## 3. Key Technical SEO Findings Still Pending

1. **`P0` Custom Domain Activation (`canonical`, `og:url`, absolute `og:image`/`twitter:image`, live `sitemap.xml` & `robots.txt`):** All 23 indexable/legal pages currently have zero canonical tag and relative OG images (`images/og/og-*.jpg`) — `scripts/apply-domain.mjs` fixes all of them once domain is confirmed.
2. **`P0` Root `/` Serving & Legacy Underscore URLs (`01._home_bhaav_digital_agency/code.html`..`07`):** Currently `/` in `index.html` relies on `<meta http-equiv="refresh">` + JS redirect, while core filenames use Stitch-generated underscores (`01._...`–`07._...`). Production launch should configure clean root `/` delivery (via Vercel rewrite or clean `/about/`, `/services/`, etc. routes + permanent `301` redirects from legacy `01._...`–`07._...` paths).
3. **`P1` Schema Gaps:**
   - **`05` Podcast `VideoObject`:** Missing ISO-8601 **`uploadDate`** (required by Google Video Rich Results spec).
   - **`02` & `/blog/` `Person` Schema:** Uses generic `Organization` author (`Bhaav Digital Agency Editorial Team`) instead of verifiable named team/author `Person` entities.
   - **`sameAs` Graph:** Only Instagram + Google Maps are linked; missing LinkedIn, Clutch, GoodFirms, Justdial, Bing Places, and YouTube channel URLs once claimed.
4. **`P1` Internal Link Equity on Home (`01`):** `01` Home main `<main>` content only links to `ai-automation/` (out of 6 growth hubs/blog); `/seo-services-delhi/`, `/website-development/`, `/google-meta-ads-agency-delhi/`, `/social-media-marketing-delhi/`, and `/blog/` are linked from `01` ONLY inside the footer.
5. **`P2` Duplicate Fallback OG Images & Generic Image Filenames:** All `5` new service pillars reuse `03`'s `og-services.jpg`, and all `9` blog URLs reuse `01`'s `og-home.jpg`. Legacy image files `01`–`06` retain generic `image_1.webp`..`image_6.webp` names.
