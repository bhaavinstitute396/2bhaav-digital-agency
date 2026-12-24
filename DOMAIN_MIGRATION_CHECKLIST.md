# Domain Migration & Production Launch Checklist — Bhaav Digital Agency

The website is currently **domain-independent and staging-ready**:
- All navigation, asset, script, video, and legal links use relative paths (`../01._home_bhaav_digital_agency/code.html`, `images/optimized/*.webp`, `videos/optimized/*.mp4`, `../legal/*.html`).
- Zero guessed domains, zero `<link rel="canonical">` tags, zero `og:url` values, and zero `localhost` / `127.0.0.1` / LAN IP references exist in HTML or JS source files.
- `robots.txt` allows crawling without publishing an invalid `Sitemap:` URL, and `sitemap.xml` is intentionally omitted until the final domain is confirmed.

Once the final production domain (e.g., `https://yourdomain.com`) is selected, complete the updates below before indexing:

## 1. Canonical URLs & Social Preview Metadata (All 7 Pages + Legal Pages)
In `01._home_bhaav_digital_agency/code.html` through `07._contact_us_bhaav_digital_agency/code.html`, `legal/privacy-policy.html`, and `legal/terms.html`:
- [ ] Add `<link rel="canonical" href="https://<FINAL_DOMAIN>/<page-path>">` in `<head>`.
- [ ] Add `<meta property="og:url" content="https://<FINAL_DOMAIN>/<page-path>">`.
- [ ] Convert `og:image` from relative (`images/optimized/image_1.webp`) to an absolute `https://` URL (and optionally add `<meta name="twitter:image" content="https://<FINAL_DOMAIN>/...">`).
- [ ] Update `index.html` canonical/redirect target if hosting serves `/` directly as the homepage or uses clean URL rewrites.

## 2. Structured Data (JSON-LD)
In the `<script type="application/ld+json">` blocks across `01`–`07`:
- [ ] Add `"url": "https://<FINAL_DOMAIN>/"` (and `"@id"`, `"logo"` if using an external image URL) to the `LocalBusiness` schema.
- [ ] Add `"item": "https://<FINAL_DOMAIN>/..."` to each `ListItem` in `BreadcrumbList` on pages `02`–`07`.
- [ ] Add `"contentUrl"` / `"url"` on `05._bhaav_podcast_studio/code.html` `VideoObject` if desired.

## 3. Sitemap, Robots & AI Discovery Files
- [ ] Create `sitemap.xml` in the website root listing every live `https://<FINAL_DOMAIN>/...` URL (all 7 pages + `legal/privacy-policy.html` and `legal/terms.html`) with `<lastmod>` dates.
- [ ] Update `robots.txt` to replace the comment with `Sitemap: https://<FINAL_DOMAIN>/sitemap.xml`.
- [ ] Update `llms.txt` links to full `https://<FINAL_DOMAIN>/...` URLs (or keep relative if preferred, though absolute URLs are clearer for external AI crawlers).

## 4. Agency Contact & Brand Placeholders (Non-Domain Launch Items)
- [ ] Replace `Email: [Editable Email Placeholder]` in all 7 footers and `[Editable Email Placeholder — Add Official Email]` on `07._contact_us_bhaav_digital_agency/code.html` with the official domain email (e.g., `mailto:...`), and optionally add `"email"` to JSON-LD `LocalBusiness`.
- [ ] Replace `#linkedin` and `#youtube` placeholder links in all 7 footers with verified social profile URLs (and add them to JSON-LD `"sameAs"`).
- [ ] Replace `01` testimonial `"Design Placeholder"` items and `02` team placeholder note when final copy/assets are ready.

## 5. Hosting, HTTPS & Production Build Checks
- [ ] Serve over HTTPS (`https://`) with HTTP → HTTPS redirect and HSTS enabled.
- [ ] Configure server/CDN gzip or Brotli compression, `Cache-Control` headers, and `image/webp` / `video/mp4` MIME types.
- [ ] Ensure clean URLs or folder routing matches your hosting rules (if renaming `01._home_bhaav_digital_agency/code.html` to clean slugs like `/about`, `/services`, etc., update all internal relative links, `IndustriesMegaMenu.js`, `IndustriesAccordion.js`, `SmartIndustryDiscovery.js`, `industriesDiscoveryData.js`, and `sitemap.xml` together).
- [ ] Re-verify `og:url`, canonical tags, `sitemap.xml`, `robots.txt`, and Google Rich Results Test after DNS goes live.
