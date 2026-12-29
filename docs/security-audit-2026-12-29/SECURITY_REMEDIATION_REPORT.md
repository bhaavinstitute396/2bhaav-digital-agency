# Security Remediation Report — Bhaav Digital Agency Website

**Date:** December 29, 2026  
**Pre-Remediation Restore Backup:** `C:\Users\user\Desktop\bhaav agency website\_backup_security_20261229_130155`  
**Framework / Architecture Changes:** None (strictly preserved static HTML, precompiled Tailwind CSS, Vanilla JS, React islands, SEO/GEO/AEO markup, and existing design).

---

## 1. Files Modified / Created

1. [vercel.json](../../vercel.json) — Added `Strict-Transport-Security` and `Content-Security-Policy` headers under `"source": "/(.*)"`.
2. [.vercelignore](../../.vercelignore) *(new file)* — Excluded internal documentation, audit reports, Excel workbooks, scripts, `domain-config.json`, backups, and raw unoptimized video folders from Vercel static deployments while preserving them in Git.
3. [LeadFormHandler.js](../../01._home_bhaav_digital_agency/components/LeadFormHandler.js) — Added field max-length enforcement, ASCII control-character sanitization, bot honeypot guard (`[data-hp-trap]`), and `3000ms` submission cooldown.
4. [IndustryEnquiryBridge.js](../../01._home_bhaav_digital_agency/components/IndustryEnquiryBridge.js) — Added matching max-length validation (`100` / `120` / `24` / `150` / `1500`), control-character sanitization, honeypot guard, and `3000ms` submission cooldown notice.
5. [04._portfolio_bhaav_digital_agency/code.html](../../04._portfolio_bhaav_digital_agency/code.html) — Hardened `#lightbox-embed` (`referrerpolicy="strict-origin-when-cross-origin"`) and added protocol/hostname validation (`isSafeHttpsEmbedUrl`, `isSafeExternalHttpsUrl`, `isSafeMediaAssetUrl`) inside `openPortfolioMediaLightbox` + `closeLightbox()` cleanup.
6. [05._bhaav_podcast_studio/code.html](../../05._bhaav_podcast_studio/code.html) — Added `maxlength` attributes and off-screen honeypot input on `#podcast-booking-form`; narrowed YouTube `postMessage` targetOrigin from `'*'` to `'https://www.youtube-nocookie.com'`.
7. [06._gst_business_services/code.html](../../06._gst_business_services/code.html) — Added `maxlength` attributes and off-screen honeypot input on `#gst-consultation-form`.
8. [07._contact_us_bhaav_digital_agency/code.html](../../07._contact_us_bhaav_digital_agency/code.html) — Added `maxlength` attributes and off-screen honeypot input on `#enquiry-form`.

---

## 2. Before vs After Verification

- **CSP & Headers:** Before: missing `Content-Security-Policy` & `Strict-Transport-Security`. After: both defined cleanly in `vercel.json` (`VERCEL_JSON_VALID=True`); header-mirrored Chromium run across all 10 files (`01`–`07`, `legal/*`, `404.html`) produced `0` CSP/console errors and `0` blocked local resources.
- **Deployment Surface:** Before: internal `docs/`, `scripts/`, `domain-config.json`, `*.xlsx`, and audit `.md` files included in Vercel static output. After: excluded cleanly via `.vercelignore`.
- **Forms & Inputs:** Before: unbounded `<input>`/`<textarea>`, no honeypot, immediate duplicate submit unhandled/brief lock. After: all 3 forms enforce `maxlength` HTML + JS validation, reject pasted 1600-char payloads, neutralize `<script>`/`<img onerror=...>` cleanly (`escapeHtml`), reset cleanly on honeypot triggers, and display accessible cooldown messages on rapid resubmits.
- **Portfolio Embeds:** Before: arbitrary `media.embedUrl` assigned directly to `#lightbox-embed`. After: `javascript:window.__xss=9` and `https://evil.example/embed` blocked (`lightbox-embed` stays `about:blank`, `xss: None`).
