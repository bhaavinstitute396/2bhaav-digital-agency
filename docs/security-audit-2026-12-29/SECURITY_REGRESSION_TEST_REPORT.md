# Security Regression Test Report — Bhaav Digital Agency Website

**Test Date:** December 29, 2026  
**Automated Verification Runs Executed After Final Edit:**
- `verify_security_fixes.py` (config, `.vercelignore`, HTML forms, XML sitemap, local links, JSON-LD)
- `node --check` on `LeadFormHandler.js` and `IndustryEnquiryBridge.js`
- `task-4474`: Isolated headless Microsoft Edge CDP suite against local header-mirrored CSP server (`http://127.0.0.1:4175/`)

---

## 1. Security & Header Retest Matrix

| Test Case | Target | Observed Result | Status |
|-----------|--------|-----------------|--------|
| **CSP + Security Headers Load Test** | `01`–`07`, `legal/privacy-policy.html`, `legal/terms.html`, `404.html` on `127.0.0.1:4175` | `console_errs = []` and `failed_local_reqs = []` across all `10` HTML files. | **PASS** |
| **Synthetic URL XSS Probe (`?industry=` & `?services=`)** | `07._contact_us_bhaav_digital_agency/code.html` | `xssFlag: None`, zero JS dialogs, zero unhandled errors. | **PASS** |
| **Contact Form Validation, XSS Escaping, Cooldown & Honeypot** | `07` (`IndustryEnquiryBridge.js`) | Rejected malformed phone (`Please enter a valid phone number with at least 10 digits.`), rendered `<img src=x onerror=...>` as literal escaped text (`summaryHasImg: 0`, `summaryEscapedName: True`), displayed cooldown message (`Please wait a moment before preparing another enquiry brief.`), and reset form when `company_website` honeypot was populated (`postHpNameVal: ''`). | **PASS** |
| **Podcast Form Validation, Maxlength Bounds, XSS Escaping & YT Trigger** | `05` (`LeadFormHandler.js`) | Blocked empty fields (`3` errors), blocked `1600`-char textarea (`overMaxErr: Please fix 1 highlighted field before submitting.`), escaped `<script>` name safely in `#podcast-enquiry-summary`, enforced cooldown (`cooldownErr`), and loaded `https://www.youtube-nocookie.com/embed/VQzWma6SGX4?autoplay=1&rel=0&enablejsapi=1` cleanly. | **PASS** |
| **GST Form Email Validation & Summary** | `06` (`LeadFormHandler.js`) | Rejected malformed email (`not-an-email`) cleanly; generated accessible summary on valid synthetic submission (`summaryVis: True`). | **PASS** |
| **Portfolio Lightbox Embed Allowlist** | `04` (`openPortfolioMediaLightbox`) | Blocked `javascript:window.__xss=9` and `https://evil.example/embed` (`blockedJsEmbed: 'about:blank'`, `blockedEvilEmbed: 'about:blank'`, `xss: None`). | **PASS** |
| **Static Config, `.vercelignore`, XML Sitemap & JSON-LD** | Repo root + all `10` HTML files | `VERCEL_JSON_VALID=True`, `MISSING_SECURITY_HEADERS=[]`, `VERCELIGNORE_VERIFIED=True`, `SITEMAP_XML_VALID=True`, `BROKEN_LOCAL_REFS=[]`, `JSONLD_ERRORS=[]`. | **PASS** |

---

## 2. Browser Regression & Six-Viewport Responsive Verification

| Check | Viewports / Pages Tested | Observed Result |
|-------|--------------------------|-----------------|
| **Home Incremental Scroll (No Scroll Jump)** | `01` Home at `1366×768` | Smooth progression `y0=0 -> y1=476 -> y2=736` (no jump to Deep Dive Capabilities). |
| **Desktop / Tablet Horizontal Overflow** | `1920×1080`, `1440×900`, `1366×768`, `768×1024` on `01` Home | `scrollWidth <= innerWidth` across all 4 viewports (`overflow: -15`). |
| **Mobile Horizontal Overflow & CTA Fit** | `390×844` (`01`, `07`), `360×800` (`01`) | `scrollWidth: 390 / innerWidth: 390` (`overflow: 0`) and `scrollWidth: 360 / innerWidth: 360` (`overflow: 0`); Contact Us Silk Ribbon `<canvas>` mounted cleanly (`silkRibbonCanvas: True`). |

---

## 3. Environment & Outstanding Limitation Notes

- Live interactive Chrome DevTools MCP (`list_pages`) timed out waiting for user dialog approval during `b536662d`, so live browser retesting was executed via an isolated headless Chromium/Edge CDP run (`task-4474`) against a local CSP-mirrored HTTP server (`127.0.0.1:4175`) and visually verified via captured screenshots (`sec_home_1366x768.png`, `sec_home_390x844.png`, `sec_contact_390x844.png`).
- Production Vercel edge HTTPS, HSTS, CSP header delivery, and DNS/TLS configuration remain `UNVERIFIED` until deployed to the chosen custom domain.
