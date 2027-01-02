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
  demoLabel: string
  hero: {
    titleLines: [string, string]
    lead: [string, string]
    primary: HomeLink
    secondary: HomeLink
    demoNote: string
    microsoftStore: string
    lensHint: string
    lensLabel: string
    sampleBadge: string
    scope: string
  }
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
  answers: {
    kicker: string
    heading: string
    canLabel: string
    can: string[]
    cannotLabel: string
    cannot: string[]
    link: HomeLink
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
    pageTitle: "ModSift：逃离鸭科夫、深空当铺创意工坊模组的本地扫描工具",
    pageDescription: "ModSift 在你的电脑上扫描已安装的 Steam 创意工坊模组（逃离鸭科夫、深空当铺），列出规则命中位置、程序集覆盖范围和 SHA-256 快照指纹。只陈述事实，启用与否由你决定。",
    alternateLocaleLabel: "English",
    alternateHref: "en-US/",
    navAria: "主导航",
    demoLabel: "在线试用",
    navLinks: [
      { label: "产品概览", path: "product-overview/" },
      { label: "快速开始", path: "quick-start/first-scan/" },
      { label: "使用指南", path: "user-guide/understanding-scan-report/" },
      { label: "常见问题", path: "faq/" },
    ],
    hero: {
      titleLines: ["先查验，", "再启用。"],
      lead: ["创意工坊模组是在你电脑上运行的代码。", "ModSift 在本机扫描它们，告诉你代码调用了什么、在哪里，启用与否由你决定。"],
      primary: { label: "下载 ModSift", path: "quick-start/download-and-install/" },
      secondary: { label: "了解第一次扫描", path: "quick-start/first-scan/" },
      demoNote: "不用安装：网页演示版直接在电脑浏览器里运行，模组是虚构的，不会读取你电脑上的文件。",
      microsoftStore: "通过 Microsoft Store 下载",
      lensHint: "移动指针，透视模组",
      lensLabel: "透视",
      sampleBadge: "示意图",
      scope: "支持 逃离鸭科夫 · 深空当铺 | Windows x64 · Linux x64 · macOS | 不支持 以撒的结合",
    },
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
          line: "选一个，或一批。扫描在本机完成。",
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
      platforms: ["Windows x64", "Linux x64", "macOS"],
      items: [
        { id: "duckov", name: "逃离鸭科夫", entryLabel: "入口", entry: "info.ini → <name>.dll", extra: "Escape from Duckov" },
        { id: "pawn", name: "深空当铺", entryLabel: "入口", entry: "manifest.xml → Assemblies", extra: "Probably Stolen · 同时读取 Capabilities" },
      ],
      unsupportedLabel: "不支持",
      unsupportedName: "以撒的结合 Binding of Isaac",
      artNote: "插画由 AI 生成，不是游戏截图。",
    },
    report: {
      kicker: "报告",
      heading: "一份报告里有什么",
      sampleBadge: "示例数据",
      hint: "点一个标记，放大看",
      reset: "还原",
      alt: "ModSift 的模组详情页：最高关注度、覆盖范围、SHA-256 指纹和规则命中表",
      spots: [
        {
          id: "attention",
          label: "关注度",
          line: "这条命中值得多仔细地看？取自规则自己的等级，不是结论。",
          link: { label: "关注度", path: "user-guide/attention-levels/" },
          rect: REPORT_RECTS.header,
          pin: [1300, 216],
        },
        {
          id: "matches",
          label: "命中位置",
          line: "代码在哪里？规则、程序集、方法和 IL 偏移，一条条列清楚。",
          link: { label: "理解扫描报告", path: "user-guide/understanding-scan-report/" },
          rect: REPORT_RECTS.matches,
          pin: [1700, 513],
        },
        {
          id: "coverage",
          label: "覆盖范围",
          line: "分析了哪些部分？哪些程序集分析了，哪些没有，原因写明白。",
          link: { label: "扫描范围和覆盖缺口", path: "user-guide/scan-scope-and-coverage/" },
          rect: REPORT_RECTS.coverage,
          pin: [1425, 292],
        },
        {
          id: "fingerprint",
          label: "指纹",
          line: "报告对应哪一份文件？SHA-256 把报告绑定到被分析的那一份。",
          link: { label: "什么时候需要重新扫描", path: "user-guide/when-to-rescan/" },
          rect: REPORT_RECTS.fingerprint,
          pin: [1405, 352],
        },
      ],
    },
    answers: {
      kicker: "边界",
      heading: "能回答什么，不回答什么",
      canLabel: "ModSift 能回答",
      can: [
        "这个模组的代码引用了哪些规则关注的 API",
        "在哪个程序集、哪个方法、哪个位置",
        "哪些程序集分析了，哪些没有，原因是什么",
        "这份报告对应的，是不是你硬盘上的这一份文件",
      ],
      cannotLabel: "ModSift 不回答",
      cannot: [
        "这个模组能不能放心启用",
        "代码为什么要引用这些 API",
        "支持范围之外的游戏，例如以撒的结合",
      ],
      link: { label: "规则命中的含义", path: "user-guide/rule-hit-is-not-a-verdict/" },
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
      primary: { label: "下载 ModSift", path: "quick-start/download-and-install/" },
      secondary: { label: "了解第一次扫描", path: "quick-start/first-scan/" },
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
    pageTitle: "ModSift: a local scanner for Escape from Duckov and Deep Space Pawn Shop Workshop mods",
    pageDescription: "ModSift scans your installed Steam Workshop mods for Escape from Duckov and Deep Space Pawn Shop on your own computer, and shows rule-match locations, assembly coverage and SHA-256 snapshot fingerprints. Facts only; whether to enable a mod is up to you.",
    alternateLocaleLabel: "简体中文",
    alternateHref: "",
    navAria: "Primary navigation",
    demoLabel: "Try it online",
    navLinks: [
      { label: "Overview", path: "en-US/product-overview/" },
      { label: "Quick Start", path: "en-US/quick-start/first-scan/" },
      { label: "User Guide", path: "en-US/user-guide/understanding-scan-report/" },
      { label: "FAQ", path: "en-US/faq/" },
    ],
    hero: {
      titleLines: ["Inspect first.", "Enable later."],
      lead: ["Workshop mods are code that runs on your computer.", "ModSift scans them locally and shows what the code calls and where. Whether to enable a mod is up to you."],
      primary: { label: "Download ModSift", path: "en-US/quick-start/download-and-install/" },
      secondary: { label: "See how a first scan works", path: "en-US/quick-start/first-scan/" },
      demoNote: "No install needed: the web demo runs in a desktop browser with made-up mods and reads nothing on your computer.",
      microsoftStore: "Download from Microsoft Store",
      lensHint: "Move your pointer to look inside",
      lensLabel: "X-RAY",
      sampleBadge: "Illustration",
      scope: "Supports Escape from Duckov · Deep Space Pawn Shop | Windows x64 · Linux x64 · macOS | Not Binding of Isaac",
    },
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
          line: "Pick one, or a whole batch. Scanning runs on your computer.",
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
      platforms: ["Windows x64", "Linux x64", "macOS"],
      items: [
        { id: "duckov", name: "Escape from Duckov", entryLabel: "Entry", entry: "info.ini → <name>.dll", extra: "Simplified Chinese: 逃离鸭科夫" },
        { id: "pawn", name: "Deep Space Pawn Shop", entryLabel: "Entry", entry: "manifest.xml → Assemblies", extra: "Steam: Probably Stolen · also reads Capabilities" },
      ],
      unsupportedLabel: "Not supported",
      unsupportedName: "Binding of Isaac",
      artNote: "Illustrations are AI-generated, not game screenshots.",
    },
    report: {
      kicker: "The report",
      heading: "What is in a report",
      sampleBadge: "Sample data",
      hint: "Tap a marker to zoom in",
      reset: "Reset",
      alt: "ModSift's mod detail page: highest attention, coverage, SHA-256 fingerprint and the rule-match table",
      spots: [
        {
          id: "attention",
          label: "Attention",
          line: "How closely should you look at this match? Taken from the rule's own level; it says how closely to look, not what to conclude.",
          link: { label: "Attention levels", path: "en-US/user-guide/attention-levels/" },
          rect: REPORT_RECTS.header,
          pin: [1300, 216],
        },
        {
          id: "matches",
          label: "Match locations",
          line: "Where is the code? Rule, assembly, method and IL offset, one line per match.",
          link: { label: "Understanding the report", path: "en-US/user-guide/understanding-scan-report/" },
          rect: REPORT_RECTS.matches,
          pin: [1700, 513],
        },
        {
          id: "coverage",
          label: "Coverage",
          line: "What was analysed? Which assemblies were, which were not, and why.",
          link: { label: "Scan scope and coverage gaps", path: "en-US/user-guide/scan-scope-and-coverage/" },
          rect: REPORT_RECTS.coverage,
          pin: [1425, 292],
        },
        {
          id: "fingerprint",
          label: "Fingerprint",
          line: "Which files does the report describe? SHA-256 ties it to the exact files that were analysed.",
          link: { label: "When to rescan", path: "en-US/user-guide/when-to-rescan/" },
          rect: REPORT_RECTS.fingerprint,
          pin: [1405, 352],
        },
      ],
    },
    answers: {
      kicker: "Boundaries",
      heading: "What it answers, and what it does not",
      canLabel: "ModSift answers",
      can: [
        "Which APIs of interest the mod's code references",
        "In which assembly, method and location",
        "Which assemblies were analysed, which were not, and why",
        "Whether the report describes the exact files on your disk",
      ],
      cannotLabel: "ModSift does not answer",
      cannot: [
        "Whether the mod is fine to enable",
        "Why the code references those APIs",
        "Games outside the supported list, such as Binding of Isaac",
      ],
      link: { label: "What a rule match means", path: "en-US/user-guide/rule-hit-is-not-a-verdict/" },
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
      primary: { label: "Download ModSift", path: "en-US/quick-start/download-and-install/" },
      secondary: { label: "See how a first scan works", path: "en-US/quick-start/first-scan/" },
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
