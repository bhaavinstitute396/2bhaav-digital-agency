# 04 — Before vs. After Median Comparison (`2026-12-30`)

All values compare **3-run medians** captured on the identical local Brotli/Gzip staging environment (`http://127.0.0.1:4174/01._home_bhaav_digital_agency/code.html`) before and after Batch 2 optimizations.

---

## 1. Primary Summary Table (Requested Metrics)

*Mobile row reflects primary target viewport `390×844`; Desktop row reflects primary laptop/desktop `1440×900` (full 4-viewport breakdown in Section 2).*

| Metric | Before (Median) | After (Median) | Difference | Target Status |
| :--- | ---: | ---: | ---: | :--- |
| **Mobile Performance (`390×844`)** | `77` *(72 / 96 / 77)* | **`99`** *(99 / 97 / 99)* | **`+22 pts`** | Meets target (`>= 90–95+`) |
| **Desktop Performance (`1440×900`)** | `100` *(89 / 100 / 100)* | **`100`** *(100 / 100 / 100)* | **`0`** *(eliminated `89` spike)* | Meets target (`>= 95+`) |
| **Mobile LCP (`390×844`)** | `1,996 ms` | `2,153 ms` | `+157 ms` *(stabilized within `2.12–2.17s`)* | Meets target (`<= 2.5s`) |
| **Mobile FCP (`390×844`)** | `1,237 ms` | `1,236 ms` | `-1 ms` | Fast (`~1.24s`) |
| **Mobile TBT (`390×844`)** | `878 ms` *(peak `1,694 ms`)* | **`40 ms`** *(max `58 ms`)* | **`-838 ms` (-95.4%)** | Meets target (`<= 200 ms`) |
| **Mobile CLS (`390×844`)** | `0` | **`0`** | `0` | Meets target (`<= 0.1`) |
| **Mobile Speed Index (`390×844`)** | `2,588 ms` | **`1,785 ms`** | **`-803 ms` (-31.0%)** | Improved substantially |
| **Mobile Total Transfer (`390×844`)** | `3,697 KB` *(peak `5,489 KB`)* | **`236 KB`** | **`-3,461 KB` (-93.6%)** | Massive critical-path reduction |

*Note on Mobile LCP (`1,996 ms -> 2,153 ms`):* Baseline run r1 painted text LCP (`1,395 ms`) and r3 (`2,378 ms`), whereas all 3 post runs consistently painted the `30.6 KB` hero poster as LCP at `2,119–2,173 ms` (`<= 2.5s` goal, zero variance spikes above `2.18s`). Further LCP reduction below `2.0s` would primarily come from responsive mobile poster sizing (~`12–15 KB` `640×360` variant) or inline critical CSS.

---

## 2. Full 4-Viewport Median Comparison (`390×844`, `360×800`, `1440×900`, `1920×1080`)

| Viewport | Perf Before -> After | LCP Before -> After | FCP Before -> After | TBT Before -> After | SI Before -> After | Transfer Before -> After | Video KB Before -> After | Reqs Before -> After |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`mob-390x844`** | `77` -> **`99`** | `1,996` -> `2,153 ms` | `1,237` -> `1,236 ms` | `878` -> **`40 ms`** | `2,588` -> **`1,785 ms`** | `3,697` -> **`236 KB`** | `3,332` -> **`0 KB`** | `28` -> `25` |
| **`mob-360x800`** | `96` -> **`99`** | `2,338` -> **`2,134 ms`** | `1,244` -> `1,238 ms` | `113` -> **`63 ms`** | `1,784` -> **`1,543 ms`** | `3,377` -> **`236 KB`** | `3,012` -> **`0 KB`** | `28` -> `25` |
| **`desk-1440x900`** | `100` -> **`100`** *(r1 `89->100`)* | `636` -> **`499 ms`** | `359` -> `351 ms` | `61` -> **`0 ms`** | `802` -> **`673 ms`** | `5,523` -> **`4,180 KB`** | `5,121` -> `3,777 KB` | `29` -> `29` |
| **`desk-1920x1080`** | `100` -> **`100`** *(r3 `69->100`)* | `646` -> **`495 ms`** | `371` -> `352 ms` | `3` -> **`0 ms`** *(peak `1,090->0`)* | `889` -> **`627 ms`** | `3,542` -> `4,180 KB` | `3,140` -> `3,777 KB` | `29` -> `29` |

---

## 3. Side-by-Side Screenshot Evidence

| Viewport | Before | After |
| :--- | :--- | :--- |
| **Mobile `390×844`** | [before-390x844.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-2-homepage-performance-2026-12-30/screenshots/before/before-390x844.png) | [after-390x844.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-2-homepage-performance-2026-12-30/screenshots/after/after-390x844.png) |
| **Mobile `360×800`** | [before-360x800.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-2-homepage-performance-2026-12-30/screenshots/before/before-360x800.png) | [after-360x800.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-2-homepage-performance-2026-12-30/screenshots/after/after-360x800.png) |
| **Desktop `1440×900`** | [before-1440x900.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-2-homepage-performance-2026-12-30/screenshots/before/before-1440x900.png) | [after-1440x900.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-2-homepage-performance-2026-12-30/screenshots/after/after-1440x900.png) |
| **Desktop `1920×1080`** | [before-1920x1080.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-2-homepage-performance-2026-12-30/screenshots/before/before-1920x1080.png) | [after-1920x1080.png](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/docs/batch-2-homepage-performance-2026-12-30/screenshots/after/after-1920x1080.png) |
