import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { ANALYTICS_PATTERNS, RESIDUE_PATTERNS, scanBuiltDirectory, scanHardcodedHosts, scanResidue } from "../scripts/residue-patterns.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

test("the repository tree has no product residue and no hard-coded host", () => {
  assert.deepEqual(scanResidue(root), [])
  assert.deepEqual(scanHardcodedHosts(root), [])
})

test("a probe string added to a file is detected, and exempt files are ignored", () => {
  const probe = "Super" + "Ducky docs"
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "modsift-residue-"))
  try {
    fs.writeFileSync(path.join(tmp, "page.mdx"), `intro ${probe}\n`, "utf8")
    fs.writeFileSync(path.join(tmp, "AGENTS.md"), `replication source ${probe}\n`, "utf8")
    const hits = scanResidue(tmp, ["page.mdx", "AGENTS.md"])
    assert.deepEqual(hits, [{ file: "page.mdx", line: 1, pattern: "previous product name" }])
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true })
  }
})

test("a hard-coded host outside site.config.mjs is detected", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "modsift-host-"))
  try {
    fs.mkdirSync(path.join(tmp, "src"))
    const host = "https" + "://example.org" // built at runtime so this test file names no host
    fs.writeFileSync(path.join(tmp, "src", "page.ts"), `const url = "${host}/x"\n`, "utf8")
    fs.writeFileSync(path.join(tmp, "site.config.mjs"), `export const SITE_URL = "${host}"\n`, "utf8")
    const hits = scanHardcodedHosts(tmp, ["src/page.ts", "site.config.mjs"])
    assert.deepEqual(hits, [{ file: "src/page.ts", line: 1, pattern: "hard-coded host" }])
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true })
  }
})

test("the release mirror is the one repository of the parent brand a file may name", () => {
  const org = "Hagi" + "Code-org"
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "modsift-mirror-"))
  try {
    fs.writeFileSync(path.join(tmp, "page.mdx"), `mirror ${org}/ModSift.Release/releases\nother ${org}/ModSift\nother ${org}/ModSift.Docs\n`, "utf8")
    const lines = [...new Set(scanResidue(tmp, ["page.mdx"]).map((hit) => hit.line))]
    assert.deepEqual(lines, [2, 3])
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true })
  }
})

test("every residue rule has a name", () => {
  for (const pattern of RESIDUE_PATTERNS) assert.ok(pattern.name.length > 0)
})

test("the shared HagiLight shell is not read by the built residue check, the authored page is", () => {
  const brand = "Hagi" + "Code"
  const shell = `<header class="header">${brand}</header>`
  const footer = `<div class="hagilight-brand-host"><p>${brand} and its sister products</p></div>`
  const page = (body) => `<html><body>${shell}<main><div class="content">${body}</div>${footer}</main></body></html>`
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "modsift-shell-"))
  try {
    fs.mkdirSync(path.join(tmp, "_astro"))
    fs.writeFileSync(path.join(tmp, "clean.html"), page("<p>ModSift scans mods.</p>"), "utf8")
    fs.writeFileSync(path.join(tmp, "leak.html"), page(`<p>${brand} wrote this</p>`), "utf8")
    fs.writeFileSync(path.join(tmp, "_astro", "shared.js"), `const name = "${brand}"\n`, "utf8")
    const hits = scanBuiltDirectory(tmp, RESIDUE_PATTERNS, { stripShell: true })
    assert.deepEqual(hits.map((hit) => [hit.file, hit.pattern]), [["leak.html", "former brand name"]])
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true })
  }
})

test("analytics: a measurement ID is caught in any file, a library marker only in page HTML", () => {
  const loader = "https" + "://www.googletagmanager.com/gtag/js" // built at runtime so this test file names no host
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "modsift-analytics-"))
  try {
    fs.mkdirSync(path.join(tmp, "_astro"))
    // Inert shared bundle: library markers only, no ID.
    fs.writeFileSync(path.join(tmp, "_astro", "consent-gate.js"), `const src = '${loader}'; gtag('js', new Date())\n`, "utf8")
    fs.writeFileSync(path.join(tmp, "ok.html"), "<html><body>no analytics</body></html>", "utf8")
    assert.deepEqual(scanBuiltDirectory(tmp, ANALYTICS_PATTERNS), [])
    fs.writeFileSync(path.join(tmp, "_astro", "config.js"), "const id = 'G-ABCDEFGH12'\n", "utf8")
    fs.writeFileSync(path.join(tmp, "tag.html"), `<script src="${loader}"></script>`, "utf8")
    const found = scanBuiltDirectory(tmp, ANALYTICS_PATTERNS).map((hit) => [hit.file, hit.pattern]).sort()
    assert.deepEqual(found, [["_astro/config.js", "Google Analytics measurement ID"], ["tag.html", "Google tag manager script"]])
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true })
  }
})
