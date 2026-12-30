# Lead Generation & Analytics Readiness Plan

**Skills Applied:** `seo-sxo`, `seo-technical`, `custom-metrics` concepts adapted for static HTML + serverless Vercel readiness  
**Status Label:** **IMPLEMENTED – NEEDS APPROVAL** *(Client `dataLayer` event bridge & webhook hook deployed safely with zero secrets; GTM/GA4 IDs & backend email credentials await owner approval)*

---

## 1. Existing Lead Flow Audit & Improvements Implemented Today

- **Audit Result Before Today:**
  - Three static enquiry forms (`05` Podcast Studio, `06` GST Services, `07` Contact Us) relied exclusively on `LeadFormHandler.js` constructing a client-side `wa.me/919266347226?text=...` handoff (`0` database/email delivery, `0` `mailto:` links across site, `0` GA4/GTM event telemetry).
- **Safely Implemented in Staging Today:**
  1. **[shared/analytics-bridge.js](../../shared/analytics-bridge.js):** Deployed across all `7` core pages, all `5` new service pillars, `/blog/`, and all `8` blog articles. Safely initializes `window.dataLayer` and emits `bhaav_phone_call_click` (`tel:`), `bhaav_whatsapp_click` (`wa.me`), and `bhaav_cta_click` (`button-primary`) without loading any third-party cookies or hardcoded IDs.
  2. **[LeadFormHandler.js](../../01._home_bhaav_digital_agency/components/LeadFormHandler.js):** Enhanced to push `bhaav_form_summary_prepared` and `bhaav_whatsapp_handoff_click` to `dataLayer`, plus support an optional `window.BHAAV_LEAD_ENDPOINT` HTTPS webhook POST alongside the proven WhatsApp + Copy Summary fallback (default inactive until backend endpoint & credentials are configured).

---

## 2. Recommended Backend Lead Capture & CRM Architecture (Owner Approval Required)

Because this website is static HTML hosted on Vercel (`vercel.json`), secure lead storage and email notifications require **serverless backend execution** (so SMTP keys, Resend/SendGrid tokens, or Supabase/CRM credentials are NEVER exposed in frontend HTML/JS):

1. **Recommended Vercel Serverless Function (`/api/enquiry.js` — Ready to Author Once Approved):**
   - Validates fields server-side (`name`, `phone`, `email`, `service`, `page_source`, honeypot & rate limiting).
   - Sends instant transactional email notification to an owner-confirmed inbox via **Resend** or **Brevo/SMTP** using Vercel Environment Variables (`RESEND_API_KEY`, `LEAD_NOTIFY_EMAIL`).
   - Appends structured lead record (`timestamp`, `service`, `utm_source`, `page`) into a private CRM sheet / Airtable / Supabase Postgres table (NEVER written to any public JSON/log file inside the repository!).
   - Returns `{ ok: true, id }` so `LeadFormHandler.js` shows *"Enquiry Sent to Our Team (+ Optional Instant WhatsApp)"*—eliminating WhatsApp-only drop-offs on desktop browsers.
2. **GA4 & Google Ads Conversion Setup Checklist:**
   - Install **one Google Tag Manager (`GTM-XXXXXXX`) container** across all 23 routes once ID is provided.
   - Fire **GA4 Key Events (`generate_lead`)** cleanly on `bhaav_form_summary_prepared` / confirmed `/api/enquiry` success, plus `bhaav_phone_call_click` and `bhaav_whatsapp_click`.
   - Import Key Events into Google Ads cleanly with enhanced conversion consent mode if paid Search/Meta campaigns run.
   - Create an AI Referral exploration in GA4 tracking traffic from `chatgpt.com`, `perplexity.ai`, `claude.ai`, and `gemini.google.com`.
3. **Privacy Policy Update (`legal/privacy-policy.html`):** When enabling GTM/GA4 or `/api/enquiry` database/email capture, update `legal/privacy-policy.html` disclosure accurately before deploying.
