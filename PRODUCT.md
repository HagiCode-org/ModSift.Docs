# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **主要用户**：在 Windows x64 或 Linux x64 电脑上，通过 Steam 创意工坊安装 *Escape from Duckov*（逃离鸭科夫）或 *Probably Stolen*（深空当铺）模组的普通玩家。
- **核心使用场景与任务**：玩家在下载、安装或更新创意工坊模组前后，希望借助 ModSift 扫描本地已安装模组，并通过文档站快速完成上手操作、看懂扫描报告中的规则命中与覆盖缺口、理解“规则命中不等于安全或恶意结论”，从而自行核对并决定是否启用该模组。

## Product Purpose

ModSift Docs 是 ModSift 的官方双语 Web 文档站（简体中文 `zh-CN` 为根路径 `/` 默认基线，英文 `en-US` 位于 `/en-US/`）。

它存在的目的，是帮助普通模组玩家在不依赖专业逆向或安全背景的前提下，顺利完成 ModSift 的安装与首次扫描，准确阅读扫描报告中的事实字段（规则编号、程序集/方法/IL 偏移或元数据位置、覆盖范围与缺口原因、SHA-256 快照指纹），并明确理解 ModSift 的支持范围与不覆盖边界。

成功的标志是：玩家能够按照文档独立完成第一次扫描、准确核对报告事实与覆盖范围，并理解规则命中的客观含义，不被误导为“风险评级”或“安全判决”。

## Positioning

ModSift Docs 定位为聚焦双语（`zh-CN` / `en-US`）产品说明、快速上手与扫描报告解读指引的独立静态文档站。

与以“自动安全评分、风险等级或黑白名单判决”为核心的扫描工具文档不同，ModSift Docs 围绕 ModSift“只陈述事实、不下结论”的机制展开：文档逐项解释代码定位、覆盖缺口与 SHA-256 指纹核对方式，明确区分“代码引用了某条规则关注的 API”与“模组是否安全”，把最终启用决策交还给用户。

## Operating Context

- **运行底座**：基于 Astro 与 Starlight 构建的静态 Web 文档站点（开发服务器默认端口 `31265`），提供简体中文根路径 `/`、`/en-US/` 英文路径、无标签博客以及自动隐藏空分类的侧边栏（`src/config/sidebar.ts`）。
- **双语 authoring 流程**：以 `zh-CN` 为内容基线优先编写与维护页面，再按相同 slug 编写对应 `en-US` 页面；界面 UI 文案统一在 `src/i18n/locales/` 的 YAML 文件中维护，通过 `hagi18n` 与 `pnpm run i18n:generate` 生成至 `src/i18n/generated/`。
- **质量与事实门禁**：通过 `pnpm run verify:wording`、`pnpm run verify:residue`、`pnpm run verify:analytics-consent`、`pnpm run verify:blog`、`pnpm run i18n:check` 与 `pnpm run build:ci` 校验用词边界、残留清理、统计代码经同意后加载及双语一致性。

## Capabilities and Constraints

- **已确认的站点内容结构**：
  - 入口落地页：`src/pages/index.astro`（`zh-CN`）与 `src/pages/en-US/index.astro`（`en-US`）。
  - 核心文档栏目：产品概览（`product-overview`）、快速开始（`quick-start/download-and-install`、`quick-start/first-scan`）、使用指南（`user-guide/scan-workshop-mods`、`understanding-scan-report`、`rule-hit-is-not-a-verdict`、`scan-scope-and-coverage`、`when-to-rescan`、`offline-use`、`privacy`）、常见问题（`faq`）、发布说明（`release-notes`，当前为空占位）以及欢迎博客（`blog/2026-12-05-welcome`）。
- **已确认的产品覆盖约束**：
  - ModSift 仅扫描本机已通过 Steam 创意工坊安装的模组，支持游戏限定为 *Escape from Duckov*（逃离鸭科夫）与 *Probably Stolen*（深空当铺），支持平台限定为 Windows x64 与 Linux x64。
  - 明确不支持 *Binding of Isaac*（以撒的结合）；不覆盖游戏支持清单之外的程序集、本地自制模组、模组市场内容、配置方案与存档文件。
- **用词与配置约束**：
  - 报告只陈述事实，不给出风险等级或安全结论；结论性字眼仅允许出现在专门解释“规则命中不等于判决”的页面（`user-guide/rule-hit-is-not-a-verdict`），未覆盖清单仅允许出现在 `user-guide/scan-scope-and-coverage`（由 `verify:wording` 门禁检查）。
  - 站点域名仅允许在 `site.config.mjs` 中定义（由 `verify:residue` 门禁检查）。
- **明确待定事项（尚未拍板，后续工作不得提前编造或越界声称）**：
  - **正式站点域名**：已定为 `modsift.hagicode.com`，只在 `site.config.mjs` 中定义。
  - **下载与反馈渠道**：已定。下载在发布镜像 `HagiCode-org/ModSift.Release` 的发布页，反馈走它的 GitHub Issues 和 QQ 群 755123281；链接常量在 `site.config.mjs`。
  - **离线使用与隐私声明**：离线验收只做过 0.1.0 的 Linux x64，Windows x64 尚未验收，`user-guide/offline-use` 只记录已验收的部分；隐私页按应用代码的实际行为书写。
  - **应用细节与译名核对**：界面文案取自 ModSift 的 `en.json` 与 `zh.json`；英文游戏名用界面里的 Deep Space Pawn Shop，Steam 上的名称是 Probably Stolen。
  - **统计与部署**：Google Analytics、PostHog 与 51LA 已开启（HagiLight 默认值），仅在访问者通过 Cookie 弹窗同意后加载（`verify:analytics-consent` 检查同意门控）；自动部署工作流尚未启用。

## Brand Commitments

- **名称与许可**：产品名称为 **ModSift**，文档站名称为 **ModSift 文档** / **ModSift Docs**；仓库遵循 MIT 协议（`LICENSE`）。
- **表达基调与透明声明**：客观、克制、事实导向，不夸大覆盖范围，不替用户做出安全或风险判断；站内保留 AI 翻译与 AI 参与的披露文案（`src/i18n/locales/*/common.yml` 中的 `aiDisclosure`）。
- **站内链接策略**：不配置 `editLink` 与社交链接；正文只链接到发布镜像的发布页和 Issues 页（`RELEASES_URL`、`ISSUES_URL`）。
- **品牌标识**：全站只用一个标识，即 ModSift 产品图标（`repos/ModSift/resources/msix/source/icon-1024.png`）的 SVG 重绘版：`src/assets/logo.svg`、`public/logo.svg`、`public/favicon.svg` 内容一致，`public/apple-touch-icon.png` 由其渲染；首页导航与 Starlight 页头使用同一文件。`src/styles/starlight-override.css` 仍不含配色，配色由 HagiLight 主题选择器提供。

## Evidence on Hand

- **已编写文档与页面**：
  - 中文入口与文档：`src/pages/index.astro`、`src/content/docs/product-overview.mdx`、`src/content/docs/quick-start/*.mdx`、`src/content/docs/user-guide/*.mdx`、`src/content/docs/faq/index.mdx`、`src/content/docs/release-notes.mdx`、`src/content/docs/blog/2026-12-05-welcome.mdx`。
  - 英文入口与文档：`src/pages/en-US/index.astro`、`src/content/docs/en-US/product-overview.mdx`、`src/content/docs/en-US/release-notes.mdx`。
- **站点配置与校验资产**：`README.md`、`AGENTS.md`、`astro.config.mjs`、`site.config.mjs`、`src/config/sidebar.ts`、`hagi18n.yaml`、`src/i18n/locales/{zh-CN,en-US}/*.yml`、`scripts/residue-patterns.mjs`。
- **标识资产**：`src/assets/logo.svg`、`public/logo.svg`、`public/favicon.svg`、`public/apple-touch-icon.png`。
- **明确缺失的证据（不得自行虚构）**：用户证言、使用案例、性能基准数据、定价信息、正式安装包下载地址、正式反馈入口与正式站点域名。

## Product Principles

1. **事实优先，不代下判决**：始终把扫描报告解释为“API 引用位置 + 覆盖范围 + SHA-256 指纹”的客观记录，将是否启用模组的判断权完整留给玩家。
2. **边界透明，未确认不先声称**：清晰标示支持的双游戏与双平台、扫描缺口以及待确认的离线/隐私/渠道信息，绝不用模糊或绝对化承诺填补空白。
3. **双语同构，以中文为基线**：以 `zh-CN` 为首要内容源，按同 slug 与统一术语维护 `en-US` 文档，确保核心信息与结构在双语之间一致。
4. **新手友好，直达第一次扫描与读懂报告**：围绕普通玩家从安装、发起首次扫描到读懂第一屏报告的最短操作路径组织说明，降低理解门槛。
