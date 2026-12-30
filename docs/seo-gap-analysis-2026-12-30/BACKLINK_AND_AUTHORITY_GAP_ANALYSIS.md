# Off-Page SEO, Backlink & Entity Authority Gap Analysis

**Verification Basis:** `runtime.py backlinks_auth.py` output, live `search_web` brand/directory discovery, and `01`–`07` / `llms.txt` `sameAs` audit.

---

## 1. Current Tooling & Verified Telemetry Status

- **`backlinks_auth.py` Status:** `tier: 0` (`"Basic (Common Crawl + Verify only)"`; `cached_domains: 0`).
  - `BING_WEBMASTER_API_KEY`: Missing.
  - `Ahrefs`, `Semrush`, `Majestic`, `Moz`, `DataForSEO Backlinks`: Not connected.
- **Exact Backlink Metrics:** Domain Rating (DR/DA), exact referring domain count, anchor-text ratios, and toxic link metrics for `Bhaav Digital Agency` are **Not Verified** (no custom domain launched yet + paid backlink tools unavailable).
- **Public Entity Visibility (`search_web` Evidence):**
  - Querying `"Bhaav Digital Agency"` / `"2bhaav-digital-agency.vercel.app"` returns **zero standalone authoritative agency profiles** on Clutch, GoodFirms, LinkedIn (New Delhi entity), IndiaMART, or Sulekha.
  - Instead, SERPs surface:
    1. **`bhaav.co.in` (BHAAV™, Gurugram):** Established ~2016 healthcare & digital agency (`inc42.com`, `aeroleads.com`, LinkedIn 50–200 staff) — **direct namesake competitor dominating brand queries**.
    2. **`digitalazadi.com` / `academyfind.com` / YouTube:** Listing `Bhaav Institute` (Digital Azadi franchise center at House No. 396, 1st Floor, Bhera Enclave, Paschim Vihar, `bhaav.institute@digitalazadi.com`).

---

## 2. Critical Off-Page & Authority Gaps

### A. Brand Entity Collision (Highest Off-Page Risk)
Because `2bhaav-digital-agency.vercel.app` is a preview subdomain without independent domain authority, Google's entity graph has not yet separated **Bhaav Digital Agency (Paschim Vihar, New Delhi)** from **Bhaav (`bhaav.co.in`, Gurugram)** or **Bhaav Institute Digital Azadi (Paschim Vihar training)**.

### B. Missing Tier-1 Local & B2B Citations
Competitors in Paschim Vihar and Delhi NCR rank partially through authoritative directories and review aggregators. Missing or unverified profiles for `Bhaav Digital Agency`:
- **Local Aggregators:** Justdial (Digital Marketing Agency, Website Designer, Video Production, GST Consultant categories in Paschim Vihar), Sulekha Delhi, IndiaMART (B2B IT/Marketing/GST supplier profile).
- **B2B Agency Platforms:** Clutch.co, GoodFirms, DesignRush, Sortlist.
- **Professional & Map Ecosystems:** Dedicated **LinkedIn Company Page** (`Bhaav Digital Agency — Paschim Vihar, New Delhi`), **Bing Places for Business**, **Apple Business Connect**, Crunchbase, and verified Facebook Page.
- **Current `sameAs` in Codebase:** JSON-LD across `01`–`07` lists only `https://maps.app.goo.gl/iawi2pcXh889oA7TA` (Maps pin for Institute) and `https://www.instagram.com/bhaavinstitutedigital_agency/`.

### C. Zero Linkable Content Assets ("Link Magnets")
No external site has a natural reason to link to a 7-page brochure. Missing linkable assets:
- Original Delhi/West Delhi local business benchmark reports (e.g., West Delhi retail/clinic digital maturity study).
- Free practical utilities/calculators (e.g., interactive **GST compliance checklist / RoI & Ad Budget estimator** or **Website Speed / SEO readiness checklist**).
- Guest features / client co-marketing backlinks ("Website & Growth Partner: Bhaav Digital Agency" footer attribution or case-study collaboration links with existing clients `navjyotisteel.com`, `theplum.co.in`, `piorbeverages.com`, `evanshealthcare.in`).

---

## 3. Recommended Authority Building Plan (White-Hat Only)

1. **Launch Custom Domain First:** Never build permanent backlinks or citations to `2bhaav-digital-agency.vercel.app` or `REPLACE-WITH-PRODUCTION-DOMAIN`.
2. **Claim & Synchronize Top 10 Indian + B2B Citations:** Publish identical NAP (`396, 1st Floor, Bhera Enclave, Paschim Vihar, New Delhi 110087`, `+91 92663 47226`), custom domain URL, and agency category tags across LinkedIn, Justdial, Sulekha, IndiaMART, Clutch, GoodFirms, Bing Places, Apple Business Connect, YouTube (`@bhaavdigitalagency` / podcast channel link), and Instagram.
3. **Update JSON-LD `sameAs`:** Populate verified external profile URLs inside `Organization` schema across all pages so Google and LLMs reconcile the entity graph cleanly.
4. **Client & Partner Link Reciprocity (Ethical):** Request genuine editorial mentions or case-study backlinks from live clients (`Navjyoti Steel`, `PIOR Beverages`, `Evans Healthcare`, `The Plum Cottage`) and podcast studio guests (`05` Studio episodes -> YouTube show notes + guest websites linking to the episode/studio).
5. **Podcast Studio as a Natural Backlink Engine:** Guests interviewed at `Bhaav Podcast Studio` (`05`) regularly share and link to their feature page or YouTube video description (`bhaav...com/podcast-studio`), creating recurring contextual links and brand mentions that typical agencies cannot replicate.
