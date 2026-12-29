# Homepage Hero — Scroll Behaviour & Motion Stability Report

**Date:** December 29, 2026  
**Target File:** `01._home_bhaav_digital_agency/code.html`  
**Backup Created:** `_backup_hero_scroll_audit_20261229/code.html.after_6s_fix` (and pre-audit baseline `_backup_hero_6s_20261229/code.html`)  
**Browser Verified:** Live user Google Chrome (`159.0.8154.113`) via Chrome Remote Debugging (`127.0.0.1:9222`) at `http://localhost:4173/01._home_bhaav_digital_agency/code.html`

---

## 1. Automatic-Scroll Audit Result

- **No automatic-scroll bug exists when the page rests untouched at `scrollY = 0`.**
- In the Phase 1 untouched 15-second baseline (`1440×900`, `task-5109`), `window.scrollY` stayed `0` throughout `t = 352ms` to `t = 15,300ms`, `#hero-main-headline.top` stayed `353.5px`, `#hero-text-col.top` stayed `301.5px`, `#hero-grid.top` stayed `292.6px`, `<header>` stayed `top = 0, height = 73px`, and the right-side video cycled continuously with `0` changes to hero container dimensions.
- The scroll-and-return sequence observed (`00:00–00:13`) matches normal user/recording scrolling through the pinned 4-stage Apple-style hero experience (`#cinematic-hero-script`), where scrolling down triggers Stage 2 (left column fades/lifts out) and Stage 3 (centered scaled visual + Integrated Practice & In-House Divisions cards), scrolling past unpins into Section 2 (`"More Than an Agency. Your Growth Partner."`), and scrolling back up restores the hero.

---

## 2. Exact Root Causes of Jumpiness & Reproduction Steps

### Reproduction
1. Open `http://localhost:4173/01._home_bhaav_digital_agency/code.html` at `1440×900` or `1366×768` (or `390×844` mobile).
2. Scroll down slowly via mouse wheel across `#cinematic-hero-section` through Stage 3 (`Integrated Practice` / `In-House Divisions`), unpin into `"More Than an Agency. Your Growth Partner."`, and scroll back to `sy = 0`.

### Confirmed Causes
1. **1px Pin Threshold Mismatch + `anticipatePin: 1` (`#cinematic-hero-script`):**
   - Sticky `<header>` total height is `73px`, so `#cinematic-hero-pin` rests at `top = 73px` when `scrollY = 0`.
   - `ScrollTrigger` used `start: 'top 72px'` and `anticipatePin: 1`. As soon as scrolling began (`sy: 0 -> 90`), `pinTop` snapped `73 -> 72` (`-1px`), shifting `#hero-text-col` (`301.5 -> 300.5`) and `#hero-visual-frame` (`292.6 -> 291.6`), and snapped `+1px` back (`72 -> 73`) on return to `sy = 0` (`PIN_FLIPS` at `t = 15,300ms` and `t = 22,380ms` in `task-5109`).
2. **Global `html { scroll-behavior: smooth; }` Conflict with `ScrollTrigger`:**
   - Global CSS `scroll-behavior: smooth` on `<html>` animates programmatic scroll reads/restores used by GSAP `ScrollTrigger.refresh()` (`invalidateOnRefresh: true`) and browser scroll restoration, interfering with pin calculations and creating jumpiness when `sy > 0` on reload.
3. **Compounded Left-Column Vertical Offsets, `scale: 1.32 -> 1.24` Reversal, & `scrub: 0.35` Catch-Up Lag:**
   - `tl` animated `[supportCopy, ctaGroup]` (`y: -24`) AND parent `textCol` (`y: -36`) simultaneously (`-60px` stacked lift), expanded `visualStage` to `scale: 1.32`, then reversed `scale: 1.32 -> 1.24` right before unpin (`0.8..1.0`), while `scrub: 0.35` lagged behind the `fixed -> relative` unpin transition.
4. **Pre-Paint `bhaav-hero-pre` Offset on Scroll-Restored Reloads:**
   - `<head>` unconditionally added `html.bhaav-hero-pre` (`translate3d(0, 10px, 0)`) even when `window.scrollY > 2`.
5. **Mobile (`390×844`) Font-Swap Wrap (`+40px`) + `scale: 0.98` Shrink (`-5.7px`):**
   - At `390×844`, `#hero-main-headline` rendered `"We Create Experiences."` on 2 lines after `Wix Madefor Display` swapped in (`32px`, `h1H = 172px` = 4 lines), `#hero-visual-frame` shifted `-5.6px` on caption font swap (`279.3 -> 273.7` in `task-5114`), and `#hero-cinematic-mobile` used `.fromTo(visualStage, { scale: 0.98 })`, shrinking the visual stage at `DOMContentLoaded` (`358 -> 350.8px`).
6. **Missing `scroll-margin-top` on Section Anchors:**
   - `#main-content`, `#cinematic-hero-section`, and `#home-faq` had `scroll-margin-top: 0px` (`#testimonials` had `80px`).

---

## 3. Files and Selectors Modified

**Modified File:** `01._home_bhaav_digital_agency/code.html` only (no other pages or shared components altered; header height `73px`, logo `58×58px`, headline copy, and CTAs preserved).

1. **Inline `<style>` (`scroll-margin-top` & CSS smooth-scroll conflict removal):**
   - Replaced `html { scroll-behavior: smooth; }` with `#main-content, #cinematic-hero-section { scroll-margin-top: 73px; }` and `main section[id], #digital-marketing-react-root, #smart-industry-discovery, #home-faq, #testimonials { scroll-margin-top: 88px; }`.
2. **Inline Hero Critical `<style>` & Pre-Paint `<script>`:**
   - Reserved `.cinematic-hero-pin` vertical padding (`48px` `< 1024px`, `72px` `>= 1024px`) and `#hero-visual-frame` border/radius.
   - Added mobile font/container reservations: `@media (max-width: 479px)` `#hero-main-headline { font-size: clamp(1.625rem, 7vw, 1.875rem); line-height: 1.25; min-height: 118px; }`, `@media (min-width: 480px) and (max-width: 1023px)` `min-height: 132px;`, and `@media (max-width: 639px)` `#hero-support-copy { min-height: 56px; }` + `#hero-visual-frame > div:last-child { min-height: 78px; }`.
   - Scoped `html.bhaav-hero-pre` inline `<script>` to `(window.scrollY || window.pageYOffset || 0) <= 2`.
3. **Hero ScrollTrigger Timeline (`#cinematic-hero-script`):**
   - Added `getHeaderBottom()` (`Math.round(hdr.getBoundingClientRect().height)`) and bound `start: function () { return 'top ' + getHeaderBottom() + 'px'; }` on desktop, tablet, and mobile timelines.
   - Set `anticipatePin: 0` and responsive `scrub: 0.1` (`end: '+=115%'` desktop, `'+=80%'` tablet).
   - Added `computeStageScale()` (`Math.max(1.12, Math.min(1.24, (pinH - 160) / vfH))`) with monotonic scaling and a steady hold (`.to({}, { duration: 0.32 }, 0.68)` desktop / `.to({}, { duration: 0.28 }, 0.72)` tablet) instead of `1.32 -> 1.24` reverse scaling.
   - Reduced stacked left-column lift (`[supportCopy, ctaGroup]` `y: -14`, `textCol` `y: -24`) and removed `.fromTo(..., { scale: 0.98 })` on `#hero-cinematic-mobile` (`tl.to(visualStage, { scale: 1.03, y: -12 })`).

---

## 4. Handler / Animation Attribution

- `#cinematic-hero-script` inline GSAP `ScrollTrigger` timelines (`hero-cinematic-desktop`, `hero-cinematic-tablet`, `hero-cinematic-mobile`).
- `document.documentElement` inline `bhaav-hero-pre` pre-paint `<script>` and global CSS `html { scroll-behavior: smooth; }`.

---

## 5. Before / After ScrollY & Bounding-Box Measurements

| Metric / State | Before Fix (`task-5109` / `task-5114`) | After Fix (`task-5127` / `task-5142`) |
|---|---|---|
| `1440×900` Resting Hero (`sy=0`) | `h1Top=353.5`, `colTop=301.5`, `gridTop=292.6`, `pinTop=73`, `hdrH=73` | `h1Top=353.5`, `colTop=301.5`, `gridTop=292.6`, `pinTop=73`, `hdrH=73` (`0px` shift) |
| Pin Entry / Top Return Snap (`1440×900`) | `pinTop` snapped `73 -> 72` on scroll down and `72 -> 73` returning to `sy=0` (`6` total pin flips) | **`0px` snap** (`pinTop` stays `73` at `sy=0` and while pinned; `2` clean unpin/re-pin transitions only at `sy=1000..1140`) |
| `1440×900` Stage 3 Centered (`sy=560`) | `dlOp=0.55..1`, `scale=1.32 -> 1.24` bounce before unpin | `dl=[196.5..271.5] (op 0.95)`, `dr=[649..718.7] (op 0.85)`, `cap=[842.3..884.5] (op 0.71)`, `vf=[219.5..690.9]` (`0` bounce) |
| `1440×900` Return to Top (`FINAL_FRAME`) | `h1Top=353.5, colTop=301.5, vf=[292.6, 681.4, 592, 388.9]` | `h1Top=353.5, colTop=301.5, vf=[292.6, 681.4, 592, 388.9]` (exact match) |
| `1366×768` Stage 3 Peak (`sy=480`) | `vf=[155.8..641.1]`, `dr=[618.9..687.9]`, `cap=[722.7..764.9]` | `vf=[155.4..625.8]`, `dl=[132.6..207.4]`, `dr=[584.5..654]`, `cap=[710.7..752.9]`, `cls=[]`, `errs=[]` |
| `390×844` Mobile Headline & Media | `h1H=172` (4 lines wrap), `vf` shifted `594.9/279.3 -> 597.7/273.7` | `h1H=118`, `lineCounts=[1,1,1]`, `vf=[540.9..821.1, 358×280.3]` unchanged (`idleChgs=[]`, `cls=[]`, `overflow=false`) |

*(Note on `task-5142` `1440×900` idle window: external mouse-wheel input moved `sy` `0 -> 225 -> 0` between `t=3.1s–4.8s` with smooth easing and `0` pin-snap; the untouched 15s desktop window in `task-5127` with identical desktop code recorded `sy=0` continuously for all 15s.)*

---

## 6. Right-Side Media Container Stability

- `#hero-visual-frame` kept constant `592 × 388.9px` dimensions on desktop (`1440×900` and `1366×768`) and `358 × 280.3px` on mobile (`390×844`) across `<video>` playback (`vidT: 0s -> 20.5s`) with zero layout shifts (`cls=[]`).
- Scroll transformation uses compositor `transform` (`scale` / `translate`) on `#hero-visual-stage` and `#hero-visual-img` without mutating CSS `width`, `height`, `top`, `bottom`, or `margin`.

---

## 7. Floating Card & Ticker Verification

- `#hero-depth-left` ("Integrated Practice") and `#hero-depth-right` ("In-House Divisions · Podcast Studio & GST Desk") and `#hero-stage-caption` remain hidden (`opacity: 0`) at `sy = 0`, reveal via GPU `transform` + `opacity` during Stage 3 (`sy ≈ 480–560px`), never trigger layout shifts (`cls=[]`), and do not overlap the `73px` header (`dl` top `>= 132.6px` on `1366×768` and `196.5px` on `1440×900`) or `#hero-stage-caption` (`dr` bottom `654px < 710.7px` on `1366×768`, `718.7px < 842.3px` on `1440×900`).

---

## 8. Desktop, Laptop & Mobile Verification Summary

- **`1440×900` Desktop:** `cls=[]`, `errs=[]`, smooth Stage 2 -> Stage 3 -> Section 2 -> Top scroll, screenshots verified (`scroll_audit_idle_1440x900.png`, `scroll_audit_stage3_1440x900.png`, `scroll_audit_sec2_1440x900.png`).
- **`1366×768` Laptop:** `cls=[]`, `errs=[]`, clean spacing across Stage 3 (`scroll_audit_stage3_1366x768.png`).
- **`390×844` Mobile:** `idleChgs=[]`, `cls=[]`, `errs=[]`, `overflow=false`, `lineCounts=[1, 1, 1]`, `hdrH=73`, `logoW=58` (`scroll_audit_mobile_390x844.png`).
- **Anchor `scroll-margin-top`:** `#main-content` (`73px`), `#cinematic-hero-section` (`73px`), `#testimonials` (`88px`), `#home-faq` (`88px`).

---

## 9. Remaining Issues

- None observed in the homepage hero across idle, manual scroll, `1440×900`, `1366×768`, or `390×844` (`cls=[]`, `errs=[]`, `overflow=false`).
