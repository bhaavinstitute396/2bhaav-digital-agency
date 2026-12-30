# 11 — Website Security & Accessibility Audit

**Audit Boundary:** Safe, passive source-code, configuration, CSP/header, and live Chromium DOM/accessibility inspection only (`0` destructive payloads, `0` external account probing). Live HTTPS/TLS edge checks await custom domain deployment (`UNVERIFIED`).

---

## 1. Security Findings (Verified Against Current Source & Configs)

| Check Area | Verified Status | Evidence & Finding |
|---|---|---|
| **Secrets / Credentials in Source** | **PASS** | Static regex scan across all HTML/CSS/JS/JSON files returned **`0` secrets** (`AIza`, `sk-`, API keys, `.env*`). Only non-secret client scaffold `analytics-bridge.js` (`window.dataLayer` push without tracking IDs) exists. |
| **CRITICAL DEPLOYMENT BUG — `.vercelignore` Underscore Mismatch** | **FAIL (`P1` Security / Hygiene)** | `.vercelignore` line 8 writes `backup_*/` **without a leading underscore**, whereas actual backup folders in the workspace root start with **`_backup_`**: `_backup_seo_growth_20261230/` (`43.77 MB`), `_backup_complete_seo_20261230/` (`0.75 MB`), `_backup_hero_6s_20261229/` (`0.16 MB`), `_backup_hero_scroll_audit_20261229/` (`0.15 MB`) — totaling **`44.83 MB` of unignored snapshot HTML/JS** that would deploy publicly on Vercel if not updated to `_backup_*/`. |
| **XSS / Form Sanitization / Lightbox Safety** | **PASS (Client Boundary)** | `LeadFormHandler.js` (`05`, `06`) and `IndustryEnquiryBridge.js` (`07`) sanitize control chars, cap input lengths (`100–1500`), enforce honeypot `company_website` + `3000ms` cooldown, and escape HTML via `div.textContent` before summary rendering. No server-side storage exists yet (`form-action 'self' https://wa.me`). |
| **External Links (`target="_blank"`)** | **PASS** | Across all **25 HTML files**, `0` `target="_blank"` anchors omit `rel="noopener noreferrer"`. |
| **CSP & HTTP Security Headers (`vercel.json`)** | **PARTIAL PASS (Staging Config Only)** | `vercel.json` defines `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, `HSTS` (`max-age=31536000; includeSubDomains`), and `CSP`. **Notes:** (1) `CSP` contains `'unsafe-inline'` in `script-src`/`style-src` for inline JSON-LD/config scripts; (2) live edge enforcement requires Vercel production verification; (3) installing GTM/GA4/Meta Pixel later will require explicit `vercel.json` CSP domain updates (`googletagmanager.com`, `google-analytics.com`, `connect.facebook.net`) or scripts will be blocked! |
| **Click-to-Load Third-Party Embeds** | **PASS** | `05` YouTube (`youtube-nocookie.com`) and `07` Google Maps (`maps.google.com`) load only on user click; zero upload inputs or payment gateways exist. |

---

## 2. Accessibility Audit (`Lighthouse A11y = 100` + Live Chromium DOM Checks)

All `7` core pages + sampled growth pages scored **`100/100` Accessibility** in Lighthouse (`a11yFails: []`), have `<html lang="en">`, skip links (`Skip to main content`), visible focus rings (`focus-visible:outline-2`), descriptive `<img alt>` text, `aria-describedby` on `05`/`06` errors, and `prefers-reduced-motion` support across CSS (`6` files) & JS (`7` files).

**Remaining Accessibility & WCAG Usable Gaps Discovered in Live Chrome Today:**
1. **`P1` Missing `Escape`-to-Close & Focus Return on `#mobile-menu` (All 21 Pages):** Confirmed live — pressing `Escape` leaves the drawer open and `desktop` resize (`768->1024`) leaves `aria-expanded="true"` stale on `#mobile-menu-toggle`.
2. **`P1` `07._contact_us` Form Missing Field-Level `aria-describedby` Errors (`IndustryEnquiryBridge.js`):** Unlike `LeadFormHandler.js` (`05`, `06`), `07` shows a single combined `#enquiry-form-error` banner rather than per-field `aria-describedby` error elements.
3. **`P2` Circular Visual Checkboxes (`05` & `07`) & Small Raw Checkbox Dimensions:** Both `05` (`#podcast-marketing-consent`) and `07` (`#req-service-0`..`5` in `IndustryEnquiryBridge.js`) inherit `.rounded` (`8px` radius on `16×16px`), rendering visually circular (`06` already fixed to `18×18`, `4px`).
4. **`P2` Header `"Get a Quote"` `.bm-ihb-hover` Span Text Duplication in Screen Readers:** Notice `keyboardFocusableHeaderCount` read CTA accessible text as `"Get a Quote Get a Quote"` in DOM text checks on un-`aria-hidden` instances? Wait — actually `<span class="bm-ihb-hover" aria-hidden="true">` IS marked `aria-hidden="true"` cleanly, so screen readers hear `"Get a Quote"` once; `bhaav-motion.js` dynamically wraps other buttons cleanly with `aria-hidden="true"` too, so verify no non-`aria-hidden` duplication remains during future QA.
5. **`P2` `<44px` Filter/Text Controls (`03`, `04`):** Inline filter pills & below-fold text links measure `<44px` tall (inline prose links are exempt under WCAG 2.2 `24×24`, while standalone small filter pills benefit from `min-height: 40–44px` padding on mobile).
