---
name: "ModSift Docs"
description: "Bilingual Steam Workshop mod inspection documentation shaped as a cool harbor manifest ledger and tamper-seal desk."
colors:
  seal-accent: "#a83c1a"
  seal-accent-hover: "#8f3214"
  seal-accent-ink: "#ffffff"
  seal-tint: "#fdf6f3"
  desk-ground: "#eef1f2"
  manifest-surface: "#fafbfc"
  manifest-recessed: "#e3e8eb"
  ink-primary: "#101923"
  ink-secondary: "#3c4b59"
  ink-quiet: "#536270"
  harbor-rule: "#c7d1d8"
typography:
  display:
    fontFamily: "Barlow, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, system-ui, sans-serif"
    fontSize: "clamp(2.15rem, 3.6vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Barlow, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.5vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Barlow, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: "0em"
  body:
    fontFamily: "PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, Barlow, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.04em"
rounded:
  none: "0px"
  xs: "3px"
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "10px"
spacing:
  xs: "0.45rem"
  sm: "0.75rem"
  md: "1.15rem"
  lg: "1.5rem"
  xl: "2.75rem"
components:
  button-primary:
    backgroundColor: "{colors.seal-accent}"
    textColor: "{colors.seal-accent-ink}"
    rounded: "{rounded.md}"
    padding: "0.8rem 1.35rem"
  button-primary-hover:
    backgroundColor: "{colors.seal-accent-hover}"
    textColor: "{colors.seal-accent-ink}"
  button-secondary:
    backgroundColor: "{colors.manifest-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "0.78rem 1.15rem"
  button-secondary-hover:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.manifest-surface}"
  inspector-card:
    backgroundColor: "{colors.manifest-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.xl}"
  inspector-tab:
    backgroundColor: "{colors.manifest-recessed}"
    textColor: "{colors.ink-quiet}"
    padding: "0.75rem 0.95rem"
  inspector-tab-active:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.manifest-surface}"
  status-badge:
    backgroundColor: "{colors.desk-ground}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.xs}"
    padding: "0.16rem 0.48rem"
  status-badge-active:
    backgroundColor: "{colors.seal-accent}"
    textColor: "{colors.seal-accent-ink}"
  locale-switch:
    backgroundColor: "{colors.manifest-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "0.32rem 0.7rem"
---

# Design System: ModSift Docs

> **The landing page no longer follows this document (2026-12-06).** `/` and `/en-US/` were redesigned as a dark, image-led page (`src/components/CinemaHome.astro`, `src/styles/home.css`): near-black ground `#05080c`, cyan scan light `#3fd0c9`, a rust seal accent (`#c9431c` for buttons, `#ef6a3a` for glow), amber for the "outdated" state, Barlow for display type and JetBrains Mono for coordinates. The paper-and-ledger system below, with its light surfaces and flat "inspector" cards, described the previous landing page and is kept as history until it is rewritten. The documentation pages themselves are Starlight and follow its theme.

## Overview

**Creative North Star: "Customs Manifest & Seal Desk"**

ModSift Docs translates technical mod-inspection documentation into the tactile clarity of a harbor inspection manifest and tamper-seal ledger. Rather than dressing documentation in promotional gradients or alarmist severity colors, the interface rests on cool mineral paper grounds and deep navy-charcoal ink, letting structural borders, fixed-width coordinates, and explicit solid-versus-dashed coverage lines carry the analytical weight.

Information density is calibrated for players verifying Steam Workshop mods without reverse-engineering expertise. A single terracotta seal accent is withheld from passive decoration and reserved strictly for the primary scan action, active inspection seals, keyboard focus rings, and snapshot mismatch indicators, ensuring every chromatic signal reads as an operational state rather than a subjective risk rating.

**Key Characteristics:**
- Cool harbor paper surfaces paired with high-contrast navy-charcoal ink and zero ambient drop shadows.
- Single-hue terracotta tamper-seal accent reserved exclusively for primary action, active selection locks, focus indicators, and stale snapshot states.
- Solid versus dashed hairline rule grammar distinguishing verified analyzed assemblies from uncovered gaps and pending boundaries.
- Self-hosted geometric sans display headings paired with CJK-first body typography and tabular monospace coordinates.

## Colors

The palette pairs an achromatic mineral-paper neutrality across four surface and ink levels with one high-discipline terracotta seal accent.

### Primary
- **Tamper Seal Terracotta** (`#a83c1a`): Used for the primary call-to-action fill, active tab code seal badge, selected row badge and inset hairline highlights, text selection fill, and global keyboard focus outlines (`2px` solid).
- **Seal Terracotta Deep** (`#8f3214`): Hover state for the primary seal action button, deepening the stamp fill without altering ink contrast.
- **Seal White Ink** (`#ffffff`): Crisp light ink paired with Tamper Seal Terracotta on filled primary buttons, active row badges, and text selection highlights.
- **Seal Paper Tint** (`#fdf6f3`): Subtle warm wash reserved exclusively for the currently selected report row and stale snapshot seal state so active inspection targets separate gently from resting paper.

### Neutral
- **Harbor Desk Ground** (`#eef1f2`): Light cool-gray outer canvas behind the main sections, footer, gap rows, and resting status badges.
- **Manifest Sheet Surface** (`#fafbfc`): Clean elevated paper plane used for the masthead, primary ledger containers, scope table, workflow cards, and pending boundaries ledger.
- **Recessed Dock Slate** (`#e3e8eb`): Cool recessed header strip used for inspector title bars, inactive tab docks, table headers, row hover feedback, and bottom trace readout panels.
- **Harbor Ink Primary** (`#101923`): Deep navy-charcoal ink for headings, primary body links, monospace subject identifiers, active tab inversion backgrounds, and strong `1.5px` container rules.
- **Slate Ink Secondary** (`#3c4b59`): Muted slate-navy ink for lead copy, navigation links, summary lines, and body explanations.
- **Quiet Label Ink** (`#536270`): Subdued slate ink for spec terms, inactive tab labels, table column headers, footer notes, and `1px` dashed borders marking coverage gaps or open boundaries.
- **Harbor Hairline Rule** (`#c7d1d8`): Crisp `1px` neutral structural divider separating rows, workflow cards, section seams, and rest-state badges.

### Named Rules
**The Single Seal Accent Rule.** Keep the terracotta seal color confined to primary actions, active inspection locks, keyboard focus rings, and stale-hash warnings; never introduce secondary status hues such as green, amber, or red ratings.

**The Solid-vs-Dashed Rule.** Use solid `1px` or `1.5px` rules for analyzed assemblies and confirmed structures, and dashed `1px` or `1.5px` rules exclusively for coverage gaps, unsupported notices, stale snapshots, and pending documentation boundaries.

## Typography

**Display Font:** Barlow (with PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, system-ui, sans-serif fallback)
**Body Font:** PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC (with Barlow, system-ui, sans-serif fallback)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, SFMono-Regular, Menlo, Consolas, monospace fallback)

**Character:** Self-hosted `Barlow` (`500`, `600`, `700`) provides compact, upright architectural authority for Latin headings and controls while delegating cleanly to native CJK sans-serif stacks for Chinese prose, and self-hosted `JetBrains Mono` (`400–500`) locks IL offsets, rule codes, and SHA-256 hashes into aligned tabular columns.

### Hierarchy
- **Display** (`700`, `clamp(2.15rem, 3.6vw, 3.25rem)`, `1.08` line-height, `-0.025em` tracking): Reserved for the hero headline (`1.62rem` / `1.06` line-height on compact mobile viewports) with balanced line wrapping.
- **Headline** (`700`, `clamp(1.5rem, 2.5vw, 2rem)`, `1.2` line-height, `-0.02em` tracking): Major below-the-fold section titles introducing supported game scope, the three-step workflow, and pending boundaries.
- **Title** (`700`, `1.125rem`, `1.6` line-height): Inspector ledger heading (`1.0625rem`) and ordered workflow step card titles (`1.125rem`).
- **Body** (`400`, `1rem` base / `1.03125rem` hero lead, `1.6` line-height): Bilingual explanatory prose, capped at `58ch` on the hero lead and `72ch` on section introductions (`0.875rem` / `1.44` line-height on mobile hero lead).
- **Label** (`500`, `0.72rem`–`0.875rem`, `1.5` line-height, `0.02em`–`0.04em` tracking): Uppercase trace prefixes, column headers, rule identifiers, IL offsets, status pills, and `tabular-nums` SHA-256 digests.

### Named Rules
**The Tabular Coordinate Rule.** Render every rule code, IL offset, spec ledger value, and SHA-256 digest in `JetBrains Mono` with `tabular-nums` so columns align vertically across rows without jitter.

## Layout

Content sits inside a centered shell bounded at `min(1240px, 100% - 2.5rem)` on desktop (`100% - 1.5rem` at `680px` and below). The top masthead anchors a single-row navigation bar (`4rem` minimum height) with brand mark on the left and section links plus bordered locale toggle on the right.

Below the masthead, the first viewport opens with an asymmetric two-column grid (`0.86fr` left copy column to `1.14fr` right interactive report inspector, separated by `clamp(1.5rem, 3vw, 2.75rem)` gap), ensuring the primary action, key scope specs, and interactive report slice fit comfortably within a `1440x900` desktop frame. Subsequent sections stack vertically with generous breathing room (`clamp(2.5rem, 4.5vw, 3.75rem)` vertical padding) and `1px` horizontal section dividers: a full-width scope table, a three-column ordered workflow grid (`1.15rem` gap), and a structured two-column definition ledger (`16rem` label track against flexible explanation text).

At `980px` and below, the hero grid, three-step workflow grid, and pending-boundaries ledger collapse to single-column stacks. At `680px` and below, the masthead stacks vertically with the locale switch pushed right, inspector tab codes and table column headers hide, report rows flatten into single-column cards, and the scope table converts each cell into a labeled stacked block.

## Elevation & Depth

This system uses zero drop shadows. Depth and hierarchy are constructed solely through crisp paper-plane layering—stepping between the cool desk ground, recessed slate docks, and bright manifest sheets—reinforced by `1px` and `1.5px` structural rules. The sole `box-shadow` in the stylesheet is an internal `1px` top-and-bottom inset hairline (`inset 0 1px 0 #a83c1a, inset 0 -1px 0 #a83c1a`) used on the active selected inspector row to lock the row cleanly inside its parent frame without expanding layout geometry.

### Named Rules
**The Flat Ledger Rule.** Never apply ambient or offset drop shadows to cards, buttons, or panels; separate overlapping planes strictly with tonal paper contrast and crisp solid or dashed hairline borders.

## Shapes

Geometry stays crisp and utilitarian with restrained corner radii calibrated to component scale: `0px` on stacked ledger rows, snapshot seal panels, trace strips, and spec ledgers that dock flush inside outer frames; `3px` on inline monospace tags, code badges, and boundary status chips; `4px` on compact bordered controls such as the locale switch, synthetic data pill, snapshot toggle button, and numbered workflow badges; `6px` on primary and secondary action buttons and the unsupported banner; `8px` on full-width scope tables, workflow cards, and pending boundary ledgers; and `10px` on the signature interactive report inspector frame.

## Components

Every interactive control pairs crisp hairline framing with fast exponential-out transitions (`180ms` for state shifts, `220ms` `@starting-style` fade-and-rise on newly revealed panels, and `240ms–260ms` View Transitions for tab and seal changes, all collapsed to `0.01ms` under `prefers-reduced-motion`).

### Buttons
- **Shape:** Gently squared action geometry (`6px` radius) for hero CTAs; compact rectangular tags (`4px` radius) for utility toggles.
- **Primary:** Solid Tamper Seal Terracotta fill with white ink and `1.5px` matching border (`0.8rem 1.35rem` padding), paired with a `16px` inline right arrow SVG.
- **Hover / Focus:** Primary button deepens to Seal Terracotta Deep on hover; global `2px` solid terracotta focus ring with `3px` offset highlights keyboard focus across all interactive controls.
- **Secondary / Ghost / Tertiary:** Manifest Sheet Surface fill with Harbor Ink Primary text and `1px` strong border (`0.78rem 1.15rem` padding), inverting to dark harbor ink fill with light surface text on hover.

### Chips
- **Style:** Micro-rounded rectangular tags (`3px` radius for row status badges and boundary tags; `4px` radius for the synthetic preview pill) in monospace or semibold sans, framed by `1px` hairline or strong borders on desk-ground or recessed surfaces.
- **State:** Resting row badges use Harbor Desk Ground with Slate Ink Secondary text; selecting a row flips its badge to Tamper Seal Terracotta fill with white ink.

### Cards / Containers
- **Corner Style:** `10px` on the interactive inspector ledger; `8px` on the scope table wrapper, workflow step cards, and pending-boundaries ledger; `0px` on internal docked strips and spec ledgers.
- **Background:** Manifest Sheet Surface (`#fafbfc`) for primary readable containers, paired with Recessed Dock Slate (`#e3e8eb`) headers and trace panels, or Harbor Desk Ground (`#eef1f2`) for gap rows and seal boxes.
- **Shadow Strategy:** Zero drop shadows; active row selection uses `1px` top-and-bottom inset terracotta hairlines.
- **Border:** `1.5px` solid Harbor Ink Primary on signature ledgers and tables; `1px` solid Harbor Hairline Rule on workflow cards and row dividers; `1px` or `1.5px` dashed Quiet Label Ink or terracotta rules for gaps, unsupported notices, stale seals, and pending boundaries.
- **Internal Padding:** `0.9rem 1.15rem` on inspector headers, seal boxes, and trace strips; `0.78rem 1.15rem` on interactive report rows; `1.25rem` on workflow cards.

### Navigation
- **Style, typography, default/hover/active states, mobile treatment:** Single-row `4rem` masthead on Manifest Sheet Surface anchored by a `1.5px` bottom harbor ink border. Left geometric brand mark (`28x28` inline SVG showing ledger lines and a terracotta seal dot) uses `Barlow` `700` at `1.125rem`; right links use Slate Ink Secondary (`0.9375rem`, `500`), shifting to Tamper Seal Terracotta on hover, alongside a `4px`-radius bordered locale switch with an inline `14px` globe SVG that inverts on hover. Below `680px`, masthead links wrap neatly underneath the brand mark with the locale switch aligned right.

### Interactive Report Inspector
A self-contained sample report explorer occupying the right hero column, structured around three mutually exclusive slice tabs (`MATCHES`, `COVERAGE`, `SHA-256`). Active tabs invert to Harbor Ink Primary background with white text and a `3px`-radius terracotta seal code chip; inactive tabs stay quiet (`#536270`) on Recessed Dock Slate. Clicking any row dims unselected siblings to `0.84` opacity, applies the warm seal tint and inset hairlines to the pressed row, and updates the bottom live trace strip with a direct guide link; inside the fingerprint slice, a toggle button swaps the snapshot box between solid matched state and dashed terracotta stale state.

## Do's and Don'ts

Concrete visual guardrails grounded in the shipped homepage design system.

### Do:
- **Do** keep Tamper Seal Terracotta (`#a83c1a`) restricted to primary action, active tab/row selection, focus outlines, and stale-hash warnings so it retains operational authority.
- **Do** mark coverage gaps, unsupported items, stale snapshots, and pending boundaries with dashed borders (`1px` or `1.5px` dashed) in contrast to solid analyzed rows.
- **Do** render every rule ID, IL offset, entry point, and SHA-256 digest in `JetBrains Mono` with `tabular-nums` alignment.
- **Do** pair every interactive inspector row and button with explicit `:hover` and `2px` `:focus-visible` states and collapse motion to `0.01ms` under `prefers-reduced-motion`.
- **Do** use inline SVGs for structural icons and geometric brand marks without external icon font dependencies.

### Don't:
- **Don't** introduce ambient or hard offset drop shadows on cards, buttons, or inspector frames.
- **Don't** add secondary semantic status colors (such as green, yellow, or red badges) that imply risk grades or automated conclusions.
- **Don't** use decorative kickers, uppercase eyebrow slogans above headlines, or promotional feature-card grids.
- **Don't** leave placeholder neutral gray tokens (`#374151`, `#4b5563`, `#6b7280`) unmigrated on documentation surfaces or brand assets.
