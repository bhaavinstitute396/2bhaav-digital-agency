# Core Web Vitals, Performance & SXO Report

**Date:** December 30, 2026  
**Skills Applied:** `seo-performance` (agent criteria), `seo-sxo`, `seo-agentic`

---

## 1. Live Chrome Measured Core Web Vitals Proxy & Layout Stability (`task-5307`)

Measured across all 10 routes on Desktop (`1440×900`) and all 7 primary routes on Mobile (`390×844`) after all SEO/schema/copy edits:

| Page | Desktop `1440×900` LCP (ms) | Desktop CLS | Mobile `390×844` LCP (ms) | Mobile CLS | Horizontal Overflow | Console Errors | Status |
|---|---|---|---|---|---|---|---|
| `01` Home | `1,008 ms` (`VIDEO#hero-visual-img`) | `0` | `208 ms` (`VIDEO#hero-visual-img`) | `0` | `False` | `0` | **PASS** |
| `02` About Us | `200 ms` (`IMG`) | `0` | `120 ms` (`P`) | `0` | `False` | `0` | **PASS** |
| `03` Services | `188 ms` (`IMG`) | `0` | `148 ms` (`P`) | `0` | `False` | `0` | **PASS** |
| `04` Portfolio | `264 ms` (`P`) | `0` | `160 ms` (`P`) | `0` | `False` | `0` | **PASS** |
| `05` Podcast Studio | `304 ms` (`IMG`) | `0` | `116 ms` (`P`) | `0` | `False` | `0` | **PASS** |
| `06` GST Services | `260 ms` (`IMG`) | `0` | `164 ms` (`IMG`) | `0` | `False` | `0` | **PASS** |
| `07` Contact Us | `208 ms` (`H1`) | `0` | `132 ms` (`P`) | `0` | `False` | `0` | **PASS** |
| `legal/privacy-policy.html` | `96 ms` (`P`) | `0` | — | — | `False` | `0` | **PASS** |
| `legal/terms.html` | `100 ms` (`P`) | `0` | — | — | `False` | `0` | **PASS** |
| `404.html` | `96 ms` (`H1`) | `0` | — | — | `False` | `0` | **PASS** |

*(Note: Live Chrome navigation on `localhost:4173` reflects local static serving speed; real-user CrUX / field INP & LCP require production traffic on the final custom domain.)*

---

## 2. SXO & Conversion Experience Improvements Implemented

1. **GST Card -> Consultation Dropdown Pre-Selection (`06`):** Clicking `"Request a Consultation"` on any of the 8 GST/Business service cards now pre-selects that exact service in `#gst-service` before scrolling to `#gst-consultation`. Verified live (`Company Registration` auto-selected, form submitted, summary `len=812` displayed). **FIXED AND VERIFIED**
2. **Accessible CTA Disambiguation (`01`, `04`, `06`):** Repeated card CTAs (`Explore Category`, `Explore Services`, `View Project`, `Request a Consultation`) now carry service/project-specific `aria-label` attributes for screen readers and browser agents. **FIXED AND VERIFIED**
3. **Hero Scroll Smoothness & Mobile Headline Stability (`01`):** Preserved the 4-stage Apple-style pinned scroll showcase without `1px` entry snaps (`start: () => 'top ' + getHeaderBottom() + 'px'`), without `scale: 1.32 -> 1.24` reversal or global `scroll-behavior: smooth` conflicts, and with mobile `< 480px` 3-line headline metrics (`lineCounts=[1,1,1]`, `cls=0`). **PASS**
4. **Portfolio Filter, Services Search & Contact Map (`03`, `04`, `07`):** Verified live in Chrome: `03` `#service-search` `"Shopify"` filter (`visibleCards=2`), `04` `.filter-btn[data-filter="website"]` (`3` cards), and `07` `#contact-map-trigger` (`mapIframe=true`) + `#enquiry-form` submit (`len=327`). **PASS**
5. **Preserved Assets & Visual Fidelity:** Liquid Glass Navbar (`73px` height, `58×58px` logo), FuzzyGaze footer (`01`–`06`), StretchyFooter (`01`–`06`, `legal/*`), and Silk Ribbon (`07`) all remain intact with `0` regressions. **PASS**
