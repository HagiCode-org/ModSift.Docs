// Copy of the landing page, one block per locale. The page is image-led, so every string here is short on purpose.
// Paths are relative to the site base and end with a slash.

export type HomeLocale = "zh-CN" | "en-US"

export interface HomeLink {
  label: string
  path: string
}

export interface HomeContent {
  lang: HomeLocale
  pageTitle: string
  pageDescription: string
  alternateLocaleLabel: string
  alternateHref: string
  navAria: string
  navLinks: HomeLink[]
  hero: {
    titleLines: [string, string]
    lead: [string, string]
    primary: HomeLink
    secondary: HomeLink
    microsoftStore: string
    lensHint: string
    lensLabel: string
    sampleBadge: string
  }
  marquee: string[]
  flow: {
    kicker: string
    heading: string
    sampleBadge: string
    steps: Array<{ num: string; title: string; line: string; link: HomeLink; shot: "list" | "list-scanning-large" | "detail-snippet"; alt: string }>
  }
  games: {
    kicker: string
    heading: string
    platforms: string[]
    items: Array<{ id: "duckov" | "pawn"; name: string; entryLabel: string; entry: string; extra: string }>
    unsupportedLabel: string
    unsupportedName: string
    artNote: string
  }
  report: {
    kicker: string
    heading: string
    sampleBadge: string
    hint: string
    reset: string
    alt: string
    spots: Array<{ id: string; label: string; line: string; link: HomeLink; rect: [number, number, number, number]; pin: [number, number] }>
  }
  seal: {
    kicker: string
    heading: string
    sampleBadge: string
    currentLabel: string
    changedLabel: string
    currentStatus: string
    changedStatus: string
    currentHash: string
    changedHash: string
    currentLine: string
    changedLine: string
    link: HomeLink
    switchAria: string
  }
  cta: {
    heading: string
    primary: HomeLink
    secondary: HomeLink
    tertiary: HomeLink
  }
  footer: {
    note: string
    links: HomeLink[]
  }
}

// Rectangles are [x, y, width, height] and pins are [x, y], in pixels of the 1920x1080 report screenshot.
// Each pin sits on an empty part of the screenshot, so it never covers text.
const REPORT_RECTS = {
  header: [1020, 91, 880, 156],
  coverage: [1020, 265, 434, 202],
  fingerprint: [1034, 338, 408, 90],
  matches: [1020, 485, 880, 545],
} satisfies Record<string, [number, number, number, number]>

const CURRENT_HASH = "e3b0c442 98fc1c14 9afbf4c8 996fb924 27ae41e4 649b934c a495991b 7852b855"
const CHANGED_HASH = "7f83b165 7ff1fc53 b92dc181 48a1d65d fc2d4b1f a3d67728 4addd200 126d9069"

export const HOME_CONTENT: Record<HomeLocale, HomeContent> = {
  "zh-CN": {
    lang: "zh-CN",
    pageTitle: "ModSift 文档 — 先查验，再启用创意工坊模组",
    pageDescription: "ModSift 扫描你已安装的 Steam 创意工坊模组，给出规则命中位置、程序集覆盖范围和 SHA-256 快照指纹。只陈述事实，不下结论。",
    alternateLocaleLabel: "English",
    alternateHref: "en-US/",
    navAria: "主导航",
    navLinks: [
      { label: "产品概览", path: "product-overview/" },
      { label: "快速开始", path: "quick-start/first-scan/" },
      { label: "使用指南", path: "user-guide/understanding-scan-report/" },
      { label: "常见问题", path: "faq/" },
    ],
    hero: {
      titleLines: ["先查验，", "再启用。"],
      lead: ["扫描你已安装的创意工坊模组。", "只陈述事实，不下结论。"],
      primary: { label: "开始第一次扫描", path: "quick-start/first-scan/" },
      secondary: { label: "下载与安装", path: "quick-start/download-and-install/" },
      microsoftStore: "通过 Microsoft Store 下载",
      lensHint: "移动指针，透视模组",
      lensLabel: "透视",
      sampleBadge: "示意图",
    },
    marquee: ["逃离鸭科夫", "深空当铺", "Windows x64", "Linux x64", "规则命中", "覆盖范围", "SHA-256 指纹", "只陈述事实"],
    flow: {
      kicker: "三步",
      heading: "列出，扫描，读报告",
      sampleBadge: "示例数据",
      steps: [
        {
          num: "01",
          title: "列出",
          line: "已安装的创意工坊模组，一屏看全。",
          link: { label: "查找和筛选模组", path: "user-guide/find-and-filter-mods/" },
          shot: "list",
          alt: "ModSift 的模组列表：按游戏、状态和关注度筛选",
        },
        {
          num: "02",
          title: "扫描",
          line: "选一个，或一批。随时可以取消。",
          link: { label: "第一次扫描", path: "quick-start/first-scan/" },
          shot: "list-scanning-large",
          alt: "ModSift 正在扫描一大批模组，进度按关注度着色",
        },
        {
          num: "03",
          title: "读报告",
          line: "每条命中都带着位置，还能展开代码。",
          link: { label: "理解扫描报告", path: "user-guide/understanding-scan-report/" },
          shot: "detail-snippet",
          alt: "ModSift 报告详情：规则命中的方法、IL 偏移和展开的 C# 代码",
        },
      ],
    },
    games: {
      kicker: "支持范围",
      heading: "两款游戏",
      platforms: ["Windows x64", "Linux x64"],
      items: [
        { id: "duckov", name: "逃离鸭科夫", entryLabel: "入口", entry: "info.ini → <name>.dll", extra: "Escape from Duckov" },
        { id: "pawn", name: "深空当铺", entryLabel: "入口", entry: "manifest.xml → Assemblies", extra: "Probably Stolen · 同时读取 Capabilities" },
      ],
      unsupportedLabel: "不支持",
      unsupportedName: "以撒的结合 Binding of Isaac",
      artNote: "插画由 AI 生成，不是游戏截图。",
    },
    report: {
      kicker: "一份报告",
      heading: "四个事实",
      sampleBadge: "示例数据",
      hint: "点一个标记，放大看",
      reset: "还原",
      alt: "ModSift 的模组详情页：最高关注度、覆盖范围、SHA-256 指纹和规则命中表",
      spots: [
        {
          id: "attention",
          label: "关注度",
          line: "取自规则自己的等级，说明值得多仔细地看，不是结论。",
          link: { label: "关注度", path: "user-guide/attention-levels/" },
          rect: REPORT_RECTS.header,
          pin: [1300, 216],
        },
        {
          id: "matches",
          label: "命中位置",
          line: "规则、程序集、方法和 IL 偏移，一条条列清楚。",
          link: { label: "理解扫描报告", path: "user-guide/understanding-scan-report/" },
          rect: REPORT_RECTS.matches,
          pin: [1700, 513],
        },
        {
          id: "coverage",
          label: "覆盖范围",
          line: "哪些程序集分析了，哪些没有，原因写明白。",
          link: { label: "扫描范围和覆盖缺口", path: "user-guide/scan-scope-and-coverage/" },
          rect: REPORT_RECTS.coverage,
          pin: [1425, 292],
        },
        {
          id: "fingerprint",
          label: "指纹",
          line: "SHA-256 把报告绑定到被分析的那一份文件。",
          link: { label: "什么时候需要重新扫描", path: "user-guide/when-to-rescan/" },
          rect: REPORT_RECTS.fingerprint,
          pin: [1405, 352],
        },
      ],
    },
    seal: {
      kicker: "SHA-256",
      heading: "文件一变，封印就破",
      sampleBadge: "示例指纹",
      currentLabel: "当前文件",
      changedLabel: "模组更新后",
      currentStatus: "指纹匹配 · 报告有效",
      changedStatus: "指纹变化 · 已过期",
      currentHash: CURRENT_HASH,
      changedHash: CHANGED_HASH,
      currentLine: "报告对应的正是你硬盘上的这一份文件。",
      changedLine: "文件变了。旧报告标为已过期，等你重新扫描。",
      link: { label: "什么时候需要重新扫描", path: "user-guide/when-to-rescan/" },
      switchAria: "模拟模组更新",
    },
    cta: {
      heading: "现在就扫一次",
      primary: { label: "开始第一次扫描", path: "quick-start/first-scan/" },
      secondary: { label: "下载与安装", path: "quick-start/download-and-install/" },
      tertiary: { label: "常见问题", path: "faq/" },
    },
    footer: {
      note: "ModSift Docs · MIT License · 仅陈述扫描事实，不作结论",
      links: [
        { label: "产品概览", path: "product-overview/" },
        { label: "反馈与社区", path: "user-guide/get-help/" },
        { label: "隐私", path: "user-guide/privacy/" },
        { label: "欢迎博客", path: "blog/2026-12-05-welcome/" },
        { label: "English", path: "en-US/" },
      ],
    },
  },
  "en-US": {
    lang: "en-US",
    pageTitle: "ModSift Docs — Inspect Workshop mods before you enable them",
    pageDescription: "ModSift scans your installed Steam Workshop mods and shows rule-match locations, assembly coverage and SHA-256 snapshot fingerprints. Facts only, no verdicts.",
    alternateLocaleLabel: "简体中文",
    alternateHref: "",
    navAria: "Primary navigation",
    navLinks: [
      { label: "Overview", path: "en-US/product-overview/" },
      { label: "Quick Start", path: "en-US/quick-start/first-scan/" },
      { label: "User Guide", path: "en-US/user-guide/understanding-scan-report/" },
      { label: "FAQ", path: "en-US/faq/" },
    ],
    hero: {
      titleLines: ["Inspect first.", "Enable later."],
      lead: ["Scan your installed Workshop mods.", "Facts only, no verdicts."],
      primary: { label: "Run your first scan", path: "en-US/quick-start/first-scan/" },
      secondary: { label: "Download & install", path: "en-US/quick-start/download-and-install/" },
      microsoftStore: "Download from Microsoft Store",
      lensHint: "Move your pointer to look inside",
      lensLabel: "X-RAY",
      sampleBadge: "Illustration",
    },
    marquee: ["Escape from Duckov", "Deep Space Pawn Shop", "Windows x64", "Linux x64", "Rule matches", "Coverage", "SHA-256 fingerprint", "Facts only"],
    flow: {
      kicker: "Three steps",
      heading: "List, scan, read",
      sampleBadge: "Sample data",
      steps: [
        {
          num: "01",
          title: "List",
          line: "Every installed Workshop mod on one screen.",
          link: { label: "Find and filter mods", path: "en-US/user-guide/find-and-filter-mods/" },
          shot: "list",
          alt: "ModSift's mod list, filtered by game, status and attention",
        },
        {
          num: "02",
          title: "Scan",
          line: "Pick one, or a whole batch. Cancel any time.",
          link: { label: "Your first scan", path: "en-US/quick-start/first-scan/" },
          shot: "list-scanning-large",
          alt: "ModSift scanning a large batch of mods, progress coloured by attention",
        },
        {
          num: "03",
          title: "Read",
          line: "Every match carries its location, and the code opens inline.",
          link: { label: "Understanding the report", path: "en-US/user-guide/understanding-scan-report/" },
          shot: "detail-snippet",
          alt: "ModSift report detail: the matching method, IL offset and expanded C# code",
        },
      ],
    },
    games: {
      kicker: "Supported",
      heading: "Two games",
      platforms: ["Windows x64", "Linux x64"],
      items: [
        { id: "duckov", name: "Escape from Duckov", entryLabel: "Entry", entry: "info.ini → <name>.dll", extra: "Simplified Chinese: 逃离鸭科夫" },
        { id: "pawn", name: "Deep Space Pawn Shop", entryLabel: "Entry", entry: "manifest.xml → Assemblies", extra: "Steam: Probably Stolen · also reads Capabilities" },
      ],
      unsupportedLabel: "Not supported",
      unsupportedName: "Binding of Isaac",
      artNote: "Illustrations are AI-generated, not game screenshots.",
    },
    report: {
      kicker: "One report",
      heading: "Four facts",
      sampleBadge: "Sample data",
      hint: "Tap a marker to zoom in",
      reset: "Reset",
      alt: "ModSift's mod detail page: highest attention, coverage, SHA-256 fingerprint and the rule-match table",
      spots: [
        {
          id: "attention",
          label: "Attention",
          line: "Taken from the rule's own level. It says how closely to look, not what to conclude.",
          link: { label: "Attention levels", path: "en-US/user-guide/attention-levels/" },
          rect: REPORT_RECTS.header,
          pin: [1300, 216],
        },
        {
          id: "matches",
          label: "Match locations",
          line: "Rule, assembly, method and IL offset, one line per match.",
          link: { label: "Understanding the report", path: "en-US/user-guide/understanding-scan-report/" },
          rect: REPORT_RECTS.matches,
          pin: [1700, 513],
        },
        {
          id: "coverage",
          label: "Coverage",
          line: "Which assemblies were analysed, which were not, and why.",
          link: { label: "Scan scope and coverage gaps", path: "en-US/user-guide/scan-scope-and-coverage/" },
          rect: REPORT_RECTS.coverage,
          pin: [1425, 292],
        },
        {
          id: "fingerprint",
          label: "Fingerprint",
          line: "SHA-256 ties the report to the exact files that were analysed.",
          link: { label: "When to rescan", path: "en-US/user-guide/when-to-rescan/" },
          rect: REPORT_RECTS.fingerprint,
          pin: [1405, 352],
        },
      ],
    },
    seal: {
      kicker: "SHA-256",
      heading: "Change the file, break the seal",
      sampleBadge: "Sample fingerprint",
      currentLabel: "Current files",
      changedLabel: "After a mod update",
      currentStatus: "Fingerprint matches · report valid",
      changedStatus: "Fingerprint changed · outdated",
      currentHash: CURRENT_HASH,
      changedHash: CHANGED_HASH,
      currentLine: "The report describes exactly the files on your disk.",
      changedLine: "The files changed. The old report is marked outdated until you rescan.",
      link: { label: "When to rescan", path: "en-US/user-guide/when-to-rescan/" },
      switchAria: "Simulate a mod update",
    },
    cta: {
      heading: "Scan one now",
      primary: { label: "Run your first scan", path: "en-US/quick-start/first-scan/" },
      secondary: { label: "Download & install", path: "en-US/quick-start/download-and-install/" },
      tertiary: { label: "FAQ", path: "en-US/faq/" },
    },
    footer: {
      note: "ModSift Docs · MIT License · Facts only, no verdicts",
      links: [
        { label: "Overview", path: "en-US/product-overview/" },
        { label: "Get help", path: "en-US/user-guide/get-help/" },
        { label: "Privacy", path: "en-US/user-guide/privacy/" },
        { label: "Welcome post", path: "en-US/blog/2026-12-05-welcome/" },
        { label: "简体中文", path: "" },
      ],
    },
  },
}
