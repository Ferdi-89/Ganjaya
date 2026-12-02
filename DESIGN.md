---
name: International Internship Program Cambodia 2027
description: Institutional burgundy, crimson-rose, and Cambodian saffron-gold editorial design system for Politeknik Negeri Padang × GANJAYA Cambodia.
colors:
  deep-burgundy: "#3d0b1e"
  crimson: "#8a1a3f"
  rose: "#d9457a"
  blush-alt: "#fff0f5"
  paper: "#ffffff"
  blush-tint: "#fde6ee"
  rose-line: "#f6cfdc"
  rose-line-strong: "#dfa6b9"
  ink: "#3d0b1e"
  ink-muted: "#7a4a5c"
  saffron-gold: "#ffd23f"
  blossom-light: "#ffd9e4"
typography:
  display:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.125rem, 4.3vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  body:
    fontFamily: "IBM Plex Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  mono:
    fontFamily: "IBM Plex Mono, ui-monospace, Cascadia Code, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.11em"
rounded:
  sm: "6px"
  md: "12px"
  lg: "16px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 4vw, 48px)"
  section: "clamp(56px, 8vw, 96px)"
components:
  button-primary:
    backgroundColor: "{colors.saffron-gold}"
    textColor: "{colors.deep-burgundy}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-outline-light:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
---

# Design System: International Internship Program Cambodia 2027

## Overview

**Creative North Star: "The Burgundy & Saffron Diplomatic Dossier"**

An institutional editorial system built for **Politeknik Negeri Padang × GANJAYA Cambodia**, grounded in the client's deep burgundy (`#3d0b1e`), crimson (`#8a1a3f`), rose (`#d9457a`), soft blush (`#fff0f5`), and Cambodian saffron-gold (`#ffd23f`) palette, paired with `67` available cohort slots.

**Key Characteristics:**
- High-contrast alternating bands (`#3d0b1e`–`#8a1a3f` deep burgundy/crimson hero, benefits, and apply bands vs. `#ffffff` and `#fff0f5` editorial sections, closing with `#ffd23f` saffron footer).
- Optical serif headlines (`Newsreader`) paired with geometric institutional UI copy (`IBM Plex Sans`) and tabular monospace identifiers (`IBM Plex Mono`).
- Custom architectural corridor diagram (`CambodiaHeroScene`) with Cambodian Rumduol blossom & stepped Prang motifs and a crisp HTML dossier bar (`>= 11px` legible across all viewports).

## Colors

- **Deep Burgundy (`#3d0b1e`):** Sticky header, primary body ink, hero base, and primary button label ink.
- **Crimson (`#8a1a3f`) & Rose (`#d9457a`):** Hero/section gradients, quota anchor block, overview icon badges, and readiness bar fill.
- **Saffron Gold (`#ffd23f`):** Primary CTA buttons, hero accent highlights, benefit icon circles, checked readiness state, and footer band.
- **Soft Blush (`#fff0f5`) & White (`#ffffff`):** Alternating light section grounds separated by `#f6cfdc` rose hairlines (with dark-mode tokens `#1a0a10` / `#261019` / `#fbeaf0` supported via `prefers-color-scheme: dark`).

## Typography

**Display Font:** `Newsreader` (600, 400 italic)
**Body Font:** `IBM Plex Sans` (400, 600)
**Label/Mono Font:** `IBM Plex Mono` (500)

- **The Legibility Floor Rule.** All interactive and functional labels stay `>= 11px` (`0.6875rem`) across every breakpoint.
- **The No-Kicker Rule.** Headings lead directly without small uppercase kickers stacked above them.

## Do's and Don'ts

### Do:
- **Do** use `transform` and `opacity` for all transitions (`scaleX` for the readiness progress bar).
- **Do** gate hover transforms behind `@media (hover: hover) and (pointer: fine)` and ship gentle opacity fallbacks under `prefers-reduced-motion: reduce`.
- **Do** keep `67` participants synchronized in `src/config/program.ts` and `index.html`.

### Don't:
- **Don't** place tracked uppercase kickers directly above `h1`, `h2`, or `h3` headings.
- **Don't** use `0.01ms` global motion kills or `width`/`height` CSS transitions.
