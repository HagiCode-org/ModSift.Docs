# ModSift Docs

The documentation site for ModSift, a tool that scans the Steam Workshop mods installed on your computer and produces a scan report you can check yourself. It covers Escape from Duckov and Deep Space Storehouse on Windows x64 and Linux x64.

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

Placeholders remain for the site domain (`site.config.mjs`), the download location, the feedback channel and the logo and colours. Google Analytics is disabled, and no deployment workflow is enabled.

## License

MIT. See `LICENSE`.
