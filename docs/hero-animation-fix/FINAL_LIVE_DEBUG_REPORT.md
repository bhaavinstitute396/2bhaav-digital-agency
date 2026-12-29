# Final Live Chrome Debug Report — Homepage Hero Text Stability Fix

**Date:** 2026-12-29  
**Live Browser Session:** Connected directly to the user's running Google Chrome (`PID 10936`, Chrome `159.0.8154.113`) via `DevToolsActivePort` (`ws://127.0.0.1:9222/devtools/browser/ad4314f1-446a-4714-9e17-ba1303bcf8f0`) on `http://localhost:4173/01._home_bhaav_digital_agency/code.html` (target IDs `72AA1BEE55D3768AF6AE1790FAD4BFD3` -> `7379FC1B4AF20DD227FDE4AA60AA5CA4`, `1440×683` live desktop window).  
**Backup Location:** `C:\Users\user\Desktop\bhaav agency website\_backup_hero_fix_20261229\`

---

## 1. Original Root Causes & Why the Earlier Fix Missed Them

Profiling directly inside the user's actual live Chrome tab (`steps/4921/output.txt`, `verify_live_chrome_fix.py`, and `check_3px_live.py`) caught **four concrete causes** that only reproduced together in the live browser:

1. **ScrollTrigger Pin Boundary Collision (`start: 'top 76px'` / `'top 80px'` vs. `73px` Sticky Header):**
   - After reducing the sticky header height to `72px` inner / `73px` total (`4.5rem` + `1px` border), `#cinematic-hero-section` sat at `pinTop: 73px` at `scrollY = 0`.
   - `#cinematic-hero-script` still configured ScrollTrigger with `start: 'top 76px'` (desktop & tablet) and `start: 'top 80px'` (mobile).
   - Because `73px < 76px`, GSAP ScrollTrigger immediately engaged pinning at `scrollY = 0`, snapping the **entire `#cinematic-hero-pin` container** down `+3px` (`pin: [73, 611] -> [76, 611]`) and slightly advancing `tl` scrub (`supportCopy` / `ctaGroup` shifted `1.1px` differently relative to `h1`) at `DCL` / `LOAD` (`t = 247–597 ms`).

2. **Asynchronous `bhaav-motion.css` Load (`CLS: 0.011434`):**
   - `./components/bhaav-motion.css` was loaded via `<link rel="preload" as="style" onload="this.rel='stylesheet'">`.
   - When it applied asynchronously around `t = 232 ms`, `.bm-ihb` buttons in `#hero-cta-group` changed border/padding (`+1.9px`), triggering layout shifts on `#hero-grid` and `#hero-visual-frame`.

3. **Cold First-Paint Unstyled Hero Flash (`HARD_1`: `h1H: 37px -> 192px`):**
   - On cold uncached reloads before external Tailwind styles finished applying, `#hero-main-headline > span` rendered inline at `h1H = 37px` (`l1 = l2 = l3 = 106.44px`) before snapping vertically (`+53px`, `+53px`, `-97px`, `CLS: 0.205 + 0.355`).
   - Additionally, `font-display: swap` across `#hero-eyebrow`, `#hero-support-copy`, and `#hero-visual-frame` caption caused micro vertical resizes when `Wix Madefor Display` and `Instrument Sans` finished decoding.

4. **`.bm-ihb` CSS `transition: transform` Fighting GSAP Entrance:**
   - Earlier targeting `#hero-cta-group > a` (which carries `.bm-ihb` with `transition: ... transform 180ms` in `bhaav-motion.css`) forced CSS to re-interpolate every GSAP `rAF` transform tick, stretching CTA settlement past `1.5–2.2s`.

*(Previously, `.bm-hero-rise*` CSS keyframes injected after first paint by `bhaav-motion.js` had also restarted inside GSAP `.pin-spacer` at `DOMContentLoaded` and `window.load`; that conflict remained resolved via the `firstHero.id !== "cinematic-hero-section"` guard and `html.bhaav-hero-pre` -> GSAP handoff.)*

---

## 2. Exact Files & Code Changes

Only `01._home_bhaav_digital_agency/code.html` was modified in this live-debugging pass (preserving the navbar height, logo size, copy, CTA destinations, and all other 6 pages untouched):

- **[01._home_bhaav_digital_agency/code.html](file:///c:/Users/user/Desktop/bhaav%20agency%20website/stitch_bhaav_digital_agency_website/01._home_bhaav_digital_agency/code.html):**
  1. Switched `./components/bhaav-motion.css?v=20261228-11` from async `preload/onload` to synchronous `<link rel="stylesheet">`.
  2. Added inline critical hero CSS in `<head>` `<style>` for `#hero-grid`, `#hero-text-col`, `#hero-eyebrow` (`min-height: 28px`), `#hero-main-headline` & `> span` (`min-height: 192px` desktop / `height: 60px` per line), `#hero-support-copy` (`min-height: 28px`), `#hero-cta-group .hero-cta-enter`, `#hero-visual-img`, and `#hero-visual-frame > div:last-child` (`min-height: 55px`), plus updated `.cinematic-hero-pin` `min-height: calc(100vh - 4.5rem)` to match the `72px` header bar.
  3. Wrapped `#hero-cta-group` anchors inside `<div class="hero-cta-enter flex flex-wrap items-center gap-gutter-md">` and pointed both `html.bhaav-hero-pre` and `#cinematic-hero-script`'s `flatEnterTargets` to `.hero-cta-enter` so `.bm-ihb` hover transitions never collide with GSAP.
  4. Updated desktop, tablet, and mobile ScrollTrigger `start` boundaries inside `#cinematic-hero-script` from `'top 76px'` / `'top 80px'` to `'top 72px'` so pinning never triggers at `scrollY = 0` (`pinTop: 73px > 72px`).

---

## 3. Before / After Observations in Live Chrome (`steps/4921` vs. `steps/4980`)

### Before This Live Fix (`steps/4921/output.txt`, live Chrome `1440×683`)
- `HARD_1`–`HARD_10` / `NORMAL_1`–`NORMAL_5`: Persistent `+3.00px` jump on `l1`/`l2`/`l3` (`321.03 -> 324.03`) and `+1.87px` jump on `sup`/`cta` (`471.03 -> 472.9`, `527.03 -> 528.9`) caused by `pinTop` jumping `73 -> 76` on ScrollTrigger init, plus `hero_cls: 0.01242` on `['hero-grid', 'hero-visual-frame']` in `NORMAL_4`.

### After This Live Fix (`steps/4980/output.txt`, live Chrome target `7379FC1B4AF20DD227FDE4AA60AA5CA4`)
- **10 Consecutive Hard Refreshes (`HARD_1`–`HARD_10`, `cacheDisabled: true`, `ignoreCache: true`):**
  - `revs`: `[]` across all 10 runs (0 downward jumps, 0 animation restarts)
  - `pinTop`: `73 -> 73` across all 10 runs (0px container shift)
  - `h1H`: `(192, 192)` across all 10 runs
  - `l1`: `255.03 -> 245.03`, `sup`: `471.03 -> 461.03`, `cta`: `527.03 -> 517.03` (monotonic `10px -> 0px` single-pass ease, `pre: False`)
  - `hero_cls`: `[]`, `all_cls`: `[]` (`0` layout shifts across all 10 hard refreshes)
  - `bad`: `[]` (`0` failed local requests across all 10 hard refreshes; `HARD_1`–`HARD_9` had `errs: []`, `HARD_10` logged one transient `Uncaught (in promise)` with `bad=[]`)
- **5 Consecutive Normal Refreshes (`NORMAL_1`–`NORMAL_5`, cached):**
  - `revs`: `[]`, `pinTop`: `73 -> 73`, `h1H`: `(192, 192)`, `hero_cls`: `[]`, `all_cls`: `[]`, `errs`: `[]`, `bad`: `[]` across all 5 runs.
- **Viewport Checks in Live Chrome:**
  - `1440×900`: `revs=[]`, `h1H=(192,192)`, `pinTop=(73->73)`, `l1=(363.53->353.53)`, `sup=(579.53->569.53)`, `cta=(635.53->625.53)`, `hero_cls=[]`, `all_cls=[]`, `errs=[]`, `bad=[]`
  - `1366×768`: `revs=[]`, `h1H=(192,192)`, `pinTop=(73->73)`, `l1=(297.53->287.53)`, `sup=(513.53->503.53)`, `cta=(569.53->559.53)`, `hero_cls=[]`, `all_cls=[]`, `errs=[]`, `bad=[]`
  - `390×844` (Mobile): `revs=[]`, `h1H=(172,172)`, `pinTop=(73->73)`, `l1=(183->173)`, `sup=(379->369)`, `cta=(463->453)`, `hero_cls=[]`, `all_cls=[]`, `errs=[]`, `bad=[]`

---

## 4. Remaining Notes

- `HARD_10` emitted a single transient `Uncaught (in promise)` runtime event during rapid back-to-back cache-disabled reloads while `bad=[]` and `all_cls=[]`; `HARD_1`–`HARD_9`, `NORMAL_1`–`NORMAL_5`, and all three viewport tests reported `errs=[]`.
- Nothing was committed, pushed, or deployed; only the homepage hero (`01._home_bhaav_digital_agency/code.html`) was modified in this pass.
