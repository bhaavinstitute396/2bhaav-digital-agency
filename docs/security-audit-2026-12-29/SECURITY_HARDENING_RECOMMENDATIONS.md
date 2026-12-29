# Security Hardening Recommendations — Bhaav Digital Agency Website

**Audit Date:** December 29, 2026

No secrets were found in source files or Git history, so **no secret rotation is required**. The following manual tasks and post-launch hardening controls require your external account access or production hosting setup:

---

## 1. Pre-Launch / Production Deployment Tasks (Manual Action Required)

1. **Apply Production Domain & Verify Live Vercel Deployment:**
   - Once your custom domain is finalized, run `node scripts/apply-domain.mjs --domain https://<YOUR-DOMAIN>` cleanly (update `domain-config.json`), push to GitHub, and deploy on Vercel.
   - Verify live HTTP response headers with `curl -I https://<YOUR-DOMAIN>/01._home_bhaav_digital_agency/code.html` to confirm Vercel serves `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`.
   - Confirm Vercel `.vercelignore` blocked public access to `/docs/`, `/scripts/apply-domain.mjs`, `/domain-config.json`, and `/*.xlsx` (expect HTTP `404`).
2. **Enforce HTTPS & Verify DNS / SSL Configuration:**
   - Confirm automatic HTTP-to-HTTPS `308`/`301` redirects on both apex and `www` hostnames.
   - Inspect live TLS certificate chain and configure optional `CAA` DNS records restricting certificate issuance (e.g., Let's Encrypt / Google Trust Services used by Vercel).
3. **GitHub & Vercel Account Protection:**
   - Enable **2FA / Passkeys** on your GitHub and Vercel accounts.
   - Enable branch protection rules on GitHub `main` (disallow force-push / require pull requests if collaborating).
   - Enable GitHub Secret Scanning and Dependabot alerts in repository Security settings (no cost on public/standard repos).

---

## 2. Optional Future Hardening (If Architecture Expands)

1. **Eliminating `'unsafe-inline'` in CSP:**
   - Current `vercel.json` CSP uses `'self' 'unsafe-inline'` because pages include small inline `<script>` initializers and `onload="this.onload=null;this.rel='stylesheet'"` CSS preloads.
   - For stricter CSP (`script-src 'self'`), move the remaining inline scripts in `01`–`07` and `index.html` into `.js` files and remove inline `onload=` attributes.
2. **If Server-Side Form Endpoints Are Added Later:**
   - If you ever replace browser-side WhatsApp handoff with a serverless form endpoint (`POST /api/enquiry`), implement strict **server-side** schema validation, IP-based **rate limiting** (e.g., Upstash Redis / Vercel WAF rules), **CAPTCHA / Vercel BotID**, and CSRF/Origin verification before deploying.
3. **Monitoring & Backup Recovery:**
   - Keep external timestamped backups (`_backup_*` outside the repo) before major edits.
   - Enable Vercel Uptime / Status monitoring and Search Console email alerts after launch so any unexpected outage or defacement is detected quickly.
