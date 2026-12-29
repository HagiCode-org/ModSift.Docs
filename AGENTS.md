# ModSift Docs - Agent Configuration

## Root Configuration

Inherits all behavior from `/AGENTS.md` at the monorepo root. Local rules extend or override the root file for this repository.

## Project Context

This repository is the ModSift documentation site, built with Astro and Starlight. ModSift scans the Steam Workshop mods installed on the local machine for Escape from Duckov and Deep Space Pawn Shop (Probably Stolen on Steam), on Windows x64 and Linux x64. Binding of Isaac is not supported.

The site was replicated from `repos/SuperDucky.Docs` (see below). Only the infrastructure was carried over; all content is ModSift's own.

## Replication source

- Source: `repos/SuperDucky.Docs` at commit `844f9d9` (`build: migrate to Vite+`), read-only during this change.
- Infrastructure copied by allowlist and then pruned: Astro + Starlight shell, `hagi18n.yaml` and the i18n generator, `pnpm-workspace.yaml`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`, the local `starlight-blog-no-tags` integration, the blog verification scripts, and the registry-neutrality check.
- Authored fresh: all content under `src/content/docs/`, the landing pages, the residue, wording and analytics gates, and this file.

## Replication inventory (task 1.1)

Every top-level entry of `repos/SuperDucky.Docs` and its decision. Copy means the file is the reference copy with no change.

| Entry | Decision |
| --- | --- |
| `.codex` | omit: agent configuration of the source repository |
| `.env.example` | omit: no environment override is needed |
| `.gitea` | copy: `workflows/sync-main.yml` only (added with the deployment workflow) |
| `.github` | rewrite: docs-ci.yml, docs-deploy-gh-pages.yml (with the domain warmup) and gh-pages/wrangler.jsonc; indexnow.yml and gh-pages/esa.jsonc omitted |
| `.gitignore` | copy |
| `.hagicode` | omit: MonoSpecs and task configuration |
| `.hagihub` | omit: hub settings |
| `.impeccable` | rewrite: ModSift's own design context (`design.json`, `surfaces/`) |
| `.node-dev-host.yaml` | omit: local dev host setting |
| `AGENTS.md` | rewrite: this file |
| `DESIGN.md` | rewrite: ModSift's own design context (Impeccable format) |
| `PRODUCT.md` | rewrite: ModSift Docs product definition |
| `README.md` | rewrite: ModSift docs site and commands |
| `README_cn.md` | omit: SuperDucky Chinese readme |
| `SCREENSHOT_METADATA_WORKFLOW.md` | omit: screenshot workflow of the source repository |
| `SEO_ARTICLE_WORKFLOW.md` | omit: leftover (D3) |
| `astro.config.mjs` | rewrite: placeholder domain, analytics on with HagiLight defaults (consent-gated), two locales |
| `esa.jsonc` | omit: ESA deployment settings |
| `hagi18n.yaml` | rewrite: zh-CN content baseline, en-US and zh-CN locales |
| `package.json` | rewrite: @hagicode/modsift-docs and the reduced script set |
| `pnpm-lock.yaml` | regenerate with pnpm install |
| `pnpm-workspace.yaml` | copy, trimmed allowBuilds |
| `prompts` | omit: leftover (D3) |
| `public` | rewrite: the ModSift logo, favicon and apple-touch icon; version-index.json, .htaccess and IndexNow key omitted |
| `r2-images.manifest.json` | omit: R2 image library |
| `readme-assets` | omit: README media of the source repository |
| `redirects.json` | copy: empty map, no legacy paths |
| `screenshot-staging` | omit: screenshot staging |
| `scripts` | partial: 13 generic gates kept, residue/wording/analytics gates added; others omitted |
| `shared` | omit: leftover (D3) |
| `src` | rewrite: shell, locales and content; components, lib, scripts, styles, utils, types, R2 and tips omitted |
| `store-screenshots` | omit: store pages |
| `templates` | omit: SEO article templates |
| `test` | omit: RSS output test (site RSS is still built by the blog integration) |
| `tests` | partial: 4 generic tests kept, residue/wording/sidebar/analytics-consent/warm-deployment-domains tests added |
| `translations` | omit: leftover (D3) |
| `tsconfig.json` | copy |
| `vite.config.ts` | copy |
| `vitest.config.ts` | rewrite: alias and include paths |
| `LICENSE` (ModSift) | kept: ModSift's own MIT license |

## Differences from SuperDucky.Docs

- Package `@hagicode/modsift-docs`; no GitHub repository, no `editLink`, no social link.
- Two locales only: `zh-CN` at the root route (content baseline) and `en-US`. The generator's UI strings base is `en-US` (its hard constraint), with `zh-CN` as the target locale in `hagi18n.yaml`.
- Content is ModSift's own: product overview, quick start (2), user guide (16), FAQ, release notes (0.1.0 to 0.2.2 and 0.3.0), one welcome blog post, in both locales with identical slugs.
- Sidebar is built by `src/config/sidebar.ts`, which omits any category with no pages (task 1.7).
- HagiLight (`@hagicode/hagilight`, `-core`, `-starlight`, pinned to the same version as `repos/SuperDucky.Docs`) supplies the shared header, footer, language chooser, theme picker, 404 page, SEO, RSS, `llms.txt` and site metadata; see "HagiLight" below. No partytown, no React, no custom component overrides, no link-check cache, no tips snapshot, no structured articles, no R2 images, no screenshots, no store pages, no DLC, legal or wizard material.
- The blog integration no longer generates a tags route (`src/integrations/starlight-blog-no-tags/index.mjs`), since ModSift publishes no tags.
- The landing pages and `robots.txt` read the placeholder domain from `site.config.mjs`; neither hard-codes a host.
- Content collection IDs keep the directory case, so `en-US/` pages route to `/en-US/`.

## Leftover decisions (D3)

| Leftover | Decision |
| --- | --- |
| `public/version-index.json` | Omitted. No kept script or page reads it. |
| `SEO_ARTICLE_WORKFLOW.md` | Omitted. It describes the HagiCode SEO article flow. |
| `prompts/` | Omitted. Reintroduce only with ModSift wording when needed. |
| `shared/` | Omitted. Its files are desktop and store helpers that no kept code imports. |
| `translations/` tooling | Omitted. en-US pages are authored directly under `src/content/docs/en-US/`. |

## Site domain

- Location: `site.config.mjs` (`SITE_URL`, `SITE_BASE`). It is the only file that may name a host (`verify-residue`).
- The app's web demo, `https://modsift-demo.hagicode.com` (`DEMO_URL`), is built and deployed from `repos/ModSift` (its `docs/web-demo.md`). The residue gate allows that host besides the site's own.
- Value: `https://modsift.hagicode.com`, served by the Cloudflare Worker `modsift-docs` as its custom domain. Canonical links, sitemap, RSS and `robots.txt` all follow it.
- The custom domain is attached to the Worker in Cloudflare (see Deployment workflow status).

## HagiLight

`astro.config.mjs` registers the `@hagicode/hagilight-starlight` plugin (with `hagilightSchema` added to the docs schema in `src/content.config.ts`) and the `@hagicode/hagilight/integration` discovery integration. Locales are the HagiLight entry for each language, overridden by this site's own label and lang, so `zh-CN` stays on the root route.

Configuration decisions:

- `links.siteId` is `modsift-docs`. The shared footer catalog points at the parent product, so `links` removes its download, Docker and product-docs links (`downloadClient`, `microsoftStore`, `dockerCompose`, `productDocs`), the parent's QQ group and Discord (`qqGroup`, `discord`) and the sister product's store listing, and overrides `github`, `issueFeedback` and `support` to the release mirror (`RELEASE_REPO_URL`, `ISSUES_URL` in `site.config.mjs`) and `/user-guide/get-help/`. What stays is the family structure: header, related sites, about, blog, sitemap and RSS, filings and the copyright line.
- `hagicodePromotion` (end-of-article introduction) and `promoto` (floating banner) are off: both promote the parent product.
- The footer brand statement and the related-site names are HagiLight's own text and name the parent product and its sister products by design.
- Residue gate (D8): the `hagilight` word is no longer residue. `pnpm run verify:built-residue` does not read the shared shell (the header, and the footer block from `hagilight-brand-host` to the end of `<main>`) or `_astro/`, `.well-known/` and `404.html` (the shared HagiLight 404 page); it reads the authored page around them. Source files still may not name the parent brand or the sister product, which is why `astro.config.mjs` builds the store-listing id from parts.
- To upgrade, change the three package versions together (they pin one version) and run `pnpm run build:ci` and `node --test tests/*.test.mjs`.

## Landing page

Both landing pages (`/` and `/en-US/`) render `src/components/CinemaHome.astro`, a dark, image-led page with seven parts: hero, flow, games, report, answers, seal, closing call to action. It is outside Starlight and uses none of its components.

- Copy: `src/data/home-content.ts`, one block per locale, kept short on purpose. Add words there, not in the component. Every link target must exist in both locales (checked by hand against `src/content/docs/`).
- Web demo buttons: the hero and closing buttons and the Starlight header link (`extraLinks` in `astro.config.mjs`) all read `DEMO_URL` from `site.config.mjs`; change the URL there, not in the component. Their labels and the hero note are `demoLabel` and `hero.demoNote` in `home-content.ts`.
- Behaviour: `src/scripts/home-interactions.ts` (hero X-ray lens, scroll-linked steps, game panels, report zoom with autoplay tour, seal toggle). Everything degrades without JavaScript and under `prefers-reduced-motion`.
- Styles: `src/styles/home.css`. Its colours, radii and shadow colours are tokens from `src/styles/home-tokens.css`, and the brand accent comes from `src/styles/brand-tokens.css`. The page is dark only: `data-theme="dark"` on its `<html>` makes `src/scripts/theme-mode.mjs` set the `dark` class.
- Report zoom regions: the rectangles and pin positions in `home-content.ts` are pixels of `src/assets/screenshots/detail-matches.<lang>.png` (1920x1080). Retake the screenshot in the same layout, or re-measure the rectangles.
- Art in `src/assets/home/` (no text in any image, so both locales share them): `hero.avif`, `duckov.avif`, `pawn.avif` and `seal.avif` were generated with the Codex image tool (`personal-agent-skills/img-gen/scripts/codex-image.mjs`), then compressed to AVIF; `seal.avif` also had its black background turned into an alpha channel. `hero-xray.avif` is not generated: it is a Sobel edge map of `hero.avif` tinted cyan, so it lines up with the hero pixel for pixel. Regenerate it whenever `hero.avif` changes.
- The two game pictures are original illustrations, not game screenshots or official art, and the page says so (`games.artNote`).
- The screenshots on the page are the fixtures' made-up mods, and the page labels them as sample data.

## Analytics status

On, with HagiLight's defaults, the same as the other documentation sites in this family. Google Analytics (shared measurement ID `G-EN03FMT2Q4`), PostHog (default project key) and 51LA are offered through the cookie popup and load only after a visitor accepts them. `astro.config.mjs` has no `analytics` block; do not add `enabled: false` to turn them off. `pnpm run verify:analytics-consent` checks the built site: every provider is offered in some page, no page carries a static `googletagmanager.com/gtag/js` loader, and the shared ID is present. The website FAQ ("官网会收集数据吗？" / "Does the website collect data?") states this policy, so keep the two in step. The app itself collects nothing; see the privacy page. The FAQ and the privacy page (section 1.2) describe the website's analytics; keep them in step. The two hand-written landing pages (`CinemaHome.astro`) do not use HagiLight and carry no analytics: `.impeccable/surfaces/src-pages-index-astro.md` records "zero external hosts or analytics" for them, so adding analytics there is a design decision for the owner, and the FAQ says the home page is not measured.

## Deployment workflow status (D6)

Workflow files added, and the Cloudflare side is connected (see the Cloudflare bullet below).

- `.github/workflows/docs-deploy-gh-pages.yml`: on push to `main` (and manually) it runs the same gates as CI, builds, and publishes `dist/` plus `.github/gh-pages/wrangler.jsonc` to the `gh-pages` branch (orphan, force), then warms the Worker's workers.dev address and the site domain with `scripts/warm-deployment-domains.mjs` (4 attempts each; a warmup failure does not roll back the publication). It never calls the Cloudflare API.
- `.github/gh-pages/wrangler.jsonc`: Worker `modsift-docs`, static assets from `./dist`. No `esa.jsonc` (no Alibaba ESA target) and no custom domain in the file.
- `.gitea/workflows/sync-main.yml`: the hub relay (NAS `main` to GitHub `main`, fast-forward only, needs the secret `GH_SYNC_TOKEN`). Copied from `repos/SuperDucky.Docs`.
- Cloudflare (done 2026-12-06): Worker `modsift-docs` exists and is connected to this repository with Workers Builds (branch `gh-pages`, deploy command `npx wrangler deploy`, same build token and settings as `superducky-docs`). The custom domain `modsift.hagicode.com` is attached to the Worker (it was created with `cf deploy` and a `domains` entry, not through `wrangler.jsonc`). workers.dev stays enabled (`workers_dev: true` in `.github/gh-pages/wrangler.jsonc`) because the deploy workflow warms it. The first Workers Build from `gh-pages` succeeded and the site answers on the domain.
- `Dockerfile` and `.dockerignore`: static-site image for the local Coolify deployment. It builds with `node:24-bookworm-slim` and pnpm, then serves `dist/` with `nginx:alpine` on port 80. The `NPM_REGISTRY` build argument selects a mirror; never commit a mirror URL.
- `indexnow.yml` was not copied.

## Pending decisions

1. ~~Site domain~~: decided, `modsift.hagicode.com` (see above).
2. ~~Google Analytics~~: decided, on with HagiLight defaults (shared measurement ID `G-EN03FMT2Q4`, loaded only after consent).
3. ~~Deployment method~~: decided and live, gh-pages plus Cloudflare Worker `modsift-docs`.
4. ~~Download location~~: decided, the release mirror `HagiCode-org/ModSift.Release` (`RELEASES_URL` in `site.config.mjs`).
5. ~~Feedback channel~~: decided, GitHub Issues of the release mirror (`ISSUES_URL`) and QQ group 755123281.
6. ~~Logo and favicon~~: decided, one logo everywhere. It is the ModSift product icon (`repos/ModSift/resources/msix/source/icon-1024.png`) redrawn as SVG: `src/assets/logo.svg`, `public/logo.svg` and `public/favicon.svg` are identical, `public/apple-touch-icon.png` (180 px) is rendered from it, and the landing nav and the Starlight header use the same file. When the product icon changes, redraw all four from it. Colours come from the HagiLight theme picker (Forest by default). `src/styles/starlight-override.css` maps Forest onto the `@hagicode/ui` tokens and the ModSift brand colour in `src/styles/brand-tokens.css`; Ocean, Sakura and the stock palette are unchanged.

## Items to confirm

Each statement below is kept out of the pages until it is confirmed:

- Offline use (`user-guide/offline-use`): only the 0.1.0 Linux x64 acceptance numbers are recorded. Windows x64 has not been accepted, and later scanner and rule-set versions were not re-accepted. Update the page when either is done.
- Privacy (`user-guide/privacy`) and the licence agreement (`user-guide/terms`): written from SuperDucky's in-app agreements, with the analytics parts replaced by what the ModSift code does: no telemetry, no network requests of its own (the renderer CSP allows only `'self'`), local reports, a staging copy deleted after each scan, names read through the Steam client, and links opened in the system browser only when the user clicks (section 3.2). Microsoft Store uses these pages as its privacy policy and terms. Re-check the privacy page whenever the app gains a network call, telemetry or an updater. ModSift is proprietary; the licence page says so, and the FAQ answers "not open source".
- Pages mark features that exist only after 0.2.0 with a `:::note[...]` aside. Interface languages, grouped matches, the feedback tray, the large-batch panel and the searchable Rule Guide arrived in 0.3.0; rule set 1.9.0 (82 rules) arrived in 0.2.1. Keep the asides. `repos/ModSift/package.json` says 0.1.0 and does not follow the release numbers: the release mirror (`HagiCode-org/ModSift.Release`) has 0.1.0, 0.2.0, 0.3.0, 0.2.1 and 0.2.2 (marked Latest), and the release notes and the download page follow the mirror.
- The interface language is saved on the machine (`modsift.language` in localStorage). A first-start dialog asks for it, and Simplified Chinese is the default until a choice is kept; this has shipped since 0.3.0 (FAQ and `interface-language-and-sound` say so).
- Microsoft Store listing (`quick-start/download-and-install`): the product page exists and shows ModSift as free, but which version the Store serves is not known. The page names no Store version and says the Store version may differ from the releases page. Check it once the Store version is known.
- Windows signing (`quick-start/download-and-install`): the two Windows `.exe` files of 0.2.2 carry no code signature (empty PE certificate table), and the release pipeline has no signing step. The page warns in qualified words and does not tell users to change their security settings. Check the 0.2.1 and 0.3.0 files too, then revise the warning when signing is added.
- UI labels (for example "Scan mods…", "Which mods to scan?", "Needs attention", "Earlier report outdated") come from `repos/ModSift/src/renderer/i18n/en.json` and `zh.json`. Re-check them against those files when the app changes.
- English game names: Escape from Duckov, and Deep Space Pawn Shop as ModSift's English interface shows it. The game's Steam name is Probably Stolen (the product overview names both).
- Release links: content files may not contain hosts, so MDX pages import `RELEASES_URL` and `ISSUES_URL` from `site.config.mjs` and render `<a href={...}>`. `scripts/residue-patterns.mjs` exempts `HagiCode-org/ModSift.Release` (and only that) from the residue gate; keep the exemption that narrow.
- The scan-scope tables in `user-guide/scan-scope-and-coverage` follow the ModSift scanner adapters (Duckov `info.ini` and `<name>.dll`, Pawn Shop `manifest.xml` `<Assemblies>`). Re-check them when the adapters change.
- Screenshots: `src/assets/screenshots/<page>.<lang>.png` (13 views, zh-CN and en-US, 1920x1080, dark) come from `repos/shutter`. Run `node src/targets/modsift/capture.ts --page=<id> --lang=<zh-CN|en-US> --size=1920x1080 --out=<a folder outside the repositories>` from `repos/shutter` (`--list` prints the page ids; the target is `src/targets/modsift/`). The runner writes `<page>-1080p-<lang>-dark.png`, so rename the file to `<page>.<lang>.png`. The fixtures use made-up mods. Their footer shows `ModSift v0.2.0` and dashes for the scanner and rule set, so a caption must not quote a version from the footer. Each caption says the screenshot is from a version after 0.2.0. Retake them when the UI changes, and keep the caption in step with the release.

## Repository workflow (NAS sync-main reminder)

This repository follows the `local-hub-source` form: the NAS is the source and relays to GitHub. `.github/workflows/docs-deploy-gh-pages.yml` creates a `gh-pages` branch on GitHub, so the NAS-to-GitHub sync must first change from a whole-repository push mirror to sync-main (scenario 2), which `.gitea/workflows/sync-main.yml` implements. Otherwise the mirror would delete `gh-pages`. The user performs that change on the NAS (secret `GH_SYNC_TOKEN`, mirror removal).

## Working Directory

Run commands from the repository root (`repos/ModSift.Docs/`).

## Key Commands

```bash
pnpm install
pnpm run dev
pnpm run build
pnpm run build:ci          # build + blog sidebar i18n + analytics consent + built residue
pnpm run preview
pnpm run typecheck         # also what test:fast runs
pnpm run i18n:check        # audit + doctor + generated-resource check
pnpm run i18n:generate     # refresh src/i18n/generated
pnpm run verify:blog       # blog headings, SEO descriptions, i18n completeness
pnpm run verify:residue    # no product residue and no hard-coded host in tracked files
pnpm run verify:wording    # conclusion and scope wording only on their allowed pages
pnpm run verify:analytics-consent   # built site (dist/, or VERIFY_DIST_DIR): each analytics provider sits behind the cookie popup
pnpm run verify:built-residue       # built authored pages (dist/, or VERIFY_DIST_DIR), without the shared HagiLight shell
pnpm run check:registry    # registry neutrality (no mirror host in tracked files or the lockfile)
pnpm run test:residue
pnpm run test:wording
pnpm run test:analytics-consent
pnpm run test:registry
pnpm run test:sidebar
pnpm run test:warm-deployment-domains
pnpm run test:generate-i18n-resources
pnpm run test:blog-heading-validation
pnpm run test:blog-seo-description
pnpm run test:blog-i18n-completeness
```

## Content rules

- Facts only: a finding is an API and a location that matched a rule. Do not write conclusion wording ("malicious", "unsafe", or the Chinese equivalents) except on `user-guide/rule-hit-is-not-a-verdict`.
- Do not mention local mods, the mod marketplace, configuration profiles or save files except on `user-guide/scan-scope-and-coverage`, where they are named as not covered.
- Do not overstate coverage: two games, Windows and Linux x64 only, Binding of Isaac not supported.
- Authoring order: write the zh-CN page first, then the en-US page with the same slug.

## Key Paths

- `src/content/docs/`: zh-CN content at the root, en-US under `en-US/`.
- `src/config/sidebar.ts`: sidebar builder that hides empty categories.
- `src/i18n/locales/`: source-of-truth YAML UI strings for `en-US` and `zh-CN`.
- `src/i18n/generated/`: generated locale resources imported by `astro.config.mjs`; do not edit.
- `src/integrations/starlight-blog-no-tags/`: local blog integration without a tags route.
- `scripts/`: i18n generator, blog verifiers, residue, wording, analytics and registry checks.
- `tests/`: node tests for the gates and generator.

## Package management

- pnpm is pinned in `package.json` (`packageManager`). `pnpm-lock.yaml` is the only lockfile.
- Settings live in `pnpm-workspace.yaml`. `allowBuilds` lists only the reviewed install scripts.
- A local registry mirror belongs in `~/.npmrc` only. Never commit a `registry=` line or a mirror URL; `pnpm run check:registry` enforces this.
