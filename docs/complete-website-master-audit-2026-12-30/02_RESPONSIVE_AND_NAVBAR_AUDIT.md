# 02 — Complete Responsive & Shared Navbar Audit (11 Viewports × 7 Core + 14 Growth Pages)

**Primary Evidence Sources:**
- Live 11-viewport × 7-page Chrome CDP sweep (`audit_shared_navbar.py`, [shared-navbar-audit-2026-12-30/SHARED_NAVBAR_AUDIT.md](../shared-navbar-audit-2026-12-30/SHARED_NAVBAR_AUDIT.md))
- Additional 3-viewport live check (`1440`, `768`, `390`) covering service pillars and blog hub (`audit_master_uiux_capture.py`)

---

## 1. Site-Wide Responsive Behavior Across All 11 Viewport Widths

Verified across all **7 core pages** at **`1920`, `1440`, `1366`, `1024`, `1023`, `900`, `768`, `767`, `430`, `390`, `360`px** (plus `768px` spot-check on `/seo-services-delhi/`, `/website-development/`, `/blog/`):

| Viewport Width | Document Horizontal Overflow | Sticky Header Height | Desktop Pill (`#liquid-navbar-mount`) | Pill Labels Visible? | `Get a Quote` CTA | Mobile Hamburger (`#mobile-menu-toggle`) | Overlap Detected? | Status |
|---|---|---|---|---|---|---|---|---|
| `1920px` | `false` (`0px`) | `73px` | Visible (`w=759px`) | Yes | Visible | Hidden (`none`) | No | **PASS** |
| `1440px` | `false` (`0px`) | `73px` | Visible (`w=759px`) | Yes | Visible | Hidden (`none`) | No | **PASS** |
| `1366px` | `false` (`0px`) | `73px` | Visible (`w=759px`) | Yes | Visible | Hidden (`none`) | No | **PASS** |
| `1024px` | `false` (`0px`) | `73px` | Visible (`w=665px`) | Yes (condensed `12px`) | Visible | Hidden (`none`) | No | **PASS** |
| **`1023px`** | `false` (`0px`) | `73px` | **Visible (`w=309px`)** | **No (`compact=true`, icon-only)** | Visible | **Visible (`44×44px`)** | No | **FAIL — DUAL NAV** |
| **`900px`** | `false` (`0px`) | `73px` | **Visible (`w=309px`)** | **No (`compact=true`, icon-only)** | Visible | **Visible (`44×44px`)** | No | **FAIL — DUAL NAV** |
| **`768px`** | `false` (`0px`) | `73px` | **Visible (`w=309px`)** | **No (`compact=true`, icon-only)** | Visible | **Visible (`44×44px`)** | No | **FAIL — DUAL NAV** |
| `767px` | `false` (`0px`) | `73px` | Hidden (`none`) | N/A | Visible | Visible (`44×44px`) | No | **PASS** |
| `430px` | `false` (`0px`) | `73px` | Hidden (`none`) | N/A | Hidden (`<640px`, in drawer) | Visible (`44×44px`) | No | **PASS** |
| `390px` | `false` (`0px`) | `73px` | Hidden (`none`) | N/A | Hidden (`<640px`, in drawer) | Visible (`44×44px`) | No | **PASS** |
| `360px` | `false` (`0px`) | `73px` | Hidden (`none`) | N/A | Hidden (`<640px`, in drawer) | Visible (`44×44px`) | No | **PASS** |

---

## 2. Root Cause of the `768px–1023px` Dual-Navbar Bug (All 21 Indexable Pages)

The dual navigation bar occurs on **every core page (`01`–`07`) AND every new service/blog page (`14` growth pages)** because the show-desktop rule starts at **`768px`** (`md`) while the hide-mobile rule triggers at **`1024px`** (`lg`):

1. **HTML (`21` files):** `#liquid-navbar-mount` carries `class="hidden md:flex ..."`, whereas `#mobile-menu-toggle` and `#mobile-menu` carry `class="lg:hidden ..."`.
2. **CSS (`01._home_bhaav_digital_agency/components/liquid-glass-navbar.css`):**
   - `L88-L92`: `@media (min-width: 768px) { #liquid-navbar-mount { display: flex; } }`
   - `L178-L182`: `@media (min-width: 1024px) { #mobile-menu-toggle { display: none; } }`
   - `L472-L481`: `@media (max-width: 1023px)` hides `.nimbus-label` with `clip: rect(0 0 0 0)`, producing the 309px unlabeled 7-icon pill.
3. **JS (`01._home_bhaav_digital_agency/components/LiquidNavbarMount.js`):**
   - `L187`: `desktopMq = window.matchMedia("(min-width: 768px)")`
   - `L221`: `mqCompact = window.matchMedia("(max-width: 1023px)")`
4. **Compiled Tailwind (`bhaav-tailwind.css`):** `.lg:flex` (`@61141`) and `.lg:hidden` (`@61164`) are both already compiled; `.md:hidden` is **not** compiled.

---

## 3. Additional Responsive, Drawer & Keyboard Findings

- **No `Escape`-to-Close Support:** Confirmed live on all 7 core pages — pressing `Escape` with `#mobile-menu` open leaves `hidden` unset and `aria-expanded="true"`.
- **Stale State on `768px -> 1024px` Resize:** Opening `#mobile-menu` at `768px` and resizing to `1024px` hides the drawer visually via `.lg:hidden` without setting `hidden` or resetting `#mobile-menu-toggle` `aria-expanded="false"`.
- **Mobile Touch Targets:** `#mobile-menu-toggle` (`44×44px`) and `[data-gst-preselect]` on `06` (`44px`) meet `44px` guidelines. Remaining small inputs (`16×16` visual checkboxes on `05`/`07` wrapped inside larger clickable `<label>` containers) and inline paragraph text links (`16–22px` height, inline prose exception) account for flagged `<24px` bounding boxes at `390px`.
- **Animation CLS:** Fresh Chrome load CLS on desktop (`1440px`) and tablet (`768px`) measured `0.0000` across `03, 05, 06, 07` (`0.000261` on `01` Home `1440px`; `0.000189` on `04` Portfolio `768px`).

**Screenshot Proof:** [01-home-768.png](screenshots/01-home-768.png) | [nav-01_home-1023.png](../shared-navbar-audit-2026-12-30/screenshots/nav-01_home-1023.png) | [nav-01_home-768-drawer-open.png](../shared-navbar-audit-2026-12-30/screenshots/nav-01_home-768-drawer-open.png)

---

## 4. Recommended Single Consistent Strategy

Adopt **`1024px` (`lg`)** across all **21 indexable pages** + `liquid-glass-navbar.css` + `LiquidNavbarMount.js` (`hidden lg:flex`, `@media (min-width: 1024px)`, `desktopMq = matchMedia("(min-width: 1024px)")`), add an `Escape` listener returning focus to `#mobile-menu-toggle`, and call `closeMobileMenu()` when entering `>=1024px`. This requires zero Tailwind recompilation, eliminates WebGL shader init on tablets, and preserves the `Industries` accordion on `768px–1023px`.
