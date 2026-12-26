import { defineConfig } from "astro/config"
import starlight from "@astrojs/starlight"
import sitemap from "@astrojs/sitemap"
import mdx from "@astrojs/mdx"
import rehypeExternalLinks from "rehype-external-links"
import hagilight from "@hagicode/hagilight-starlight"
import { locales as HAGILIGHT_LOCALES } from "@hagicode/hagilight-starlight/locales"
import { hagilight as hagilightDiscovery } from "@hagicode/hagilight/integration"

import starlightBlog from "./src/integrations/starlight-blog-no-tags/index.mjs"
import { DOCS_SIDEBAR } from "./src/config/sidebar.ts"
import { THEME_MODE_SCRIPT } from "./src/scripts/theme-mode.mjs"
import { BLOG_UI_TRANSLATIONS, DOCS_LOCALE_RESOURCES, DOCS_LOCALES } from "./src/i18n/generated/docs-locale-resources.mjs"
import { DEMO_URL, ISSUES_URL, RELEASE_REPO_URL, SITE_BASE, SITE_URL } from "./site.config.mjs"

const DEFAULT_DOCS_UI = DOCS_LOCALE_RESOURCES["zh-CN"].starlight

// Starlight locales: the shared HagiLight entry for each language (so its header, footer and language chooser agree
// with the rest of the sites), overridden by this site's own label and lang. zh-CN stays on the root route.
const HAGILIGHT_LOCALES_BY_LANG = new Map(Object.values(HAGILIGHT_LOCALES).map((locale) => [locale.lang, locale]))
const DOCS_LOCALE_CONFIG = Object.fromEntries(
  Object.entries(DOCS_LOCALES).map(([routeLocale, locale]) => {
    const sharedLocale = HAGILIGHT_LOCALES_BY_LANG.get(locale.lang)
    if (!sharedLocale) {
      throw new Error(`HagiLight does not define the docs locale "${locale.lang}".`)
    }
    return [routeLocale, { ...sharedLocale, ...locale }]
  }),
)

// https://astro.build/config
// Analytics stay on with HagiLight's defaults, the same defaults as the other docs sites in this family: Google Analytics, PostHog and 51LA load only
// after a visitor accepts them in the cookie popup. `pnpm run verify:analytics-consent` checks the built site.
export default defineConfig({
  site: SITE_URL,
  base: SITE_BASE,
  build: {
    inlineStylesheets: "never",
  },
  markdown: {
    syntaxHighlight: {
      type: "shiki",
      excludeLangs: ["math"],
    },
    rehypePlugins: [
      [
        rehypeExternalLinks,
        {
          target: "_blank",
          rel: ["noopener", "noreferrer"],
        },
      ],
    ],
  },
  vite: {
    resolve: {
      alias: {
        "@": new URL("./src", import.meta.url).pathname,
      },
    },
  },
  integrations: [
    starlight({
      title: DEFAULT_DOCS_UI.site.title,
      description: DEFAULT_DOCS_UI.site.description,
      favicon: "/favicon.svg",
      // One logo everywhere: the ModSift product icon, redrawn as SVG.
      logo: { src: "./src/assets/logo.svg", alt: "ModSift" },
      head: [
        { tag: "link", attrs: { rel: "apple-touch-icon", href: `${SITE_BASE.replace(/\/$/, "")}/apple-touch-icon.png` } },
        // Sets the `dark` class that the @hagicode/ui tokens use, from data-theme (see src/scripts/theme-mode.mjs).
        { tag: "script", content: THEME_MODE_SCRIPT },
      ],
      defaultLocale: "root",
      locales: DOCS_LOCALE_CONFIG,
      sidebar: DOCS_SIDEBAR,
      customCss: ["./src/styles/starlight-override.css"],
      plugins: [
        hagilight({
          links: {
            siteId: "modsift-docs",
            siteUrl: `${SITE_URL}/`,
            // Site-wide entry to the browser demo of the app (repos/ModSift, src/web-demo).
            extraLinks: {
              header: [{ id: "web-demo", href: DEMO_URL, external: true, label: { "zh-CN": "在线试用", "en-US": "Web demo" } }],
            },
            // The shared footer catalog points at the parent product. Keep the family structure (related sites, about, blog,
            // sitemap, filings) and swap or drop what would send a ModSift reader to the wrong product.
            overrides: {
              github: { href: RELEASE_REPO_URL },
              issueFeedback: { href: ISSUES_URL },
              support: { href: "/user-guide/get-help/" },
            },
            removeLinks: {
              // Install and download links of the parent product; the shared footer brand block takes its buttons from these.
              quick: ["downloadClient", "microsoftStore", "dockerCompose", "productDocs"],
              // The parent product's QQ group and Discord server; ModSift's own group is on the feedback page.
              community: ["discord", "qqGroup"],
              // The sister product's store listing. Built from parts because the residue gate (D8) bans its name in source.
              relatedSites: ["super" + "ducky-store"],
            },
          },
          // The end-of-article introduction and the floating banner promote the parent product, not ModSift.
          hagicodePromotion: { enabled: false },
          promoto: { enabled: false },
        }),
        starlightBlog({
          // Every locale is listed explicitly, because the blog falls back to zh-CN for a missing key.
          title: {
            "zh-CN": "博客",
            "en-US": "Blog",
          },
        }),
        {
          name: "modsift-blog-i18n",
          hooks: {
            "i18n:setup": ({ injectTranslations }) => {
              // Blog UI strings come from src/i18n/locales (generated), so the starlight-blog keys resolve in both locales.
              injectTranslations(BLOG_UI_TRANSLATIONS)
            },
            "config:setup": () => {},
          },
        },
      ],
    }),
    mdx(),
    sitemap(),
    hagilightDiscovery({ llms: { title: "ModSift Docs", summary: "ModSift 的产品文档、快速开始、使用指南与博客。" } }),
  ],
  scopedStyleStrategy: "where",
})
