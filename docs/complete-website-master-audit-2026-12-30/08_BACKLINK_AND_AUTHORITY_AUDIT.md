# 08 — Backlink Profile & Domain Authority Audit

**Tooling & Data Honesty:**
- `backlinks_auth.py --check --json` confirmed **`tier: 0` (`Basic: Common Crawl + Verify only`)**: `BING_WEBMASTER_API_KEY` is missing; `Ahrefs`, `Semrush`, `Majestic`, and `DataForSEO Backlinks` are unavailable.
- Custom domain has not launched (`domain-config.json` `productionDomain: ""`). Therefore, **exact backlink counts, DR/DA scores, anchor text distributions, and competitor referring-domain gaps for Bhaav Digital Agency are `Not Verified`**.

---

## 1. Observable Benchmark & Entity Evidence

- **Common Crawl Web Graph Check (`commoncrawl_graph.py`, `cc-main-2026-oct-nov-dec`):**
  - `digitalazadi.com` (`Bhaav Institute` host): `in_crawl: true`, `PageRank: 3.14e-8` (rank `#1,192,808`).
  - Established Delhi peer `pagetraffic.in`: `in_crawl: true`, `PageRank: 2.00e-8` (rank `#2,001,083`).
  - West Delhi peer `mayankdigitallabs.in`: `in_crawl: true`, `PageRank: 5.32e-9` (rank `#13,027,735`).
  - Namesake `bhaav.co.in` (Gurugram): scan exceeded Common Crawl `500 MiB` ranking download limit; live `search_web` confirms active Gurugram agency presence (`inc42.com`, `gbusiness.co`, `academyfind.com`).
- **Off-Site Profile Gap Today:** Zero verified public listings exist for **Bhaav Digital Agency (Paschim Vihar, New Delhi)** on LinkedIn Company Pages, Justdial, Sulekha, IndiaMART, Clutch, GoodFirms, Bing Places, or Apple Business Connect. Zero backlinks should be built to preview URLs (`2bhaav-digital-agency.vercel.app`) prior to custom domain launch.

---

## 2. Legitimate Backlink & Citation Opportunity Matrix (Do NOT Execute Without Owner Approval)

All directory tiers/costs below were verified via public web sources (`docs/seo-growth-project-2026-12-30/BACKLINK_PROSPECTS_AND_OUTREACH_PLAN.md` & `BACKLINK_PROSPECTS.csv`):

| Opportunity / Website | Opportunity Type | Relevance | Public Setup / Submission Path | Verified Requirements | Verified Cost Model | Priority | Outreach / Claim Approach |
|---|---|---|---|---|---|---|---|
| **LinkedIn Company Page** (`linkedin.com`) | Brand Entity Profile | **Critical** (separates Bhaav Delhi from `bhaav.co.in` Gurugram) | `linkedin.com/company/setup/new/` | Official custom domain, logo, Paschim Vihar address, agency team profiles | **Free** | **P0** | Publish distinct *"Bhaav Digital Agency · Paschim Vihar, New Delhi"* page linking to custom domain. |
| **Bing Places for Business** (`bingplaces.com`) | Local Search & Copilot Citation | **High** (feeds Bing Maps + ChatGPT Search) | `bingplaces.com` | Microsoft account + GBP import or verified Paschim Vihar NAP + live URL | **Free** | **P0** | Sync immediately after domain launch & link Bing Webmaster Tools. |
| **Apple Business Connect** (`businessconnect.apple.com`) | Local Map & Siri Card | **High** | `businessconnect.apple.com` | Apple ID + address verification + domain URL | **Free** | **P0** | Claim office card for `396 Bhera Enclave` after domain goes live. |
| **Justdial (`justdial.com`)** | Local Indian Directory Citation | **Critical** (ranks top 3 in Paschim Vihar SERPs) | `justdial.com/Free-Listing` | Mobile OTP + Paschim Vihar NAP + Digital Marketing, Web Dev, Video Studio, GST categories | **Free basic listing** (paid lead ads optional) | **P0** | Claim agency profile distinct from course institute; add studio & team photos. |
| **Client Co-Marketing & Attribution (`navjyotisteel.com`, `theplum.co.in`, `piorbeverages.com`, `evanshealthcare.in`)** | Editorial / Partner Portfolio Link | **High** (verified live builds by Bhaav) | Direct client contacts | Written client permission for optional site partner credit or co-published case brief | **Free** | **P0** | Request optional website credit + 2-line quote after sharing upgraded `04` Portfolio briefs. |
| **IndiaMART (`indiamart.com`)** | B2B Service Catalog Citation | **High** (Delhi B2B Web/SEO/WhatsApp API buyers) | `seller.indiamart.com` | Indian mobile OTP + GST/business address + min 3 catalog listings | **Free seller listing** (TrustSEAL ~₹40k+/yr optional) | **P1** | List B2B website development, WhatsApp API & SEO packages on free tier first. |
| **GoodFirms (`goodfirms.co`)** | B2B Agency Directory & Reviews | **High** | `goodfirms.co/get-listed` | 4-step verification, custom domain, portfolio samples, client reviews | **Free ($0)**; PRO `$49/mo` optional | **P1** | Apply once custom domain, founder bios & client quotes are live. |
| **DesignRush (`designrush.com`)** | Global Agency Marketplace | **Medium-High** | `designrush.com/agency-listing` | Official website, agency bio (50–150 words), India address, client builds | **Free plan**; sponsored tiers optional | **P1** | Submit clean agency profile post-launch. |
| **Clutch.co (`clutch.co`)** | High-Trust B2B Review Platform | **High** (AI & enterprise trust signal) | `clutch.co/get-listed` | Custom domain + client reference interviews; **Note:** free profile omits direct followed website link from directory pages | **Free basic profile**; Verified Badge ~`$499/yr` | **P1** | Build verified agency client reviews on free profile before considering paid badge. |
| **Bhaav Podcast Studio Guests (`YouTube` & Guest Websites)** | Content-Earned PR & Editorial Links | **High** (unique local moat) | Direct guest invites (`05` Studio) | Publish episode recap/show notes on site + YouTube descriptions linking back to episode URL | **Free** | **P1** | Invite Delhi business owners/founders to record 20-min spots at Bhera Enclave & share episode embeds. |
| **Sulekha Delhi (`sulekha.com`)** | Indian Local Service Aggregator | **Medium** | `sulekha.com/business-listing` | Business OTP verification + Delhi service categories | **Free profile** (paid coin wallet for leads) | **P2** | Claim NAP citation cleanly without mandatory lead spend initially. |
| **Sortlist (`sortlist.com`)** | B2B Matchmaking Directory | **Medium** | `sortlist.com/agencies` | Portfolio + reviews | **Free (€0/mo)** basic profile (leads/Sortlist+ paid) | **P2** | Secondary citation once `GoodFirms`/`Clutch` are complete. |
| **Delhi Business Associations / Guest Articles / Original Data Studies** | Digital PR & Editorial Guest Bylines | **High** (long-term DR growth) | Chamber/startup/trade publications | Non-promotional original local data (e.g., West Delhi SMB digital adoption checklist) | **Free** (editorial outreach) | **P2** | Publish original research guides in `/blog/` first so outreach pitches a concrete citable study. |
