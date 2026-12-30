# 14 — Owner Approval & External Action Checklist

The static codebase is finalized locally; only items requiring external credentials, domain ownership, client sign-off, or Git/Vercel publishing remain outside workspace scope:

1. **Confirm Final Production Domain & Run Domain Script:**
   - Replace `domain-config.json` domain values once the final canonical production URL is confirmed and run `node scripts/apply-domain.mjs` to populate canonical links, `sitemap.xml`, `robots.txt` `Sitemap:`, and `llms.txt`.
2. **Search Engine Console Verification (External Accounts Required):**
   - Complete Google Search Console and Bing Webmaster Tools ownership verification using owner accounts, then submit `sitemap.xml`.
3. **Optional GA4 / GTM / Meta Pixel Activation:**
   - Populate `ga4MeasurementId` / `gtmContainerId` / `metaPixelId` inside `shared/tracking-config.js` AND update `vercel.json` `Content-Security-Policy` (`script-src`, `connect-src`, `img-src`) as documented in `shared/tracking-config.js`.
4. **Optional Cross-Device CRM / Lead Webhook Connection:**
   - If multi-device CRM sync or email/Slack alerts are desired beyond the local `/lead-dashboard/` workspace + WhatsApp handoff, configure a verified HTTPS backend webhook in `shared/tracking-config.js` (`leadEndpoint`) and whitelist its origin in `vercel.json` `connect-src`. (When live HTTP `2xx` responses arrive, `form_submit` and `generate_lead` automatically activate.)
5. **Founder Portraits, Approved Agency Testimonials & Client ROI Approvals:**
   - Supply verified founder/team photography, named bios, written commercial client testimonials for `02._about_us` (`#about-learner-reviews` slot), and approved quantified outcome stats for the `8` case studies on `04._portfolio`.
6. **Git Commit, Push & Vercel Deploy:**
   - Review `git status` / `git diff` locally, commit approved changes, push to GitHub, and deploy to Vercel when ready.
