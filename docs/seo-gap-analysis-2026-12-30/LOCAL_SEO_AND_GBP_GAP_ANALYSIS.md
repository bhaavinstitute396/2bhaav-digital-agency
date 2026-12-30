# Local SEO & Google Business Profile (GBP) Gap Analysis

**Verification Basis:** Inspected `01`–`07` HTML/JSON-LD, `GoogleReviewsCarousel.js`, `07._contact_us_bhaav_digital_agency/code.html`, `docs/complete-seo-implementation-2026-12-30/LOCAL_SEO_REPORT.md`, and live `search_web` entity lookups.

---

## 1. What Is Verified On-Site vs. Unverified Off-Site

### Completed On-Site
- Exact matching NAP across visible HTML, footers, `llms.txt`, and `Organization` + `LocalBusiness` JSON-LD (`01`–`07`):
  - **Name:** `Bhaav Digital Agency` (`alternateName`: `Bhaav Institute of Digital Azadi`)
  - **Address:** `396, 1st Floor, Bhera Enclave, Paschim Vihar, New Delhi, Delhi 110087, India.` *(Landmark: Pillar No. 54, Near Radisson Blu Hotel)*
  - **Phones:** `+91 92663 47226`, `+91 98917 07226`
  - **Hours:** `Monday to Sunday, 8:00 AM – 7:00 PM`
  - **GeoCoordinates:** `28.6696948`, `77.0926793`
  - **Service Area:** West Delhi & Delhi NCR (`Paschim Vihar`, `Dwarka`, `Janakpuri`, `Punjabi Bagh`, `Rajouri Garden`, `Rohini`, `Pitampura`, `Uttam Nagar`).
- Click-to-load interactive map embed active on `07` Contact Us without upfront Core Web Vitals penalty.

### Unverified Inside GBP Dashboard (`Not Verified`)
Because Google Business Profile Manager access is not available, the following live GBP settings cannot be verified and must be checked by the owner:
- Primary & Secondary GBP Categories (`Marketing agency`, `Internet marketing service`, `Website designer`, `Video production service`, `Tax consultant`).
- Current live GBP Website link (likely still pointing to `digitalazadi.com` or no Agency website).
- Current live review count/rating (site uses a snapshot `5.0 rating | 45 reviews` for `Bhaav Institute Digital Azadi`).
- GBP Services catalog, Business description, Posts cadence, Photo geotags/categories, and Q&A items.

---

## 2. Critical Local SEO & Map Pack Gaps

1. **GBP Entity Mismatch (`Institute` vs. `Agency`):**
   - Existing Google Maps listing (`https://maps.app.goo.gl/iawi2pcXh889oA7TA`) is **`Bhaav Institute Digital Azadi`**, whose reviews come primarily from students/course learners (`GoogleReviewsCarousel.js` + `02` About Us).
   - Competing Paschim Vihar Map Pack listings (via Justdial/Sulekha/Google Maps) categorize explicitly as **`Digital Marketing Agency`** / **`SEO Agency`** / **`Website Designer`** with client reviews praising lead generation, SEO, websites, or ad campaigns.
   - **Risk:** Google local algorithm matches review text keywords + primary GBP category heavily for `"digital marketing agency in Paschim Vihar"` and `"website developer West Delhi"`. Student reviews mentioning classroom learning/Azadi will not maximize agency Map Pack relevance.

2. **Missing Custom Domain Link on GBP & Apple/Bing Maps:**
   - Preview `.vercel.app` URLs should never serve as the permanent GBP landing URL. GBP must link directly to the live custom domain (with clean UTM tagging like `?utm_source=gbp&utm_medium=organic` so GA4 can track GBP visits vs Search).

3. **Zero Local Service / Neighbourhood Landing Signals Beyond Copy:**
   - While `01`–`07` avoid fake doorway pages (good!), competitors like `SEO Designs` (`seodesigns.website`) and `Webquick India` (`webquickindia.com`) reinforce hyper-local Paschim Vihar / West Delhi relevance via real project case studies tied to nearby businesses (e.g., *Banjara Market Dwarka Sector 7*, *Paschim Vihar clinics/B2B*). Adding verifiable West Delhi case details and directions (Metro proximity: Paschim Vihar East / West, Peeragarhi, Pillar 54 landmark) strengthens local relevance naturally.

4. **Missing Review Generation Workflow for Agency Clients:**
   - Zero post-project review link/QR workflow exists for **`Bhaav Digital Agency`** website, SEO, podcast, or GST clients.

---

## 3. Recommended Local SEO Actions

1. **Resolve GBP Strategy With Owner:**
   - **Preferred if distinct signage/desk/phone or separate unit qualifies under Google GBP guidelines:** Maintain dedicated agency identity cleanly OR update primary/secondary categories, Services tab, and photos carefully **only within Google Business Profile Guidelines** (never create a duplicate unverified pin violating same-address rules).
2. **Collect Agency-Specific Google Reviews (`5–10` per quarter):** Ask delivered web, ad, podcast, and GST clients (like Navjyoti Steel, PIOR, Evans, Plum Cottage, Banjara Market) for honest reviews mentioning the actual service (`website development`, `SEO`, `podcast shoot`, `GST filing`) and `Paschim Vihar / West Delhi`.
3. **Sync Bing Places, Apple Business Connect, Justdial, Sulekha & IndiaMART:** Align exact NAP and new production domain URL across all 5 Indian/map directories.
