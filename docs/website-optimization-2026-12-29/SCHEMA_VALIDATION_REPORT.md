# Structured Data & Schema Validation Report — Bhaav Digital Agency

**Date:** December 29, 2026  
**Skill Applied:** `seo-schema` (checked against October 2026 active/deprecated Schema.org status and Google Rich Results / Review Snippet policies).

---

## 1. Site-Wide Schema Inventory & Validation Status

| Page | JSON-LD Types Present | Syntax Valid | Key Updates & Compliance Check |
|------|-----------------------|--------------|--------------------------------|
| `01` Home | `Organization` + `LocalBusiness`, `WebSite`, `WebPage`, `FAQPage` | **Valid (`True`)** | Synced `WebPage.name` to updated `<title>`. Both phone numbers mapped in `contactPoint`. Verified `PostalAddress` & 7-day `OpeningHoursSpecification`. |
| `02` About Us | `Organization` + `LocalBusiness`, `AboutPage`, `BreadcrumbList`, `FAQPage` | **Valid (`True`)** | Synced `AboutPage.name` to `<title>`. Explicitly distinguishes Agency client delivery vs Institute learner reviews. |
| `03` Services | `Organization` + `LocalBusiness`, `WebPage`, `BreadcrumbList`, `Service`, `FAQPage` | **Valid (`True`)** | Synced `WebPage.name` to `<title>`. Accurate `serviceType` array matching visible capabilities (`SEO`, `GEO`, `Google/Meta Ads`, `Shopify/WooCommerce`, `AI/WhatsApp API`, `Branding & Video`, `Migration & Cloud`). |
| `04` Portfolio | `Organization` + `LocalBusiness`, `CollectionPage`, `BreadcrumbList`, `FAQPage` | **Valid (`True`)** | Upgraded `CollectionPage` from plain string array (`about: [...]`) to structured `mainEntity` (`ItemList` of 8 `CreativeWork` entries with verified client URLs for Navjyoti Steel, The Plum Cottage, PIOR Beverages, Evans Healthcare, and Banjara Market Dwarka Sector 7). |
| `05` Podcast Studio | `Organization` + `LocalBusiness`, `WebPage`, `BreadcrumbList`, `Service`, `VideoObject`, `FAQPage` | **Valid (`True`)** | Synced `WebPage.name` to `<title>`; enriched `VideoObject` (`Our Podcast Production — Bhaav Podcast Studio`) with verified `url` (`https://www.youtube.com/watch?v=VQzWma6SGX4`), `embedUrl`, `thumbnailUrl`, and `publisher`. Omitted unverified `uploadDate` per Honesty Gate. |
| `06` GST Services | `Organization` + `LocalBusiness`, `WebPage`, `BreadcrumbList`, `Service`, `FAQPage` | **Valid (`True`)** | Synced `WebPage.name` to `<title>`. `Service` covers verified GST registration, return filing, cancellation/notices, ITR, accounting, company & MSME registration. |
| `07` Contact Us | `Organization` + `LocalBusiness`, `ContactPage`, `BreadcrumbList`, `FAQPage` | **Valid (`True`)** | Synced `ContactPage.name` to `<title>`. Matches visible Paschim Vihar office details and form workflow. |
| `legal/` & `404.html` | None needed | N/A | Legal & `noindex` 404 utility pages intentionally carry clean semantic HTML without promotional schema. |

---

## 2. Policy & Honesty Gate Compliance

- **No self-serving `AggregateRating` / `Review` markup on `LocalBusiness`/`Organization`:** Google's review snippet policy disqualifies businesses displaying/controlling reviews about themselves on `LocalBusiness`/`Organization` nodes, and reviews displayed (`5.0` / `45` reviews) belong to student reviews of `Bhaav Institute Digital Azadi` rather than service deliverables of `Bhaav Digital Agency`. Avoiding `aggregateRating` prevents manual-action or policy-eligibility conflicts.
- **No deprecated schema types:** Zero `HowTo`, `SpecialAnnouncement`, `CourseInfo`, `VehicleListing`, or `ClaimReview` markup is present.
- **No invented dates, prices, or durations:** All fields map strictly to visibly rendered page facts.
- **Staging URL policy for `BreadcrumbList`:** `ListItem` nodes currently hold `position` and `name`; once `scripts/apply-domain.mjs` sets the final domain, adding canonical `item` URLs is straightforward if desired (documented in `PRODUCTION_LAUNCH_CHECKLIST.md`).
