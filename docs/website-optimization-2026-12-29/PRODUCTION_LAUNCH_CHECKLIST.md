# Production Launch & Domain-Finalization Checklist — Bhaav Digital Agency

**Date:** December 29, 2026  
**Prerequisite:** Final production custom domain (currently unconfirmed; staging stays domain-independent).

---

## 1. Domain Application & Staging-to-Production Cutover

1. **Set final domain & verification tokens in [domain-config.json](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/domain-config.json):**
   - Set `"productionDomain"` (for example `"https://YOURDOMAIN.com"` — strict HTTPS root without trailing slash).
   - Set `"googleSiteVerification"` and `"bingMsValidate"` tokens once issued from Search Console / Bing Webmaster Tools.
2. **Run automated domain binding script:**
   ```powershell
   node scripts/apply-domain.mjs
   ```
   This script automatically:
   - Injects `<link rel="canonical" href="...">` on all 7 canonical pages (`01`–`07`).
   - Injects `<meta property="og:url" content="...">` and converts `og:image` / `twitter:image` (`1200×630` JPEGs) to absolute `https://` URLs.
   - Injects Google & Bing verification meta tags without duplicating existing tags.
   - Generates live production `sitemap.xml` (7 canonical indexable pages, without deprecated `<changefreq>`/`<priority>`), live `robots.txt` (`Sitemap: https://.../sitemap.xml`), and absolute links in `llms.txt`.
   - Blocks accidental publishing of `localhost`, `127.0.0.1`, `.vercel.app`, or `example.com`.
3. **Optional Post-Domain Schema Enhancements (Recommended Once Domain Is Live):**
   - Add canonical `@id` and `url` fields to `Organization`/`LocalBusiness` and `BreadcrumbList` `ListItem.item` URLs across `01`–`07`.
   - Add `<link rel="canonical">` for `legal/privacy-policy.html` and `legal/terms.html` (kept excluded from main XML sitemap or kept secondary).
   - Clean up temporary root workspace backups (`_backup_*`) or exclude before final archive; keep staging git hygiene clean.

---

## 2. Search Engine & Webmaster Verification Steps (Requires Account Access)

### Google Search Console
1. Sign in to Google Search Console with the official business Google account.
2. Add Property -> select **Domain** (DNS TXT record) or **URL prefix** (`https://YOURDOMAIN.com/`).
3. Copy the verification token into `domain-config.json` -> `"googleSiteVerification"` (or upload HTML verification file to root), redeploy, and click **Verify**. *(Not yet verified in staging.)*
4. Under **Sitemaps**, submit `https://YOURDOMAIN.com/sitemap.xml` and inspect status.
5. Use **URL Inspection** on all 7 pages (`01`–`07`) and test **Rich Results Test** on deployed URLs (`01`, `04` Portfolio, `05` Podcast VideoObject, `06` GST Service).

### Bing Webmaster Tools & IndexNow
1. Sign in to Bing Webmaster Tools (can import verified GSC property directly or verify via `bingMsValidate` -> `msvalidate.01`). *(Not yet verified.)*
2. Submit `https://YOURDOMAIN.com/sitemap.xml`.
3. Configure IndexNow if immediate crawl pings are desired on future updates.

---

## 3. Analytics, Tagging & Conversion Tracking Setup (Requires Account Authorization)

- **Google Tag Manager (GTM) & GA4:** Create a verified GA4 Measurement ID / GTM container using the agency's Google account and embed cleanly (`defer` / async head snippet) across `01`–`07`. Never invent tracking IDs before account creation.
- **Meta Pixel:** Connect only an authorized Business Manager Pixel ID after deployment.
- **Conversion Events to Verify Post-Launch:**
  1. `click_phone` (`tel:+919266347226`, `tel:+919891707226`) across headers, Contact card, and footers.
  2. `click_whatsapp` (`wa.me/919266347226`) across Home, Contact, Podcast, GST, and footers.
  3. `submit_enquiry` / prepared summary generation on `07` (`#enquiry-form`), `05` (`#podcast-booking`), and `06` (`#gst-consultation`).
  4. `click_industry_project` (`SmartIndustryDiscovery` -> `Discuss Your Project` prefill link).

---

## 4. Final Pre-Announcement Checks After DNS Cutover

- Verify HTTPS redirect, HTTP `200` on all 7 URLs, and real HTTP `404` status (with `404.html` body and `noindex` header/meta) on nonexistent paths.
- Run Google PageSpeed Insights (`Mobile` & `Desktop`) and CrUX monitoring once traffic accumulates.
- Trigger a fresh Floto usability scan inside the live Chrome extension if desired.
- Reconcile Google Business Profile website URL (`https://maps.app.goo.gl/iawi2pcXh889oA7TA`) with the newly published custom domain (`NAP` already matches `396, 1st Floor, Bhera Enclave, Paschim Vihar, New Delhi 110087`, `+91 92663 47226` / `+91 98917 07226`, `8:00 AM – 7:00 PM` daily).
