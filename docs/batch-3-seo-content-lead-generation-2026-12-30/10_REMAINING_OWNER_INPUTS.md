# 10 — Remaining Owner Inputs & External Launch Actions

Nothing below can be fabricated safely in static code. These items require direct owner data or external account access after deployment:

---

## 1. Domain, Hosting & Search Console Activation (Owner Action)

1. **Confirm Final Production Domain & Run Domain Config Script:** Populate `productionDomain` in [`domain-config.json`](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/domain-config.json) and execute `scripts/apply-domain.mjs` before final production deployment so canonical tags, Open Graph URLs, `sitemap.xml`, `robots.txt`, and `llms.txt` resolve to the live HTTPS domain.
2. **Search Engine Verification & Sitemaps:** Add Google Search Console (`googleSiteVerification`) and Bing Webmaster Tools (`bingMsValidate`) tokens, verify DNS/HTML ownership on the live domain, and submit `sitemap.xml` (`22` URLs including `/ecommerce-development/`).
3. **GA4 & Google Tag Manager Activation:** Connect your live Measurement ID / GTM container so existing `dataLayer` events (`bhaav_service_enquiry_prepared`, `bhaav_enquiry_summary_prepared`) flow into conversion reports.

---

## 2. Optional Backend Lead Capture (Serverless Upgrade)

- Currently all static enquiry forms (including the new `#service-enquiry-form` across all 6 pillars) format structured briefs locally and dispatch cleanly via WhatsApp (`+91 92663 47226`) or phone call without pretending to store leads remotely.
- When you are ready for automatic CRM/email delivery on desktop submissions, connect a serverless form endpoint (such as `/api/enquiry.js` with Resend/SMTP + server-side validation) via `window.BHAAV_LEAD_ENDPOINT`.

---

## 3. Authentic Client Proof, E-E-A-T & Team Credits (For Next Content Pass)

1. **Signed Client Metrics & Testimonials:** Provide real, approved enquiry/traffic/ROAS milestones and attributed quotes for `Navjyoti Steel`, `The Plum Cottage`, `PIOR Beverages`, `Evans Healthcare`, `NWI Homes`, `B.S. Tailor Advocate`, `Shivi Business Solutions`, and `Banjara Market Dwarka Sector 7`.
2. **Named Authors & Reviewers:** Supply real names, titles, and brief bios for editorial review lines (`About Us`, `Portfolio`, and `Blog`) to unlock stronger named-person `Person` schema when approved.
3. **Dedicated Email / Business Directories:** Confirm an official agency email address (if desired alongside the two phone numbers) and sync local Paschim Vihar citations across Justdial, Sulekha, IndiaMART, and Bing Places.
