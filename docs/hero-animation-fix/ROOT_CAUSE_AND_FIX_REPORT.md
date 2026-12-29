# Homepage Hero Left-Column Vertical Jump — Root Cause & Verification Report

**Date:** December 29, 2026  
**Target File:** `01._home_bhaav_digital_agency/code.html`  
**Backup Created:** `_backup_hero_6s_20261229/code.html`  
**Verified Browser:** Live user Google Chrome (`159.0.8154.113`) via Chrome Remote Debugging (`127.0.0.1:9222`) against `http://localhost:4173/01._home_bhaav_digital_agency/code.html`

---

## 1. Exact Root Causes Identified in Live Chrome

### Root Cause 1: GSAP `ScrollTrigger` Hero Pin (`pin: pinEl`, `start: 'top 72px'`, `anticipatePin: 1`) + Scroll Restoration + Upward Left-Column Scrub (`y: -36, opacity: 0`)
- Inside `#cinematic-hero-script` (`01._home_bhaav_digital_agency/code.html`), `#cinematic-hero-pin` was pinned via GSAP `ScrollTrigger` (`pin: pinEl`, `start: 'top 72px'`, `end: '+=125%'`, `anticipatePin: 1`, `invalidateOnRefresh: true`), while `#hero-support-copy`, `#hero-cta-group` (`y: -24, opacity: 0`) and `#hero-text-col` (`y: -36, opacity: 0`) were scrubbed upward from scroll progress `0`.
- Because `#cinematic-hero-section` rests at `top: 73px` (right below the `73px` sticky header), `start: 'top 72px'` sat only `1px` away from triggering fixed pinning.
- Whenever Chrome restored a non-zero scroll position on refresh (`history.scrollRestoration = 'auto'`) or during scroll/refresh recalculations:
  1. Initial paint rendered at `scrollY = 0` or unpinned relative flow; once scroll restored (e.g. `t = 488ms` in `C_SCROLL_RESTORE_SY120` or `t = 57ms–298ms` in `1440x900_SY450_RELOAD`), `#hero-text-col` jumped vertically UP (from `193px` to `73px` at `sy=120`, and completely above the viewport to `-125.5px` / `-73.5px` at `sy=427`).
  2. When `ScrollTrigger` ticked on the next frame (`t = 585ms` / `t = 298ms`), `#cinematic-hero-pin` switched from `position: relative` to `position: fixed; top: 72px`, snapping `#hero-text-col` back down into frame (`-125.5px -> +264.5px`, `73px -> 192px`) and then scrubbing `transform: translateY(-36px)` and `opacity: 0` (`colOp: 0.0069` at `sy=200`).

### Root Cause 2: Pre-Paint Vertical Offset (`html.bhaav-hero-pre`) & Delayed `DOMContentLoaded` GSAP Entrance
- `<head>` added `html.bhaav-hero-pre`, shifting `#hero-eyebrow`, `#hero-main-headline > span`, `#hero-support-copy > .hero-copy-line`, and `#hero-cta-group > .hero-cta-enter` down by `translate3d(0, 10px, 0)`, then `#cinematic-hero-script` removed the class on `DOMContentLoaded` and tweened `y: 10 -> 0` over `0.56s + stagger` (occurring up to `t ≈ 2.9s–3.1s` under throttled load).

### Root Cause 3: Mobile (`390×844`) Font-Swap Height Jump (`+40px` + `-5.6px`)
- On `< 480px`, `#hero-main-headline` rendered `"We Create Experiences."` on 1 line in the fallback font (`132px` total height at `t = 283ms`), then wrapped to 2 lines once `Wix Madefor Display` swapped in at `32px` (`t = 538ms`), shifting `#hero-main-headline` from `132px` to `172px` (`+40px`) and pushing `#hero-support-copy`, `#hero-cta-group`, `#hero-visual-frame`, and `#cinematic-hero-pin` down `+40px`.
- At `t = 738ms` (`FONTS_READY`), `#hero-visual-frame` shifted another `-5.6px` (`279.3px` -> `273.7px`) on font swap in the bottom caption strip.

---

## 2. Changes Implemented (`01._home_bhaav_digital_agency/code.html` Only)

1. **Removed GSAP `pin: pinEl`, `anticipatePin`, `.pin-spacer`, and left-column upward fade/translate from `#cinematic-hero-script`:**
   - Replaced pinned desktop/tablet `ScrollTrigger` timelines with a non-pinned `hero-ambient-parallax` `ScrollTrigger` (`scrub: 0.5`) affecting only ambient background orbs (`#hero-orb-1`, `#hero-orb-2`) and subtle `#hero-visual-img` scale (`1.04`).
   - Added `gsap.set([textCol, supportCopy, ctaGroup].filter(Boolean), { clearProps: 'transform,opacity' })` so `#hero-text-col` remains statically anchored in normal document flow.
2. **Removed `html.bhaav-hero-pre` pre-paint vertical shift and `DOMContentLoaded` `y: 10 -> 0` tween:**
   - Deleted the inline `<script>` adding `html.bhaav-hero-pre` and its CSS `translate3d(0, 10px, 0)` rules, plus removed `will-change: transform, opacity` from `.cinematic-hero-text`.
3. **Reserved Hero & Mobile Font Metrics in Critical Inline `<style>`:**
   - Reserved `.cinematic-hero-pin` vertical padding (`48px` mobile/tablet, `72px` at `>=1024px`) and `#hero-visual-frame` border/radius before `bhaav-tailwind.css` loads.
   - Added `@media (max-width: 479px)` (`font-size: clamp(1.625rem, 7vw, 1.875rem); line-height: 1.25; min-height: 118px;`) and `@media (min-width: 480px) and (max-width: 1023px)` (`min-height: 132px;`) on `#hero-main-headline` so all three headline sentences remain strictly single-line without wrapping on webfont swap.
   - Added `@media (max-width: 639px)` reservations for `#hero-support-copy { min-height: 56px; }` and `#hero-visual-frame > div:last-child { min-height: 78px; }`.

No other sections or pages (`02`–`07`) were modified. Logo (`58×58px`), header height (`73px`), hero copy, and CTA buttons remain unchanged.

---

## 3. Before vs. After Measurements (Live Chrome, Full 0–6.2s Window)

| Scenario | Before Fix | After Fix |
|---|---|---|
| `1440×900` Cold Hard Refresh (5 runs × 6.2s) | `scrollHeight` shifted `14075 -> 13054 -> 13069 -> 14194`; GSAP added `.pin-spacer` (`colTx: none -> matrix(...)`) | **5/5 runs:** `chgs=0` across all 7 hero elements, `errs=0`, `overflow=False`, `lines1=True`, `pinSpacer=False`, `cls=0` (`0.000261` detached-node entry on `COLD_1`, `0` on `COLD_2`–`COLD_5`) |
| `1440×900` Normal Refresh (5 runs × 6.2s) | GSAP entrance + pin spacer setup | **5/5 runs:** `cls=0`, `chgs=0`, `errs=0`, `overflow=False`, `lines1=True`, `pinSpacer=False` |
| `1366×768` Cold + Normal Refresh (6.2s each) | GSAP pin spacer + `colTx` mutation | **2/2 runs:** `cls=0`, `chgs=0`, `errs=0`, `overflow=False`, `lines1=True`, `pinSpacer=False` |
| `390×844` Mobile Cold + Normal Refresh (6.2s each) | `#hero-main-headline` jumped `132px -> 172px` (`+40px`) at `t=538ms`; `#hero-visual-frame` shifted `279.3px -> 273.7px` (`-5.6px`) at `t=738ms` | **2/2 runs:** `cls=0`, `chgs=0`, `errs=0`, `overflow=False`, `lines1=True`, `hdrH=73`, `logo=[58,58]` |
| `1440×900` Reload While Scrolled (`sy=450` / `sy=120`) | `#hero-text-col` jumped `-125.5 -> +264.5` (`+390px`) and faded to `opacity: 0` (`colTx: -36px`) when `pinEl` flipped `relative -> fixed` | `pinPos` stayed `relative` (no fixed-pin snap-back, no opacity fade-out, no `-36px` shift) |

### Verified Screenshots
- `hero_6s_verified_1440x900.png`
- `hero_6s_verified_1366x768.png`
- `hero_6s_verified_390x844.png`

---

## 4. Remaining Issues
- None observed in the homepage hero across `1440×900`, `1366×768`, and `390×844` over `0–6.2s` refreshes (`errs=0`, `overflow=False`, `chgs=0`).
