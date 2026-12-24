---
name: "Bhaav Digital Agency — White Theme Design System"
description: "A crisp, architectural white-theme design system for Bhaav Digital Agency, blending creative agency polish with established business consultancy credibility."
---

## Overview

Bhaav Digital Agency's design system embodies the intersection of a modern creative agency, a technology partner, and a trusted New Delhi business consultancy. Built on a generous white canvas (`#FFFFFF`) with cool architectural surface tints (`#F4F8FC`), deep authority navy (`#080B63`), and decisive royal blue (`#0047B8`) paired with energetic accent orange (`#FF5A1F`), the system communicates clarity, technical competence, and measurable business growth.

The aesthetic is **Corporate / Modern** with **Minimalist** whitespace discipline: sharp editorial typography, subtle hairline borders, restrained elevation, and selective blue gradients reserved strictly for high-value hero compositions and studio/consultancy highlights. It avoids generic SaaS clichés—no excessive corner rounding, no decorative icon clutter, and no oversized display gimmicks.

## Colors

The color system preserves Bhaav Digital Agency's exact brand palette in a light-first architecture. Deep navy (`#080B63`) and royal blue (`#0047B8`) anchor primary actions, headers, and structural contrast, while bright blue (`#087FE5`) and cyan (`#00B8E6`) power selective gradients and interactive highlights. Accent orange (`#FF5A1F`) is used sparingly for conversion-critical callouts and status indicators.

- **Primary & Navy:** `#0047B8` (Royal Blue) and `#080B63` (Primary Navy) carry primary buttons, active navigation states, and authoritative dark sections.
- **Surfaces:** Pure white (`#FFFFFF`) primary canvas with `#F4F8FC` (Light Background) for alternating sections, subtle cards, and form containers.
- **Text Hierarchy:** `#151B2B` (Dark Text) for primary headings and body copy; `#667085` (Secondary Text) for captions, metadata, and supporting descriptions.

```yaml
colors:
  primary: "#0047B8"
  on-primary: "#FFFFFF"
  primary-navy: "#080B63"
  on-primary-navy: "#FFFFFF"
  bright-blue: "#087FE5"
  cyan: "#00B8E6"
  accent-orange: "#FF5A1F"
  surface: "#FFFFFF"
  on-surface: "#151B2B"
  surface-subtle: "#F4F8FC"
  on-surface-subtle: "#151B2B"
  surface-container-low: "#FEFBFF"
  surface-container: "#F4F8FC"
  surface-container-high: "#EBF1FF"
  secondary-text: "#667085"
  outline: "#C0C6DC"
  outline-variant: "#DFE2F2"
  primary-container: "#EEF0FF"
  on-primary-container: "#080B63"
  secondary-container: "#EBF1FF"
  on-secondary-container: "#002B75"
  tertiary-container: "#FFEDE8"
  on-tertiary-container: "#5E1700"
  cyan-container: "#DFF4FF"
  on-cyan-container: "#003545"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#410002"
```

## Typography

A high-clarity dual-font pairing balances geometric authority with editorial legibility: **Wix Madefor Display** for headlines and section titles, **Instrument Sans** for body copy, navigation, and form controls, and **Source Code Pro** for technical identifiers and structured metadata.

Every display and headline level above `32px` includes a dedicated `-mobile` counterpart (`<= 32px`) for 390px viewports.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.75px
  display-md-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Wix Madefor Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The layout uses a **Fixed-Max-Width 12-Column Grid** (`max-w-7xl` / `1280px` container, expanding cleanly on `1440px` desktop) and collapses to a **Fluid Single-Column Grid** on `768px` tablet and `390px` mobile viewports. Generous vertical section padding (`64px`–`96px` on desktop, `40px`–`48px` on mobile) keeps the white theme airy and scannable.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 72px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is achieved primarily through **tonal surface alternation** (`#FFFFFF` ↔ `#F4F8FC`) and **crisp hairline borders** (`1px solid #DFE2F2`), paired with restrained ambient shadows (`0 8px 24px -8px rgba(8, 11, 99, 0.08)`) only on elevated interactive cards, sticky headers, and primary modals. Heavy drop shadows and multi-layer nested boxes are avoided.

## Shapes

To maintain an established corporate consultancy feel and avoid overly soft, generic SaaS pill-cards, corner radii are **crisp and architectural**: `6px`–`8px` for buttons and inputs, `12px` for standard service and portfolio cards, and `16px` maximum for featured media containers.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are swift, deliberate, and restrained—using `transform`, `opacity`, and `color` transitions only. Hover states on cards lift subtly (`-2px`) with border darkening; buttons respond within `150ms`. Nothing loops continuously or distracts from reading.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, credible, growth-oriented, and plain-spoken. Avoid buzzwords ("Reimagine", "Disrupt", "10x guaranteed"). Write as an experienced New Delhi digital partner speaking to business owners, founders, and professionals.
- **Capitalisation:** Title Case for primary navigation, main headings, and CTA buttons; Sentence case for supporting body copy, form labels, and descriptions.
- **Conversion Actions:** Use `"Get a Quote"`, `"Request a Consultation"`, `"Book a Free Consultation"`, `"Explore Our Services"`, `"View Project"`, `"Book Your Podcast Session"`, and `"Start Your Project"`. Never display pricing.
- **Honesty & Accuracy:** Never invent awards, certifications, client metrics, or unverified equipment specs. Use clearly marked placeholders for testimonials and an editable email placeholder (`[email protected]` / `Email: [To Be Added]`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Breadcrumb** → `@components/breadcrumb.html` — `breadcrumb-standard`, `breadcrumb-with-icon`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
