---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/en-US/index.astro"]
---

# Surface Brief: ModSift Docs Homepage

- **Scope**: `src/pages/index.astro` (`zh-CN` root) and `src/pages/en-US/index.astro` (`en-US`)
- **Visitor Mode**: `persuade`
- **Primary Audience & Job**: Players of *Escape from Duckov* (逃离鸭科夫) and *Deep Space Storehouse* (深空当铺) on Windows x64 / Linux x64 who install Steam Workshop mods and want to quickly understand what ModSift reports, start their first scan, and verify report fields without mistaking rule matches for safety verdicts.
- **Constraints**: Bilingual parity (`zh-CN` / `en-US`); facts-only copy (no risk ratings, no conclusion wording `恶意`/`不安全`/`malicious`/`unsafe`); no unverified download/feedback/offline/privacy claims; zero external hosts or analytics; illustrative sample report data clearly labeled synthetic.

## Direction contract

THESIS: ModSift Docs owns the "inspected manifest ledger" idea—turning the homepage into a live, inspectable sample report where visitors test-read rule matches, coverage gaps, and SHA-256 snapshot seals before opening a single guide page, refusing the generic docs hero-plus-three-feature-cards template.

OWN-WORLD: Customs Manifest & Seal Desk, set on a dark inspection hall. The ground is `#05080c`, the raised panel `#0a1118` and the card `#0e1720`. Ink is `#eaf2f4`, with secondary `#a3b5bd` and quiet `#7a8e97`. Hairlines are white at 10% and 22% opacity. Solid and dashed grids separate analyzed assemblies from coverage gaps. Seal red (`#c9431c`, hot `#ef6a3a`) marks the primary action and the seal state only. Amber (`#f2b04a`) marks the outdated state. Brand blue (`oklch(0.75 0.16 258)` on fills, `oklch(0.78 0.14 258)` for text) carries interactive focus. Self-hosted `Barlow` display type and `JetBrains Mono` tabular coordinates round out the type.

STORY: Within seconds, a player sees that ModSift inspects already-installed Steam Workshop mods for two supported games and states verifiable facts—exact IL/metadata locations, coverage gaps, and SHA-256 snapshot fingerprints—rather than opaque verdicts, then clicks directly into First Scan or Understanding the Scan Report.

FIRST VIEWPORT: Single-row masthead at top (`ModSift` geometric mark, `产品概览`, `快速开始`, `使用指南`, `常见问题`, locale switch). Below it, two-column asymmetric grid within 1440×900: left column (~42%) holds the display `h1` (`先查验，再启用创意工坊模组`), one-sentence factual scope summary, primary CTA (`开始第一次扫描`) + secondary link (`产品概览`), and supported game/platform manifest lines; right column (~58%) holds the Interactive Report Inspector (`规则命中` / `覆盖范围` / `快照指纹`) with View Transitions tab morphing, `@starting-style` panel transitions, and row-level trace links into the user guide.

FORM: Candidate 6 — 海运查验单与集装箱铅封台 (Customs Manifest & Seal Desk), position 6 of 7 in the grounded resonance list, `seed:b82d16d5a53f9978` (with challenger discipline raises: solid-vs-dashed coverage lines, achromatic body with single active-state chromatic lock, inverted active slice header, tabular fixed-cell alignment, and ink-attenuated inactive slices).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
