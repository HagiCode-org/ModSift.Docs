// Shared residue and wording rules for the ModSift docs (D8).
// Brand strings are split in the source so that these rules do not match themselves.
import fs from "node:fs"
import path from "node:path"
import { execFileSync } from "node:child_process"

export const RESIDUE_PATTERNS = [
  { name: "previous product name", regex: new RegExp("Super" + "Ducky", "i") },
  { name: "previous product name (zh)", regex: new RegExp("超级" + "丫丫") },
  { name: "former brand name", regex: new RegExp("Hagi" + "Code(?!-org/ModSift\\.Release\\b)") },
  // The site's own domain is a subdomain of the parent brand domain, so that one host is allowed.
  // Two hosts of the parent brand are allowed: the site's own subdomain, and the public release mirror of this product
  // (`<org>/ModSift.Release`, the one place the installers and the issue tracker live; named only in site.config.mjs).
  { name: "former site or repository", regex: new RegExp("(?<!modsift\\.)hagi" + "code\\.com|hagi" + "code-org(?!/ModSift\\.Release\\b)|sd\\." + "hagi" + "code", "i") },
  { name: "Steam store product link", regex: /store\.steampowered\.com\/app\// },
]

// Analytics markers that must be absent from the built site (D5). HagiLight ships its analytics scripts as inert shared
// bundles under _astro/ even when every provider is off, so the library markers (the Google tag loader, `gtag(`, a PostHog
// mention) are checked in page HTML only, where a provider that is switched on would write its loader. The measurement ID and
// the PostHog project key are checked everywhere: they exist only when a provider is configured.
export const ANALYTICS_PATTERNS = [
  { name: "Google tag manager script", regex: /googletagmanager\.com/i, htmlOnly: true },
  { name: "gtag call", regex: /\bgtag\s*\(/, htmlOnly: true },
  { name: "PostHog loader", regex: /posthog/i, htmlOnly: true },
  { name: "Google Analytics measurement ID", regex: /\bG-[A-Z0-9]{8,12}\b/ },
  { name: "PostHog project key", regex: /\bphc_[A-Za-z0-9]{20,}/ },
]

// Files that may carry the residue words legitimately (replication source and attribution).
export const RESIDUE_EXEMPT_FILES = new Set(["AGENTS.md", "LICENSE", "NOTICE"])

// The only file that may hard-code a host (D4).
export const SITE_CONFIG_FILE = "site.config.mjs"
// Registry-neutrality tooling and its tests name registry hosts on purpose; XML namespaces and the Astro docs link are not hosts.
export const HOST_EXEMPT_FILES = /^scripts\/check-registry-neutrality/

// Conclusion wording: allowed only on the page that denies a verdict.
export const CONCLUSION_WORDS = [/恶意/, /不安全/, /\bmalicious\b/i, /\bunsafe\b/i]
// Scope wording: allowed only on the page that lists what is not covered.
export const SCOPE_WORDS = [/本地模组/, /模组市场/, /配置方案/, /存档/, /\blocal mods?\b/i, /\bmod marketplace\b/i, /\bconfiguration profiles?\b/i, /\bsave files?\b/i]

export const VERDICT_PAGES = new Set(["user-guide/rule-hit-is-not-a-verdict", "en-US/user-guide/rule-hit-is-not-a-verdict"])
export const SCOPE_PAGES = new Set(["user-guide/scan-scope-and-coverage", "en-US/user-guide/scan-scope-and-coverage"])

const TEXT_EXTENSIONS = new Set([".md", ".mdx", ".mjs", ".js", ".cjs", ".ts", ".tsx", ".astro", ".css", ".json", ".jsonc", ".yml", ".yaml", ".svg", ".txt", ".xml", ".html", ".ico"])

export function listTrackedFiles(root) {
  try {
    const out = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "-z"], { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 })
    return out.split("\0").filter(Boolean)
  } catch {
    return walk(root, root)
  }
}

function walk(root, dir) {
  const files = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", "dist", ".git", ".astro"].includes(entry.name)) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...walk(root, full))
    else files.push(path.relative(root, full))
  }
  return files
}

export function isTextFile(relativePath) {
  return TEXT_EXTENSIONS.has(path.extname(relativePath).toLowerCase()) || path.basename(relativePath) === "CNAME"
}

// Scans text files under the given root and returns [{file, line, pattern}] for each residue hit.
export function scanResidue(root, files = listTrackedFiles(root), patterns = RESIDUE_PATTERNS) {
  const hits = []
  for (const file of files) {
    if (RESIDUE_EXEMPT_FILES.has(path.basename(file)) || !isTextFile(file)) continue
    const full = path.join(root, file)
    if (!fs.existsSync(full)) continue
    const lines = fs.readFileSync(full, "utf8").split("\n")
    lines.forEach((line, index) => {
      for (const pattern of patterns) {
        if (pattern.regex.test(line)) hits.push({ file, line: index + 1, pattern: pattern.name })
      }
    })
  }
  return hits
}

// Hard-coded host check (D4): only site.config.mjs may name a host in source files.
export function scanHardcodedHosts(root, files = listTrackedFiles(root)) {
  const hostRegex = /https?:\/\/(?!www\.w3\.org\/|astro\.build\/)[a-z0-9-]+(\.[a-z0-9-]+)+/i
  const hits = []
  for (const file of files) {
    if (file === SITE_CONFIG_FILE || HOST_EXEMPT_FILES.test(file)) continue
    if (!/^(src|scripts|tests|public)\//.test(file) && file !== "astro.config.mjs") continue
    if (!isTextFile(file)) continue
    const full = path.join(root, file)
    if (!fs.existsSync(full)) continue
    fs.readFileSync(full, "utf8").split("\n").forEach((line, index) => {
      if (hostRegex.test(line)) hits.push({ file, line: index + 1, pattern: "hard-coded host" })
    })
  }
  return hits
}

// Wording check on authored content (D8).
export function scanWording(root, contentDir = path.join(root, "src/content/docs")) {
  const violations = []
  const walkContent = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) walkContent(full)
      else if (/\.(md|mdx)$/.test(entry.name)) checkFile(full)
    }
  }
  const checkFile = (full) => {
    const relative = path.relative(contentDir, full).replace(/\\/g, "/").replace(/\.(md|mdx)$/, "").replace(/\/index$/, "")
    const isVerdictPage = VERDICT_PAGES.has(relative)
    const isScopePage = SCOPE_PAGES.has(relative)
    const lines = fs.readFileSync(full, "utf8").split("\n")
    lines.forEach((line, index) => {
      if (!isVerdictPage) {
        for (const word of CONCLUSION_WORDS) if (word.test(line)) violations.push({ file: path.relative(root, full), line: index + 1, word: word.source })
      }
      if (!isScopePage) {
        for (const word of SCOPE_WORDS) if (word.test(line)) violations.push({ file: path.relative(root, full), line: index + 1, word: word.source })
      }
    })
  }
  walkContent(contentDir)
  return violations
}

// The shared HagiLight shell (D8): the header, and the footer block (brand statement, family links, copyright) that the plugin
// appends to every page up to the end of <main>, name the parent brand and its sister products by design. The built residue
// check does not read them; it reads the authored page around them.
export function stripSharedShell(html) {
  let text = html.replace(/<header\b[\s\S]*?<\/header>/g, "")
  const marker = text.indexOf("hagilight-brand-host")
  if (marker !== -1) {
    const start = text.lastIndexOf("<div", marker)
    const end = text.indexOf("</main>", marker)
    if (start !== -1 && end !== -1) text = text.slice(0, start) + text.slice(end)
  }
  return text
}

// Shared bundles and generator files that belong to HagiLight, not to this site's content.
const SHARED_BUILT_PATHS = [/^_astro\//, /^\.well-known\//]

// Scans the built site. `options.stripShell` removes the shared HagiLight shell and skips the shared bundles first (residue
// check); without it every file is read (analytics check). A pattern with `htmlOnly` is matched in .html files only.
export function scanBuiltDirectory(distDir, patterns, options = {}) {
  const hits = []
  const walkDist = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      const relative = path.relative(distDir, full).replace(/\\/g, "/")
      if (entry.isDirectory()) walkDist(full)
      else if (/\.(html|js|mjs|css|json|xml|txt|svg)$/.test(entry.name)) {
        if (options.stripShell && SHARED_BUILT_PATHS.some((shared) => shared.test(relative))) continue
        const isHtml = entry.name.endsWith(".html")
        let text = fs.readFileSync(full, "utf8")
        if (options.stripShell && isHtml) text = stripSharedShell(text)
        for (const pattern of patterns) {
          if (pattern.htmlOnly && !isHtml) continue
          const match = pattern.regex.exec(text)
          if (match) hits.push({ file: relative, pattern: pattern.name, sample: match[0] })
        }
      }
    }
  }
  walkDist(distDir)
  return hits
}
