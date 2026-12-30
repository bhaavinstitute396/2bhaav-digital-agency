# 07 — SEO, GEO, AEO & Schema Updates

**Scope:** All `22` indexable HTML files (`01`–`07`, `6` service pillar pages, `blog/index.html`, and `8` blog articles), plus [`sitemap.xml`](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/sitemap.xml), [`llms.txt`](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/llms.txt), and [`domain-config.json`](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/domain-config.json).

---

## 1. Consistent Local NAP & Verified Schema Entity Graph

Every modified service pillar, blog index, and blog article was checked and synchronized so `Organization` + `LocalBusiness` JSON-LD consistently includes:
- **Legal / Brand Entity:** `Bhaav Digital Agency` (`alternateName: Bhaav Institute of Digital Azadi`)
- **Verified Address:** `396, 1st Floor, Bhera Enclave, Paschim Vihar, New Delhi, Delhi 110087, IN`
- **GeoCoordinates & Google Maps Link:** `28.6696948, 77.0926793` + `hasMap: "https://maps.app.goo.gl/iawi2pcXh889oA7TA"`
- **Dual Contact Points:** `+91-92663-47226` (`customer service`) and `+91-98917-07226` (`customer support`)
- **Hours:** `Monday–Sunday`, `08:00`–`19:00`

---

## 2. GEO / AEO Answer-First & FAQ Synchronization

- Verified **100% parity** between visible `<details>` FAQ questions/answers and `FAQPage` JSON-LD across `/ecommerce-development/`, all `5` enriched service pillars, and all `8` blog articles (`validJsonLd = true`, `h1Count = 1` across all `22` pages).
- Kept `/website-development/` JSON-LD `Service` focused on corporate websites, landing pages, redesigns, WordPress/Strapi, and web applications, while `/ecommerce-development/` declares dedicated `Service` + `OfferCatalog` for Shopify, WooCommerce, headless CMS, platform migration, and AWS/Azure/GCP cloud migration.
- Verified `22` `<url>` entries in `sitemap.xml` and updated `llms.txt` + `domain-config.json` with `/ecommerce-development/` (`0` placeholder localhost/preview URLs).
