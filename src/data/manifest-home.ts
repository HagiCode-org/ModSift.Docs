export type HomeLocale = "zh-CN" | "en-US"

export interface InspectorRow {
  id: string
  code: string
  subject: string
  detail: string
  statusKind: "analyzed" | "gap" | "match" | "seal"
  statusLabel: string
  traceExplanation: string
  guidePath: string
  guideLabel: string
}

export interface ManifestHomeContent {
  lang: HomeLocale
  pageTitle: string
  pageDescription: string
  alternateLocaleLabel: string
  alternateHref: string
  navLinks: Array<{ label: string; path: string }>
  heroTitle: string
  heroLead: string
  primaryCta: { label: string; path: string }
  secondaryCta: { label: string; path: string }
  specRows: Array<{ term: string; value: string }>
  inspectorTitle: string
  inspectorSyntheticBadge: string
  inspectorColumns: [string, string, string]
  tabs: Array<{
    id: "matches" | "coverage" | "fingerprint"
    label: string
    code: string
    summary: string
    rows: InspectorRow[]
  }>
  fingerprintToggle: {
    currentLabel: string
    changedLabel: string
    currentStatus: string
    changedStatus: string
    currentHash: string
    changedHash: string
    currentTrace: string
    changedTrace: string
  }
  tracePrefix: string
  scopeSection: {
    heading: string
    intro: string
    columns: [string, string, string]
    games: Array<{
      name: string
      entry: string
      notes: string
    }>
    unsupportedLabel: string
    unsupportedValue: string
  }
  workflowSection: {
    heading: string
    intro: string
    steps: Array<{
      step: string
      title: string
      detail: string
      linkLabel: string
      path: string
    }>
  }
  boundariesSection: {
    heading: string
    intro: string
    items: Array<{
      label: string
      status: string
      detail: string
    }>
  }
  footer: {
    license: string
    links: Array<{ label: string; path: string }>
  }
}

export const MANIFEST_HOME_CONTENT: Record<HomeLocale, ManifestHomeContent> = {
  "zh-CN": {
    lang: "zh-CN",
    pageTitle: "ModSift 文档 — 创意工坊模组事实查验手册",
    pageDescription:
      "ModSift 文档：扫描本机已安装的 Steam 创意工坊模组，查看规则命中位置、程序集覆盖范围与 SHA-256 快照指纹。",
    alternateLocaleLabel: "English",
    alternateHref: "en-US/",
    navLinks: [
      { label: "产品概览", path: "product-overview/" },
      { label: "快速开始", path: "quick-start/first-scan/" },
      { label: "使用指南", path: "user-guide/understanding-scan-report/" },
      { label: "常见问题", path: "faq/" },
    ],
    heroTitle: "先查验事实，再启用创意工坊模组",
    heroLead:
      "ModSift 扫描你电脑上已通过 Steam 创意工坊安装的模组，生成包含规则命中坐标、程序集覆盖范围与 SHA-256 快照指纹的可核对报告，不给风险等级，也不替你下结论。",
    primaryCta: { label: "开始第一次扫描", path: "quick-start/first-scan/" },
    secondaryCta: { label: "阅读产品概览", path: "product-overview/" },
    specRows: [
      { term: "支持游戏", value: "逃离鸭科夫 · 深空当铺" },
      { term: "运行平台", value: "Windows x64 · Linux x64" },
      { term: "输出原则", value: "仅陈述事实，不作结论" },
    ],
    inspectorTitle: "扫描报告事实解剖台",
    inspectorSyntheticBadge: "示例数据 · 结构演示",
    inspectorColumns: ["规则 / 状态", "程序集与位置", "坐标与标记"],
    tabs: [
      {
        id: "matches",
        label: "规则命中",
        code: "MATCHES",
        summary: "每条命中只说明被分析代码引用了某条规则关注的 API，并给出精确位置。",
        rows: [
          {
            id: "match-1",
            code: "MS-NET-014",
            subject: "DuckovHud.dll · TelemetryHook.Send",
            detail: "IL_002A",
            statusKind: "match",
            statusLabel: "代码引用",
            traceExplanation:
              "MS-NET-014 命中只代表方法 TelemetryHook.Send 在 IL_002A 处调用了网络 API；正常联机或统计功能也会触发，请打开源码或对照模组用途自行判断。",
            guidePath: "user-guide/rule-hit-is-not-a-verdict/",
            guideLabel: "查看：规则命中不等于判决",
          },
          {
            id: "match-2",
            code: "MS-FS-003",
            subject: "StorehouseSync.dll · CacheWriter.Flush",
            detail: "IL_0048",
            statusKind: "match",
            statusLabel: "代码引用",
            traceExplanation:
              "给出所在程序集、方法与 IL 偏移，方便玩家或作者直接定位对应实现，而不是依赖模糊标签。",
            guidePath: "user-guide/understanding-scan-report/",
            guideLabel: "查看：理解扫描报告",
          },
          {
            id: "match-3",
            code: "MS-CAP-002",
            subject: "manifest.xml · <Capabilities>",
            detail: "元数据声明",
            statusKind: "match",
            statusLabel: "声明定位",
            traceExplanation:
              "声明性的规则命中给出清单元数据位置；深空当铺会同步比对对应能力是否已在清单中声明。",
            guidePath: "user-guide/scan-scope-and-coverage/",
            guideLabel: "查看：扫描范围和覆盖缺口",
          },
        ],
      },
      {
        id: "coverage",
        label: "覆盖范围",
        code: "COVERAGE",
        summary: "实线代表已纳入分析的程序集；虚线代表未覆盖缺口及具体原因。",
        rows: [
          {
            id: "cov-1",
            code: "ANALYZED",
            subject: "DuckovHud.dll（info.ini 指定入口）",
            detail: "已分析",
            statusKind: "analyzed",
            statusLabel: "实线已覆",
            traceExplanation:
              "该程序集已完成扫描，其中列出的规则命中完整有效；不存在覆盖缺口。",
            guidePath: "user-guide/scan-scope-and-coverage/",
            guideLabel: "查看：各游戏扫描范围",
          },
          {
            id: "cov-2",
            code: "GAP-01",
            subject: "NativeAudioBridge.dll",
            detail: "未覆盖的本机二进制文件",
            statusKind: "gap",
            statusLabel: "虚线缺口",
            traceExplanation:
              "当存在未覆盖的本机二进制或无法解析的引用时，报告会明确写出缺口原因，不会静默忽略。",
            guidePath: "user-guide/scan-scope-and-coverage/",
            guideLabel: "查看：覆盖缺口说明",
          },
          {
            id: "cov-3",
            code: "GAP-02",
            subject: "HelperModule.dll（清单声明）",
            detail: "缺少清单中列出的 DLL",
            statusKind: "gap",
            statusLabel: "虚线缺口",
            traceExplanation:
              "若可分析范围完全为空或校验失败，模组状态会标记为“需要处理”，而不是“无命中”。",
            guidePath: "faq/",
            guideLabel: "查看：为什么显示“需要处理”",
          },
        ],
      },
      {
        id: "fingerprint",
        label: "快照指纹",
        code: "SHA-256",
        summary: "通过文件 SHA-256 指纹将报告绑定到某一次具体的本地模组文件快照。",
        rows: [
          {
            id: "fp-1",
            code: "SNAPSHOT",
            subject: "被分析文件群组哈希校验",
            detail: "SHA-256 绑定",
            statusKind: "seal",
            statusLabel: "指纹锁定",
            traceExplanation:
              "报告只对记录该指纹的那一份本地文件生效；当创意工坊推送更新或本地文件变化时，旧报告会自动标记为“已过期”。",
            guidePath: "user-guide/when-to-rescan/",
            guideLabel: "查看：什么时候需要重新扫描",
          },
        ],
      },
    ],
    fingerprintToggle: {
      currentLabel: "当前快照（一致）",
      changedLabel: "模拟模组更新后",
      currentStatus: "有效报告 · 指纹匹配",
      changedStatus: "已过期 · 需重新扫描",
      currentHash: "e3b0c442 98fc1c14 9afbf4c8 996fb924 27ae41e4 649b934c a495991b 7852b855",
      changedHash: "7f83b165 7ff1fc53 b92dc181 48a1d65d fc2d4b1f a3d67728 4addd200 126d9069",
      currentTrace: "当前本地文件与报告快照 SHA-256 一致，可核对本份报告内容。",
      changedTrace: "文件指纹已变化，旧报告不再对应当前模组文件，界面将提示“已过期”并要求重扫。",
    },
    tracePrefix: "字段解读",
    scopeSection: {
      heading: "支持的游戏范围与程序集入口",
      intro: "ModSift v0.1 仅扫描下列两款游戏在本机已安装的 Steam 创意工坊模组，不夸大覆盖边界。",
      columns: ["支持游戏", "读取入口与扫描程序集", "附加事实说明"],
      games: [
        {
          name: "逃离鸭科夫（Escape from Duckov）",
          entry: "根目录 info.ini 中 name 对应的 <name>.dll",
          notes: "Windows x64 / Linux x64 已安装创意工坊模组",
        },
        {
          name: "深空当铺（Deep Space Storehouse）",
          entry: "manifest.xml 的 <Assemblies> 所列 DLL",
          notes: "同步读取 <Capabilities>，标明命中映射能力是否已声明",
        },
      ],
      unsupportedLabel: "明确不支持",
      unsupportedValue: "以撒的结合（Binding of Isaac）不在 ModSift v0.1 支持范围内。",
    },
    workflowSection: {
      heading: "从安装到看懂报告的三步路径",
      intro: "按照文档推荐顺序操作，先确认分析范围没有盲区，再阅读具体代码位置。",
      steps: [
        {
          step: "1",
          title: "准备与安装",
          detail: "确认对应游戏与模组已通过 Steam 创意工坊安装在本机，获取 ModSift 并启动。",
          linkLabel: "下载与安装",
          path: "quick-start/download-and-install/",
        },
        {
          step: "2",
          title: "执行首次扫描",
          detail: "选择《逃离鸭科夫》或《深空当铺》，选中已安装模组开始扫描，扫描期间可随时取消。",
          linkLabel: "第一次扫描",
          path: "quick-start/first-scan/",
        },
        {
          step: "3",
          title: "先看覆盖，再读命中",
          detail: "打开报告后先核对覆盖范围与缺口原因，再结合用途查看规则命中坐标与 SHA-256 指纹。",
          linkLabel: "扫描我的创意工坊模组",
          path: "user-guide/scan-workshop-mods/",
        },
      ],
    },
    boundariesSection: {
      heading: "尚待确认的产品说明范围",
      intro: "以下信息在 ModSift v0.1 最终确认前保持留白，文档不提前作未验证承诺：",
      items: [
        {
          label: "下载渠道",
          status: "待确定",
          detail: "Windows x64 与 Linux x64 安装包正式发布位置尚待确立。",
        },
        {
          label: "反馈入口",
          status: "待确定",
          detail: "统一问题反馈渠道确定前，请通过获取安装包的渠道提交问题。",
        },
        {
          label: "离线与隐私声明",
          status: "待验收",
          detail: "离线使用验收与数据出机核查尚在进行中，相关指南页暂不作绝对声明。",
        },
      ],
    },
    footer: {
      license: "ModSift Docs · MIT License · 仅陈述扫描事实，不作结论",
      links: [
        { label: "产品概览", path: "product-overview/" },
        { label: "FAQ", path: "faq/" },
        { label: "欢迎博客", path: "blog/2026-12-05-welcome/" },
        { label: "English", path: "en-US/" },
      ],
    },
  },
  "en-US": {
    lang: "en-US",
    pageTitle: "ModSift Docs — Factual Inspection Guide for Workshop Mods",
    pageDescription:
      "ModSift Docs: scan Steam Workshop mods installed on your computer and inspect rule matches, coverage gaps, and SHA-256 snapshot fingerprints.",
    alternateLocaleLabel: "简体中文",
    alternateHref: "",
    navLinks: [
      { label: "Overview", path: "en-US/product-overview/" },
      { label: "Quick Start", path: "en-US/quick-start/first-scan/" },
      { label: "User Guide", path: "en-US/user-guide/understanding-scan-report/" },
      { label: "FAQ", path: "en-US/faq/" },
    ],
    heroTitle: "Inspect Workshop mods before you enable them",
    heroLead:
      "ModSift scans installed Steam Workshop mods and outputs a verifiable report—rule matches, assembly coverage, and SHA-256 fingerprints—stating facts only, never verdicts.",
    primaryCta: { label: "Run Your First Scan", path: "en-US/quick-start/first-scan/" },
    secondaryCta: { label: "Read Product Overview", path: "en-US/product-overview/" },
    specRows: [
      { term: "Games", value: "Escape from Duckov · Deep Space Storehouse" },
      { term: "Platforms", value: "Windows x64 · Linux x64" },
      { term: "Report Policy", value: "Facts only, no verdicts" },
    ],
    inspectorTitle: "Sample Scan Report Inspector",
    inspectorSyntheticBadge: "Illustrative data · Structure preview",
    inspectorColumns: ["Code / State", "Assembly & Target", "Offset & Tag"],
    tabs: [
      {
        id: "matches",
        label: "Rule Matches",
        code: "MATCHES",
        summary: "A rule match shows only that analyzed code references a watched API, with its exact location.",
        rows: [
          {
            id: "match-1",
            code: "MS-NET-014",
            subject: "DuckovHud.dll · TelemetryHook.Send",
            detail: "IL_002A",
            statusKind: "match",
            statusLabel: "API Ref",
            traceExplanation:
              "MS-NET-014 reports that TelemetryHook.Send references a networking API at IL_002A. Normal mods also use these APIs—check the method and context yourself.",
            guidePath: "en-US/user-guide/rule-hit-is-not-a-verdict/",
            guideLabel: "Read: A rule match is not a verdict",
          },
          {
            id: "match-2",
            code: "MS-FS-003",
            subject: "StorehouseSync.dll · CacheWriter.Flush",
            detail: "IL_0048",
            statusKind: "match",
            statusLabel: "API Ref",
            traceExplanation:
              "Gives the assembly, method, and IL offset so players or authors can inspect the exact call site rather than guessing from a label.",
            guidePath: "en-US/user-guide/understanding-scan-report/",
            guideLabel: "Read: Understanding a scan report",
          },
          {
            id: "match-3",
            code: "MS-CAP-002",
            subject: "manifest.xml · <Capabilities>",
            detail: "Metadata",
            statusKind: "match",
            statusLabel: "Declared",
            traceExplanation:
              "Declaration-only matches cite the metadata location. For Deep Space Storehouse, mapped hits also note whether the capability is declared.",
            guidePath: "en-US/user-guide/scan-scope-and-coverage/",
            guideLabel: "Read: Scan scope and coverage",
          },
        ],
      },
      {
        id: "coverage",
        label: "Coverage",
        code: "COVERAGE",
        summary: "Solid rows indicate analyzed assemblies; dashed rows mark coverage gaps with explicit reasons.",
        rows: [
          {
            id: "cov-1",
            code: "ANALYZED",
            subject: "DuckovHud.dll (from info.ini)",
            detail: "Analyzed",
            statusKind: "analyzed",
            statusLabel: "Covered",
            traceExplanation:
              "This assembly was analyzed completely; rule matches inside it are valid and complete for the built-in ruleset.",
            guidePath: "en-US/user-guide/scan-scope-and-coverage/",
            guideLabel: "Read: Game scan scope",
          },
          {
            id: "cov-2",
            code: "GAP-01",
            subject: "NativeAudioBridge.dll",
            detail: "Uncovered native binary",
            statusKind: "gap",
            statusLabel: "Gap",
            traceExplanation:
              "Uncovered native binaries or unresolvable references are recorded explicitly as gaps rather than silently skipped.",
            guidePath: "en-US/user-guide/scan-scope-and-coverage/",
            guideLabel: "Read: Coverage gaps",
          },
          {
            id: "cov-3",
            code: "GAP-02",
            subject: "HelperModule.dll (manifest entry)",
            detail: "Missing manifest DLL",
            statusKind: "gap",
            statusLabel: "Gap",
            traceExplanation:
              "When the analyzed scope is empty or validation fails, the mod displays as needing attention rather than showing zero matches.",
            guidePath: "en-US/faq/",
            guideLabel: "Read: FAQ on status labels",
          },
        ],
      },
      {
        id: "fingerprint",
        label: "Snapshot Seal",
        code: "SHA-256",
        summary: "Binds the report to the exact SHA-256 fingerprint of the analyzed files on disk.",
        rows: [
          {
            id: "fp-1",
            code: "SNAPSHOT",
            subject: "Analyzed file set digest",
            detail: "SHA-256 bound",
            statusKind: "seal",
            statusLabel: "Sealed",
            traceExplanation:
              "A report only describes the files matching this hash. When Workshop files update, the previous report becomes stale and prompts a rescan.",
            guidePath: "en-US/user-guide/when-to-rescan/",
            guideLabel: "Read: When to rescan",
          },
        ],
      },
    ],
    fingerprintToggle: {
      currentLabel: "Current snapshot (Match)",
      changedLabel: "Simulate mod file change",
      currentStatus: "Valid report · Hash matches",
      changedStatus: "Stale report · Rescan needed",
      currentHash: "e3b0c442 98fc1c14 9afbf4c8 996fb924 27ae41e4 649b934c a495991b 7852b855",
      changedHash: "7f83b165 7ff1fc53 b92dc181 48a1d65d fc2d4b1f a3d67728 4addd200 126d9069",
      currentTrace: "Local files match the snapshot SHA-256 recorded in this report.",
      changedTrace: "File digest changed. The previous report no longer matches on-disk files and is marked stale.",
    },
    tracePrefix: "Field note",
    scopeSection: {
      heading: "Supported Games and Assembly Entry Points",
      intro: "ModSift v0.1 scans installed Steam Workshop mods only for the two games listed below.",
      columns: ["Supported Game", "Entry Point & Assemblies", "Additional Scope Fact"],
      games: [
        {
          name: "Escape from Duckov",
          entry: "Root <name>.dll matching name in info.ini",
          notes: "Installed Steam Workshop mods on Windows x64 / Linux x64",
        },
        {
          name: "Deep Space Storehouse",
          entry: "DLLs listed in <Assemblies> inside manifest.xml",
          notes: "Reads <Capabilities> to show whether mapped hits are declared",
        },
      ],
      unsupportedLabel: "Not supported",
      unsupportedValue: "Binding of Isaac is not supported in ModSift v0.1.",
    },
    workflowSection: {
      heading: "Three Steps from Install to Reading a Report",
      intro: "Follow the recommended reading order: verify coverage first, then inspect code coordinates.",
      steps: [
        {
          step: "1",
          title: "Download and install",
          detail: "Ensure the game and Workshop mod are already installed on your machine, then launch ModSift.",
          linkLabel: "Download and install",
          path: "en-US/quick-start/download-and-install/",
        },
        {
          step: "2",
          title: "Run your first scan",
          detail: "Choose Escape from Duckov or Deep Space Storehouse, pick an installed mod, and scan (cancellable anytime).",
          linkLabel: "Your first scan",
          path: "en-US/quick-start/first-scan/",
        },
        {
          step: "3",
          title: "Read coverage before matches",
          detail: "Check which assemblies were analyzed and any gap reasons before interpreting rule matches and SHA-256 digests.",
          linkLabel: "Scan Workshop mods",
          path: "en-US/user-guide/scan-workshop-mods/",
        },
      ],
    },
    boundariesSection: {
      heading: "Pending Scope & Unconfirmed Claims",
      intro: "The items below remain intentionally open until verified against the ModSift v0.1 release:",
      items: [
        {
          label: "Download location",
          status: "Pending",
          detail: "Official Windows x64 and Linux x64 installer locations depend on the finalized release channel.",
        },
        {
          label: "Feedback channel",
          status: "Pending",
          detail: "Until a dedicated channel is finalized, use the same channel where you obtained the package.",
        },
        {
          label: "Offline & privacy claims",
          status: "Pending check",
          detail: "Offline acceptance and zero-egress verification are still open; those guide pages make no unverified claims.",
        },
      ],
    },
    footer: {
      license: "ModSift Docs · MIT License · Facts only, no verdicts",
      links: [
        { label: "Product Overview", path: "en-US/product-overview/" },
        { label: "FAQ", path: "en-US/faq/" },
        { label: "Welcome Post", path: "blog/2026-12-05-welcome/" },
        { label: "简体中文", path: "" },
      ],
    },
  },
}
