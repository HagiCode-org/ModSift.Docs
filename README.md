# ModSift Docs

The documentation site for ModSift, a tool that scans the Steam Workshop mods installed on your computer and produces a scan report you can check yourself. It covers Escape from Duckov and Deep Space Pawn Shop on Windows x64, Linux x64 and macOS.

The site is built with Astro and Starlight. Chinese (zh-CN) is the root locale and English (en-US) is under `/en-US/`.

## Commands

```bash
pnpm install
pnpm run dev            # local dev server (PORT_DOCS, default 31265)
pnpm run build          # static build into dist/
pnpm run build:ci       # build plus the blog, analytics and residue checks
pnpm run typecheck
pnpm run i18n:check
pnpm run verify:blog
pnpm run verify:residue
pnpm run verify:wording
```

See `AGENTS.md` for the full command list, the replication source, the pending decisions and the content rules.

## Status

The site is deployed at `https://modsift.hagicode.com` (set in `site.config.mjs`). The Cloudflare Worker `modsift-docs` deploys the `gh-pages` branch, which `.github/workflows/docs-deploy-gh-pages.yml` publishes on push to `main`. The shared header, footer, theme picker and language chooser come from HagiLight (`@hagicode/hagilight-starlight`). The logo and favicon are the ModSift product icon redrawn as SVG. Google Analytics, PostHog and 51LA are on with HagiLight defaults and load only after a visitor accepts them in the cookie popup.

## Repository layout

- `src/`: Astro and Starlight source; content is under `src/content/docs/` (zh-CN at the root, en-US under `en-US/`), UI strings under `src/i18n/`
- `scripts/`: the i18n generator, blog checks, and the residue, wording and analytics gates
- `tests/`: `node --test` suites for the gates and the generator
- `public/`: static files such as the logo and favicon
- `.github/workflows/`: docs CI and the `gh-pages` branch publish workflow
- `Dockerfile`: static-site image (Node build, served by nginx) for the local Coolify deployment

## License

MIT. See `LICENSE`.
