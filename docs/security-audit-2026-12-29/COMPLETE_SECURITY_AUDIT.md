# Complete Security Audit — Bhaav Digital Agency Website

**Audit Date:** December 29, 2026  
**Target Directory:** `C:\Users\user\Desktop\bhaav agency website\stitch_bhaav_digital_agency_website`  
**Local Staging URL Verified:** `http://localhost:4173/` & header-mirrored CSP test server `http://127.0.0.1:4175/`  
**Pre-Audit Backup Created:** `C:\Users\user\Desktop\bhaav agency website\_backup_security_20261229_130155`  
**Total Checks Evaluated:** `39` (`27` Phase 2 checks + `12` Phase 3 checks)

---

## 1. Discovered Website Architecture

Inspection of the workspace (`package.json` absent, `.env*` absent, `vercel.json` present) confirms this project is a **100% static client-side website** intended for **Vercel static hosting**:
- **Pages:** `index.html` (static redirect to Home), `01._home_bhaav_digital_agency/code.html` through `07._contact_us_bhaav_digital_agency/code.html`, `legal/privacy-policy.html`, `legal/terms.html`, and `404.html`.
- **Styling & Scripts:** Precompiled `bhaav-tailwind.css`, custom modular CSS, self-hosted WOFF2 fonts (`01._home_bhaav_digital_agency/components/fonts/`), locally vendored JS modules (`vendor/`: React, ReactDOM, GSAP, ScrollTrigger, Framer Motion, Swiper, htm), and Vanilla JS/React islands. Zero external `<script src="https://...">` CDN dependencies.
- **Backend / Database / Auth / Payments:** None exist. Enquiry forms (`#podcast-booking-form` on `05`, `#gst-consultation-form` on `06`, `#enquiry-form` on `07`) perform browser-side validation and compile a URL-encoded message for direct visitor confirmation via WhatsApp (`https://wa.me/919266347226?text=...`) or telephone (`tel:+919266347226`).
- **Third-Party Embeds (Click-to-Load / User-Initiated Only):** `https://www.youtube-nocookie.com` (`05`), `https://maps.google.com` (`07`), `https://www.instagram.com` reels (`04`), and `https://i.ytimg.com` YouTube video thumbnail (`04`/`05`).

---

## 2. Executive Tally (Post-Remediation)

| Status | Count | Scope Summary |
|--------|-------|---------------|
| **PASS** | **21** | Verified through deterministic code scans, Git history scans, config validation, and headless Chromium CSP/XSS/form retesting (`task-4474`). Includes `5` vulnerabilities discovered during initial inspection and fixed before final retest. |
| **FAIL** (Unresolved) | **0** | Zero unresolved findings remain locally; all `5` initial confirmed weaknesses were remediated and retested cleanly. |
| **UNVERIFIED** | **2** | Production-only checks (`C.16 Live HTTPS Enforcement` and `P3.6 Live DNS & SSL Configuration`) cannot be tested until a custom domain is deployed on Vercel. |
| **NOT APPLICABLE** | **16** | Backend/server-side features absent from this static architecture (auth, sessions, SQL/DB, server APIs, file uploads, payments, server-side CORS/rate-limiting, cookies, remote script SRI). |

---

## 3. Phase 2 — 27-Point Security Audit

| ID | Control | Inspected / Tested | Actual Evidence | Post-Fix Status | Initial Risk / Note |
|----|---------|--------------------|-----------------|-----------------|---------------------|
| **A.1** | API keys & secrets in HTML, JS & assets | Scanned all non-vendor text files for Google/AWS/GitHub/Stripe/OpenAI/Slack/JWT/private-key patterns (`security_discovery.py`). | `0` credential hits (`27` regex hits were benign HTML styling attributes `data-design-text-token="label-sm"`). | **PASS** | None |
| **A.2** | Environment variable exposure & config safety | Checked workspace for `.env*`, `vercel.json`, and Vercel deployment file inclusion. | `.env*` absent and gitignored. Initially `.vercelignore` was missing, exposing `domain-config.json` and `scripts/apply-domain.mjs` to Vercel static hosting; fixed by adding `.vercelignore` and verified. | **PASS** | Initial **Major** -> Fixed |
| **A.3** | Git history for credentials & private info | Executed `git log --all --name-only` and `git log -p --all` regex scan excluding vendored assets (`security_deep_scan.py`). | `Sensitive filenames in git history: []`; `Secret regex hits: 0`. | **PASS** | None |
| **A.4** | Admin routes & admin functionality | Inventoried all project files and URLs. | Static directory structure (`01`–`07`, `legal/`, `404.html`); zero admin pages or CMS endpoints exist. | **NOT APPLICABLE** | — |
| **A.5** | Authentication & signup security | Audited all HTML forms and JS modules. | Only enquiry/lead forms exist; no login, registration, password reset, or user accounts. | **NOT APPLICABLE** | — |
| **A.6** | User permissions, IDOR & tenant isolation | Audited codebase for roles, user IDs, or API endpoints. | No user accounts, object IDs, or multi-tenant data stores exist. | **NOT APPLICABLE** | — |
| **B.7** | Session & token security, expiry & logout | Searched for cookies, JWTs, `localStorage`, and `sessionStorage`. | Zero cookies or auth tokens; `sessionStorage` stores only ephemeral `bhaav:navTransition` JSON (`{from, to, ts}`) cleared immediately on load. | **NOT APPLICABLE** | — |
| **B.8** | Server-side form input validation | Audited `vercel.json` and all `<form>` elements across `01`–`07`. | No server-side form endpoint exists (`<form novalidate>` compiles client-side `wa.me` handoff links). Client-side validation & limits tested cleanly under B.9/B.12. | **NOT APPLICABLE** | Client-side only |
| **B.9** | Cross-Site Scripting (XSS) | Audited all `innerHTML`/`insertAdjacentHTML`/`URLSearchParams` usages; tested synthetic `?industry=<script>...` and `<img onerror=...>` across `05`, `06`, `07`, and `javascript:` embeds on `04`. | Initially Portfolio `openPortfolioMediaLightbox` assigned unvalidated `embedUrl`/`src`/`externalUrl`. Fixed with strict origin/scheme allowlist (`code.html`); live tests confirmed `xssFlag: None`, `summaryHasImg: 0`, literal escaping in `05`/`06`/`07`, and `about:blank` on `javascript:` / `evil.example` embeds. | **PASS** | Initial **Minor** -> Fixed |
| **B.10** | SQL injection / DB query construction | Inspected repository for SQL, ORMs, or backend code. | Pure static frontend; zero databases or SQL queries exist. | **NOT APPLICABLE** | — |
| **B.11** | CSRF protection for cookie-auth actions | Audited cookie usage and state-changing endpoints. | Zero authentication cookies or server-side POST endpoints exist. | **NOT APPLICABLE** | — |
| **B.12** | Rate limiting & automated spam protection | Inspected enquiry forms (`05`, `06`, `07`), `LeadFormHandler.js`, and `IndustryEnquiryBridge.js`. | Server-side IP throttling does not apply to static WhatsApp handoff links. Initially forms lacked `maxlength` caps, bot honeypots, and submit cooldowns. Added `maxlength` bounds (`100`–`1500`), control-char stripping, offscreen honeypot (`company_website`), and `3000ms` cooldown; retested cleanly (`overMaxErr`, `cooldownErr`/`cooldownMsg`, honeypot reset). | **PASS** | Initial **Medium** (client abuse bounds) -> Fixed |
| **B.13** | API auth, authz & unsafe input handling | Checked workspace for `api/`, serverless functions, or fetch calls. | Zero backend/serverless APIs or client `fetch` endpoints exist. | **NOT APPLICABLE** | — |
| **C.14** | CORS configuration | Inspected `vercel.json` headers and network requests. | Only static same-origin assets served; no private API endpoints or permissive `Access-Control-Allow-Origin` headers configured. | **NOT APPLICABLE** | — |
| **C.15** | HTTP security headers | Audited `vercel.json` and tested header-mirrored browser execution across all 10 files (`127.0.0.1:4175`). | Initially `vercel.json` had `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`, but lacked `Content-Security-Policy` and `Strict-Transport-Security`. Added both; retest across all 10 HTML files showed `0` console errors and `0` failed/blocked requests. | **PASS** | Initial **Major** -> Fixed (live edge headers await Vercel deploy) |
| **C.16** | HTTPS enforcement | Checked staging URL (`http://localhost:4173/`) and `domain-config.json`. | Local staging runs over HTTP; custom domain is undecided and live deployment was not executed (`UNVERIFIED` until deployed to Vercel). | **UNVERIFIED** | Verify post-deploy |
| **C.17** | Production debug mode & error disclosure | Searched workspace for `.map` files, debug flags, stack traces, and `404.html`. | `0` source maps, `0` verbose server errors, custom `404.html` present, `try/catch` guards on embed `postMessage` and clipboard calls. | **PASS** | None |
| **C.18** | Dependency vulnerability checks | Inspected `package.json` (absent) and `01._home_bhaav_digital_agency/components/vendor/`. | Zero npm/server runtime dependencies; all frontend libraries are locally vendored bundles (`gsap`, `react`, `react-dom`, `framer-motion`, `swiper`, `htm`) with no outbound runtime calls. | **PASS** | None |
| **C.19** | Unnecessary scripts, packages & test routes | Audited directory tree, `vercel.json`, and HTML `<script>` tags. | No test routes exist; `.vercelignore` excludes non-runtime `docs/`, `scripts/`, `*.md`, `*.xlsx`, and `videos/originals/` from Vercel deployments. | **PASS** | Initial **Major** -> Fixed |
| **C.20** | Publicly accessible sensitive files | Scanned for `.env*`, `.sql`, `.bak`, `.log`, `.map`, and workspace artifacts. | `0` dotfiles/logs/maps inside repo; backups stored outside project root (`_backup_security_*`); `.vercelignore` prevents Vercel from serving internal markdown/Excel reports or scripts. | **PASS** | Initial **Major** -> Fixed |
| **D.21** | Database security & access rules | Searched workspace for DB configs/SDKs. | No database exists. | **NOT APPLICABLE** | — |
| **D.22** | Password hashing & identity-provider security | Searched workspace for auth/password code. | No passwords or IdP exist. | **NOT APPLICABLE** | — |
| **D.23** | File upload security | Audited all forms for `<input type="file">`. | Zero file inputs or upload handlers exist. | **NOT APPLICABLE** | — |
| **D.24** | Payment gateway & webhook verification | Audited JS/HTML for Stripe/Razorpay/payment SDKs or webhooks. | No payment processing or webhooks exist. | **NOT APPLICABLE** | — |
| **D.25** | SSRF & unsafe server-side URL fetching | Checked repo for server runtimes/fetchers. | Static site only; no server-side URL fetching exists. | **NOT APPLICABLE** | — |
| **D.26** | Monitoring, backup security & recovery | Verified external backups and Git repository integrity. | Clean Git tree on `main` (`c0339e8`) + external timestamped restore backup `_backup_security_20261229_130155` created before edits. Runtime uptime alerts recommended post-launch. | **PASS** | None |
| **D.27** | Full security retesting after remediation | Executed `verify_security_fixes.py`, `node --check`, and `run_security_cdp_tests.py` (`task-4474`) after final edit. | All 10 files passed CSP-enforced load (`0` console/network errors), XSS/bounds/cooldown/honeypot/lightbox rejection passed, and all 6 viewports passed with `0` horizontal overflow. | **PASS** | None |

---

## 4. Phase 3 — 12 Additional Security Checks

| ID | Additional Check | Actual Evidence | Post-Fix Status |
|----|------------------|-----------------|-----------------|
| **P3.1** | Open redirect vulnerabilities | `index.html` hardcodes relative redirect to `01._home_bhaav_digital_agency/code.html`; `?industry=` is validated strictly (`===`) against `SMART_INDUSTRIES_CONFIG`. | **PASS** |
| **P3.2** | Subresource Integrity (SRI) for third-party scripts | Zero external `<script src="https://...">` tags exist across all 11 HTML files; all JS is self-hosted. | **NOT APPLICABLE** |
| **P3.3** | Third-party JS & external CDN risks | Zero remote JS/CSS/font CDNs used; Google Maps (`07`), YouTube-nocookie (`05`), and Instagram Reels (`04`) load only on user interaction. | **PASS** |
| **P3.4** | Clickjacking & iframe restrictions | `vercel.json` enforces `X-Frame-Options: SAMEORIGIN` and `CSP frame-ancestors 'self'`; `05` `postMessage` restricted to `'https://www.youtube-nocookie.com'`; `04` `#lightbox-embed` restricted to HTTPS Instagram/YouTube-nocookie origins with `referrerpolicy="strict-origin-when-cross-origin"`. | **PASS** |
| **P3.5** | Cookie security (`Secure`, `HttpOnly`, `SameSite`) | Zero `document.cookie` calls and zero cookie-setting headers exist across the codebase. | **NOT APPLICABLE** |
| **P3.6** | DNS & SSL certificate configuration | Production domain not yet selected (`domain-config.json` `productionDomain: ""`); cannot check live DNS/TLS records yet. | **UNVERIFIED** |
| **P3.7** | Privacy policy & enquiry data handling | [privacy-policy.html](../../legal/privacy-policy.html) and form notices on `05`, `06`, `07` accurately state browser-local formatting with no remote DB storage. | **PASS** |
| **P3.8** | Sensitive info in console & network responses | Headless browser inspection across all 10 files (`task-4474`) logged `0` console errors and `0` secrets/PII in network responses. | **PASS** |
| **P3.9** | Directory listing & public source map exposure | Zero `.map` files in workspace; `.vercelignore` excludes non-public tooling/docs; Vercel disables directory listings in production. | **PASS** |
| **P3.10** | Backup restoration & recovery procedure | Verified full pre-audit restore folder `_backup_security_20261229_130155` outside repository root plus documented restore procedure. | **PASS** |
| **P3.11** | Spam & abuse protection for enquiry forms | Verified `maxlength` caps, control-char filtering, honeypot trap, and `3000ms` resubmit cooldown across `05`, `06`, `07` (`task-4474`). | **PASS** |
| **P3.12** | External links & unsafe URL handling | `0` `http://` links across HTML pages; `0` `target="_blank"` anchors lacking `rel="noopener noreferrer"`; Portfolio `window.open` calls include `"noopener,noreferrer"`; lightbox checks URL protocol/origin before assigning `src`. | **PASS** |
