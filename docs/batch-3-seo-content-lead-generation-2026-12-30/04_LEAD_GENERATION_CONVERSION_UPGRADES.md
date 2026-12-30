# 04 — Lead Generation & Conversion Upgrades

**Files Created / Modified:**
- Created [`shared/service-enquiry.js`](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/shared/service-enquiry.js)
- Updated [`01._home_bhaav_digital_agency/components/IndustryEnquiryBridge.js`](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/01._home_bhaav_digital_agency/components/IndustryEnquiryBridge.js)
- Updated [`07._contact_us_bhaav_digital_agency/code.html`](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/07._contact_us_bhaav_digital_agency/code.html)
- Updated `#service-enquiry-section` & CTA query links across all 6 service pillar pages, `03._services`, `04._portfolio`, and blog CTAs.

---

## 1. Inline Conversion Forms Across All 6 Service Pages

Previously, zero commercial service pages contained an in-page enquiry form or WhatsApp button. Every service pillar now includes:
1. Hero **"Chat on WhatsApp"** quick-action button pre-populated with service context (`https://wa.me/919266347226?text=...`) alongside primary scroll CTA `#service-enquiry-section`.
2. In-page **`#service-enquiry-section`** form (`shared/service-enquiry.js`):
   - **Fields:** Full Name (`*`), Phone / WhatsApp (`*`), Business / Website URL, Preferred Contact Method (`WhatsApp Chat`, `Phone Call`, `Audit/Proposal Follow-Up`), Service Focus `<select>`, and Project Requirements `<textarea>`.
   - **Security & Integrity:** Hidden honeypot (`data-hp-trap`), 3-second double-submit cooldown, strict text-escaping via `esc()` (`<img src=x onerror=alert(1)>` neutralized cleanly as literal text), and zero fake server-save claims (`"Static website mode: details are formatted locally in your browser..."`).
   - **Output & Tracking:** Renders structured summary `#service-enquiry-summary` with generated one-click WhatsApp dispatch button, direct call link `+91 92663 47226`, and pushes `bhaav_service_enquiry_prepared` to `window.dataLayer`.

---

## 2. Context-Preserving `?service=` Routing to Contact Us (`07`)

Upgraded `IndustryEnquiryBridge.js` with `SERVICE_PROFILES` mapping 6 URL slugs cleanly to `07._contact_us_bhaav_digital_agency/code.html`:

| `?service=` Slug | Pre-selected Option in `#enquiry-service-category` | Dynamic Deliverables Checklist Injected |
| :--- | :--- | :--- |
| `seo` | `Digital Marketing (SEO, GEO, Ads, Social Media)` | Technical SEO & Core Web Vitals Audit, Local SEO & GBP, GEO / AI Search Readiness, Keyword & Content Plan |
| `website` | `Website & Application Development` | Business / Corporate Website, Landing Page for Paid Ads, Website Redesign & Speed Upgrade, WordPress / Strapi / Custom Portal |
| `ecommerce` | `E-commerce Development (Shopify & WooCommerce)` | E-commerce Platform Development, Shopify Storefront & Checkout Setup, WooCommerce & WordPress Storefront, E-commerce Platform or Cloud Migration |
| `ads` | `Digital Marketing (SEO, GEO, Ads, Social Media)` | Google Search & Lead Ads, Meta (Instagram & Facebook) Ads, YouTube & Shopping / PMax, Ad Tracking & Landing Page Alignment |
| `ai` | `AI & Business Automation (WhatsApp API, AI Calling)` | WhatsApp Business API Onboarding, AI Calling / Voice Agent, CRM & Website Lead Automation, E-commerce COD & Order Alerts |
| `smm` | `Digital Marketing (SEO, GEO, Ads, Social Media)` | Monthly Social Calendar & Creatives, Instagram Reels Production, LinkedIn B2B Positioning, Reels + Meta Ads Growth Funnel |

Also added `<select id="enquiry-contact-method">` on `07` Contact Us so buyers choose WhatsApp Chat, Phone Call, or Studio/Office Visit (`396, Bhera Enclave, Paschim Vihar`), included cleanly inside the prepared enquiry summary and `bhaav_enquiry_summary_prepared` telemetry.
