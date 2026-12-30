# 07 — Remaining Performance Recommendations & Asset Specs (`2026-12-30`)

Batch 2 achieved **Mobile `99`** (`390×844` and `360×800`), **Desktop `100`** (`1440×900` and `1920×1080`), **`CLS = 0`**, and **`TBT <= 63 ms` mobile / `0 ms` desktop**. The items below remain outside Batch 2 code-modification constraints and represent optional future enhancements:

---

## 1. Proposed Lightweight Hero Video Transcodes (Media Requirement Spec Only)

Inspection via `ffprobe` showed [bhaav-hero.mp4](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/01._home_bhaav_digital_agency/videos/optimized/bhaav-hero.mp4) is a single **`1280×720` H.264 file (`57.17s`, `1,720 kbps`, `11.72 MiB` / `12,004.3 KB`)**. While lazy hydration kept critical-path mobile transfer at `236 KB`, users who stay on desktop or scroll/watch past `3.2s` on mobile still stream from that `11.72 MiB` source (`~3.8 MB` buffered at initial load on desktop).

If you decide to export compressed video renditions (per Section 3.8, no media was generated or invented here):
1. **Recommended Mobile Hero Video Asset (`bhaav-hero-mobile.mp4` or `.webm`):**
   - **Resolution:** `640×360` or `854×480` (matches `358–735 px` card width cleanly).
   - **Duration / Loop:** `15–20s` seamless highlight loop (instead of `57.17s`).
   - **Codec & Target Bitrate:** H.264 High@L3.1 (`CRF 26–28`, `~450–650 kbps`, `-movflags +faststart`, audio stripped `-an`), targeting **`<= 1.2–1.8 MB`** total file size.
2. **Recommended Desktop Optimized Asset (`bhaav-hero-720p.mp4` / `.webm`):**
   - **Resolution:** `1280×720`, audio stripped (`-an`), `CRF 25` (`~850–1,100 kbps`), targeting **`~3.5–5.5 MB`** total instead of `11.72 MiB`.
3. **Poster Variant (`bhaav-hero-poster-640.webp`):**
   - Lighthouse flagged `bhaav-hero-poster.webp` (`1280×720`, `30.2 KB`) as slightly oversized for `360–390 px` screens (`~9.2 KB` savings). Providing a `640×360` WebP poster variant with responsive preload (`imagesrcset`) can trim mobile LCP by another `~100–150 ms`.

---

## 2. Optional Deployment Cache Header Polish (Vercel Config — Held for Future Batch)

- [vercel.json](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/vercel.json) currently serves all `*.js` and `*.css` files with `Cache-Control: public, max-age=0, must-revalidate`. Because HTML pages already bust caches via query tokens (`?v=20261229-9`, `?v=20261226-1`), switching versioned JS/CSS to `max-age=86400, stale-while-revalidate=604800` would eliminate repeat-visit conditional revalidation round-trips. *(Deferred because `vercel.json` affects deployment configuration across all routes.)*

---

## 3. Production Edge & Real-User (`INP` / `CrUX`) Verification Post-Launch

- Local staging (`127.0.0.1:4174`) measures lab synthetic TTFB (`~12–20 ms`) rather than global CDN TTFB and real-user **CrUX `INP`** (`Interaction to Next Paint`). Once custom domain routing and Vercel production deploy are live (next batch), run WebPageTest / PageSpeed Insights field verification against the live HTTPS origin.
