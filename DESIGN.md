---
name: International Internship Program Cambodia 2027
description: Institutional maritime-diplomatic editorial design system for Politeknik Negeri Padang × GANJAYA Cambodia.
colors:
  navy-deep: "#081B33"
  navy: "#0E2A4D"
  navy-surface: "#13325A"
  porcelain: "#F5F7FA"
  paper: "#FFFFFF"
  paper-cool: "#EAEFF5"
  stone: "#D5DDE7"
  stone-strong: "#B8C4D4"
  ink: "#081B33"
  ink-muted: "#46576B"
  gold: "#B9791D"
  gold-bright: "#D99B38"
  sky: "#7EC8F0"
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
    backgroundColor: "{colors.gold-bright}"
    textColor: "{colors.navy-deep}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-outline-light:
    backgroundColor: "transparent"
    textColor: "{colors.porcelain}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
---

# Design System: International Internship Program Cambodia 2027

## Overview

**Creative North Star: "The Maritime Diplomatic Dossier"**

An authoritative institutional editorial system built for **Politeknik Negeri Padang × GANJAYA Cambodia**. It pairs deep maritime navy surfaces with cool mineral porcelain paper, Cambodian sandstone gold accents, and Mekong sky highlights—deliberately avoiding generic AI warm-beige palettes, floating kicker eyebrows, and repetitive SaaS card grids.

**Key Characteristics:**
- High-contrast alternating architectural bands (`--navy-deep` hero & benefits/apply vs. `--porcelain` and `--paper` editorial sections).
- Optical serif headlines (`Newsreader`) paired with geometric institutional UI copy (`IBM Plex Sans`) and tabular monospace identifiers (`IBM Plex Mono`).
- Custom architectural route diagram (`CambodiaHeroScene`) paired with a crisp HTML dossier bar (`>= 11px` legible across all viewports).

## Colors

- **Primary Dark Ground (`--navy-deep` #081B33):** Sticky header, hero, benefits ledger, and closing apply band.
- **Secondary Dark (`--navy` #0E2A4D, `--navy-surface` #13325A):** Quota anchor block and subtle gradient depth.
- **Primary Accent (`--gold-bright` #D99B38 / `--gold` #B9791D):** Primary actions, active readiness states, timeline nodes, and Cambodian sandstone highlights.
- **Secondary Accent (`--sky` #7EC8F0):** Origin corridor cues, subtle status indicators, and WhatsApp contact affordances on dark bands.
- **Neutral Grounds (`--porcelain` #F5F7FA, `--paper` #FFFFFF, `--paper-cool` #EAEFF5):** Crisp cool mineral paper grounds separated by `--stone` (#D5DDE7) hairlines.

## Typography

**Display Font:** `Newsreader` (500, 600, 400 italic)
**Body Font:** `IBM Plex Sans` (400, 500, 600, 700)
**Label/Mono Font:** `IBM Plex Mono` (500, 600)

- **The Legibility Floor Rule.** All interactive and functional labels stay `>= 11px` (`0.6875rem`) across every breakpoint.
- **The No-Kicker Rule.** Headings lead directly without small uppercase kickers stacked above them.

## Layout

- Maximum container width: `1200px` with fluid `--gutter: clamp(20px, 4vw, 48px)`.
- Alternating structural compositions: split editorial bio (`About`), quota anchor + ledger (`Overview`), sticky readiness meter + unified checklist (`Requirements`), 2-column numbered dark ledger (`Benefits`), connected chronological timeline rail (`Dates`), and asymmetric apply/contact band (`Apply`).

## Elevation & Depth

- Surfaces rely on tonal contrast and `1px solid var(--stone)` hairlines rather than drop shadows. Only the modal overlay uses `--shadow-modal`.

## Shapes

- Pill radius (`999px`) is reserved for action buttons and compact status tags.
- Containers and ledgers use `12px–16px` radii (`--radius-md`, `--radius-lg`); small controls use `6px` (`--radius-sm`).

## Components

- **Buttons:** `min-height: 46px`, `:active { transform: scale(0.97) }`, hover states gated behind `@media (hover: hover) and (pointer: fine)`.
- **Navigation:** Sticky header (`72px`) with accessible mobile drawer using `--ease-drawer` (`cubic-bezier(0.32, 0.72, 0, 1)`) and Escape focus restoration.
- **Registration Modal:** Centered dialog with `scale(0.96)` enter/exit transitions (`220ms` enter / `160ms` exit), focus trap, body scroll lock, and `overscroll-behavior: contain`.

## Do's and Don'ts

### Do:
- **Do** use `transform` and `opacity` for all transitions (`scaleX` for the readiness progress bar).
- **Do** gate hover transforms behind `@media (hover: hover) and (pointer: fine)` and ship gentle opacity fallbacks under `prefers-reduced-motion: reduce`.
- **Do** keep proper institutional names (`Politeknik Negeri Padang`, `GANJAYA`, `Leoman Twijaya`) wrapped with `translate="no"`.

### Don't:
- **Don't** place tracked uppercase kickers directly above `h1`, `h2`, or `h3` headings.
- **Don't** use `0.01ms` global motion kills or `width`/`height` CSS transitions.
- **Don't** introduce violet/lavender accents or warm beige/cream backgrounds.
