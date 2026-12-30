# 09 — GEO / AEO / AI Search Readiness Audit

**Methodology:** Evaluated against Google Search Central's AI features guidance (where `seo-geo` emphasizes that helpful-content SEO, crawlable HTML, and entity clarity underpin AI Overviews & AI Mode, rather than `llms.txt` alone), live `search_web` entity grounding, JSON-LD inspection across `25` files, and `robots.txt` / `llms.txt` verification.

---

## 1. Honest AI Visibility Baseline Today

- **Live AI Citations Claimed Without Evidence:** None. Because no custom domain is live yet, **actual citations in Google AI Overviews, ChatGPT Search, Gemini, and Perplexity cannot be verified yet (`Not Verified`)**.
- **Live Web Grounding Check Executed (`2026-12-30`):**
  - Searching `"Bhaav Digital Agency" OR "Bhaav Institute" "Paschim Vihar"` surfaces **`Bhaav Institute` (`digitalazadi.com`, `academyfind.com`, `youtube.com`)** exclusively — training institute details only, zero agency services.
  - Searching `"Bhaav Digital" agency Delhi` surfaces **`bhaav.co.in`** (unrelated Gurugram integrated marketing/healthcare agency).
  - **Conclusion:** Without off-site entity disambiguation and a launched custom domain, AI assistants today either confuse Bhaav Digital Agency with Gurugram `bhaav.co.in` or describe `Bhaav Institute` classes instead of commercial services.

---

## 2. On-Site GEO / AEO Audit Scorecard

| Criterion | Verified Current State | Gap / Limitation Found |
|---|---|---|
| **1. Server-Rendered Crawlability & AI Bots** | 100% static SSR HTML (`01` Home `1,658w`, `03` `2,437w`, `05` `804w`, `06` `797w`); `robots.txt` explicitly allows `Googlebot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot` with `Content-Signal: search=yes, ai-input=yes`. | `robots.txt` lacks an active `Sitemap:` URL until `apply-domain.mjs` runs; `index.html` client redirect hurts root crawler landing; Bing Webmaster Tools / IndexNow (`ChatGPT Search` feed) completely unconfigured (`tier: 0`). |
| **2. `llms.txt` Quality** | Present at `/llms.txt` (`5,392` bytes); clean Markdown sections summarizing office NAP, core pages, `5` service pillars, `/blog/` guides, legal links, and Agency vs Institute separation. | Uses relative paths locally; Google explicitly states `llms.txt` does not drive Search/AI Overviews rankings — treat as an agent companion only. |
| **3. Entity & Schema Clarity** | `Organization` + `LocalBusiness` + `FAQPage` + `Service` + `BlogPosting` (`0` JSON-LD syntax errors). `02` `#agency-accountability` separates Agency from Institute. | Missing `url` (custom domain), missing verified `sameAs` agency graph (`LinkedIn`, `Clutch`, `GoodFirms`, `Justdial`, `YouTube`), missing `Person` author/founder schemas, and missing `uploadDate` on `05` `VideoObject`. |
| **4. Answer-First Citability & Evidence** | `/blog/` uses `.bhaav-answer-box` summaries and HTML comparison tables; `01`–`07` include `<details>` FAQs. | Commercial service pillars (`362–705w`) and blog articles (`376–693w`) remain brief; `04` Portfolio has **zero verified statistics or client ROI quotes** for LLMs to cite. |
| **5. Off-Site Brand Mentions** | Ahrefs/industry research cited in `seo-geo` notes off-site brand mentions (YouTube, Reddit, LinkedIn, independent lists) correlate strongly with AI citations. | Zero external mentions of `Bhaav Digital Agency` as a commercial service provider outside Instagram (`@bhaavinstitutedigital_agency`) and Institute directories (`digitalazadi.com`). |

---

## 3. Priority Actions to Unlock Google AI Overviews, ChatGPT Search, Gemini & Perplexity

1. **Launch Custom Domain + Verify Bing Webmaster Tools & IndexNow (`P0`):** ChatGPT Search and Copilot heavily depend on Bing indexation; without Bing verification, ChatGPT Search visibility lags severely.
2. **Resolve Entity Collision (`P0`):** Claim distinct `Bhaav Digital Agency — Paschim Vihar, New Delhi` profiles on LinkedIn, Justdial, Clutch, GoodFirms, and Apple/Bing Places, and wire them into JSON-LD `sameAs`.
3. **Publish Quantified Case Evidence & Named Authors (`P1`):** Replace `Bhaav Digital Agency Editorial Team` with verified human specialists (`Person` schema) and publish verified client outcomes on `04`.
4. **Deepen Citable Guides & Service Pillars (`P1`):** Expand the thin `/social-media-marketing-delhi/` (`362w`), `/blog/local-seo-delhi-ncr-guide/` (`376w`), and commercial pillars to `1,200+` words with authentic checklists, transparent scope/timeline tables, and verified Paschim Vihar screenshots (replacing `SYNERGY`/`VERTEX DIGITAL`/`SOUNDWAVE STUDIOS` visuals).
