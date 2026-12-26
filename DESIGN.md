---
name: "ModSift Docs"
description: "Bilingual Steam Workshop mod inspection docs. The landing page is a dark, image-led inspection hall. The documentation pages follow the HagiLight Forest palette, mapped from the @hagicode/ui tokens."
colors:
  brand-dark: "oklch(0.75 0.16 258)"
  brand-light: "oklch(0.52 0.16 258)"
  brand-text-light: "oklch(0.46 0.16 258)"
  brand-text-dark: "oklch(0.78 0.14 258)"
  brand-foreground-light: "#ffffff"
  brand-foreground-dark: "oklch(0.2 0.03 258)"
  hall-ground: "#05080c"
  hall-raised: "#0a1118"
  hall-card: "#0e1720"
  hall-ink: "#eaf2f4"
  hall-ink-secondary: "#a3b5bd"
  hall-ink-quiet: "#7a8e97"
  seal: "#c9431c"
  seal-hot: "#ef6a3a"
  seal-deep: "#de5528"
  amber: "#f2b04a"
  ember: "#ffe9c4"
  glint: "#b8fff5"
  paper: "#ffffff"
  docs-ground-light: "oklch(0.978 0.007 190)"
  docs-ink-light: "oklch(0.19 0.018 225)"
  docs-ground-dark: "oklch(0.182 0.012 220)"
  docs-ink-dark: "oklch(0.965 0.01 220)"
typography:
  display:
    fontFamily: "Barlow, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, system-ui, sans-serif"
    fontWeight: 700
    letterSpacing: "-0.03em"
  body:
    fontFamily: "PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, Barlow, system-ui, sans-serif"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontWeight: 500
rounded:
  xs: "6px"
  sm: "7px"
  md: "14px"
  lg: "18px"
  pill: "999px"
  round: "50%"
  docs-search: "0.625rem"
components:
  button-primary:
    backgroundColor: "{colors.seal}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
  button-primary-hover:
    backgroundColor: "{colors.seal-deep}"
    textColor: "{colors.paper}"
---

# Design System: ModSift Docs

## Overview

ModSift Docs has two surfaces with two palettes.

The landing page (`/` and `/en-US/`, from `src/components/CinemaHome.astro`) is dark only. It shows a sealed mod on an inspection table, an X-ray lens over the hero, and a seal that breaks when a file changes. `data-theme="dark"` on its `<html>` puts the `dark` class on the page through `src/scripts/theme-mode.mjs`. AGENTS.md rules out a light landing page.

The documentation pages are Starlight. They follow the HagiLight theme picker. Forest, the default, maps onto the `@hagicode/ui` tokens in `src/styles/starlight-override.css`. Ocean, Sakura and the stock Starlight palette keep their own values.

The earlier light paper-and-ledger design described the landing page until 2026-12-06. Its colours are gone from the code.

## Colors

### Brand

The brand colour is `--beam` from `repos/ModSift` (`src/renderer/index.css`). The dark fill is `oklch(0.75 0.16 258)`. The light fill is deeper, `oklch(0.52 0.16 258)`, so it keeps its weight on a light ground. `src/styles/brand-tokens.css` sets it on `--primary` and `--ring` in both `:root` and `.dark`. That replaces the green accent that `@hagicode/ui` ships.

Brand-coloured text uses a separate token from the fill. On light it is `oklch(0.46 0.16 258)`, and on dark it is `oklch(0.78 0.14 258)`. Each was chosen to reach 4.5:1 on its own background. Use the text token for text and the fill token for surfaces, borders and focus rings.

Text on a brand fill is `--primary-foreground`: `#ffffff` on light, `oklch(0.2 0.03 258)` on dark.

### Documentation pages

Starlight's variables map to the `@hagicode/ui` tokens from `theme.css`. `--sl-color-accent` takes `--primary-text`. The `--sl-color-gray-*` scale mixes `--foreground` into `--background`. Shadows take `--shell-panel-shadow`, which is soft on light and absent on dark. `--sl-search-corners` takes `--radius`.

### Landing hall (dark)

These values live in `src/styles/home-tokens.css`.

- Ground `#05080c`, raised `#0a1118`, card `#0e1720`.
- Ink `#eaf2f4`, secondary ink `#a3b5bd`, quiet ink `#7a8e97`. The quiet ink was `#6b7e87`, which measured 4.48:1 on the ground in small captions. It is lighter now.
- Lines are white at 10% and 22% opacity.
- Text scrims: `--scrim` is the ground at 72% and `--scrim-strong` is the ground at 90%. They sit behind the hero copy and the top of the nav, where the image would otherwise lower the text contrast. Both are derived from `--bg`.

The landing reads colours only from these tokens. `home.css` holds no hex literal.

### Seal and amber (ModSift accents)

These are ModSift's own accents, not `@hagicode/ui` tokens. They are defined once in `src/styles/brand-tokens.css` as `--modsift-*`. `home-tokens.css` aliases them.

- `--modsift-seal` `#c9431c`: the seal fill. It is the fill of primary buttons and of the seal stamp.
- `--modsift-seal-hot` `#ef6a3a`: the seal glow and accent text. It is also the end of the brand gradient.
- `--modsift-seal-deep` `#de5528`: the hover and pressed fill of seal buttons.
- `--modsift-amber` `#f2b04a`: the outdated state, which covers the status dot, the hash ring and the changed seal.
- `--modsift-ember` `#ffe9c4`: a warm highlight on the seal crack.

The glint `#b8fff5` stays a literal in `home-tokens.css`. It is a light stop in the brand gradient.

### Named rules

**The Seal Rule.** Seal red appears on the landing page only: primary actions, the seal stamp and the seal state. The documentation pages use the brand blue for primary actions and never use seal red as decoration.

**The Amber Rule.** Amber marks the outdated state and nothing else on the landing page.

## Typography

Barlow (500, 600 and 700) is self-hosted and sets display and UI headings. Chinese prose uses the native sans stack (PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC), then Barlow. JetBrains Mono (400 and 500) is self-hosted for labels, coordinates and SHA-256 hashes. Display sizes use `clamp()`, so the hero scales with the viewport.

## Layout

On the landing page, the content sits in a shell of `min(1240px, 100% - 3rem)`. The page is a stack of six sections: hero, flow, games, report, seal and closing call to action. The documentation pages keep Starlight's layout.

## Elevation & Depth

The landing page uses shadows and light. Seal buttons take a seal-hot glow that grows on hover. The seal art has a drop shadow in seal-hot.

The documentation pages keep Starlight's panel shadow. It is soft on light and none on dark.

## Shapes

The landing page has its own radius scale in `home-tokens.css`: 6px (`xs`), 7px (`sm`), 14px (`md`), 18px (`lg`), 999px for pills and 50% for circles. The scale is not derived from `theme.css`, because the landing page does not load that file.

The documentation pages use `--radius` from `theme.css`, which is `0.625rem` (10px). It sets Starlight's search corners.

## Components

**Primary button.** Seal fill with paper text, in a pill shape. On hover the fill changes to `--seal-deep`, and the glow grows.

**X-ray lens.** On the hero, the pointer reveals an edge map of the hero image, which is tinted cyan. The map is `hero-xray.avif`. It lines up with `hero.avif` pixel for pixel, so regenerate it whenever the hero changes.

**Report zoom.** The report image zooms in on pinned regions. The region rectangles are pixel coordinates in `src/data/home-content.ts`, measured against the 1920×1080 screenshot.

**Seal toggle.** The seal switches between an intact state and a changed state. The changed state uses amber.

## Do's and Don'ts

- Keep the landing page dark only. A light landing page is outside the design system.
- Add a landing colour as a token in `home-tokens.css`, and add a ModSift accent to `brand-tokens.css`. Do not put a colour literal in `home.css`.
- Set the brand colour through the tokens in `brand-tokens.css`, so Starlight and the landing page change together.
- Keep the `theme-color` meta value equal to `--bg` in `home-tokens.css`. HTML attributes cannot read CSS variables.
- Do not use seal red or amber as passive decoration. They signal actions and states.
