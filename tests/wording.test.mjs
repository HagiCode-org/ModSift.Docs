import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { scanWording } from "../scripts/residue-patterns.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

function fixtureWithPages(pages) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "modsift-wording-"))
  const contentDir = path.join(tmp, "docs")
  for (const [relative, body] of Object.entries(pages)) {
    const full = path.join(contentDir, relative)
    fs.mkdirSync(path.dirname(full), { recursive: true })
    fs.writeFileSync(full, body, "utf8")
  }
  return { tmp, contentDir }
}

test("the authored content passes the wording rules", () => {
  assert.deepEqual(scanWording(root), [])
})

test("conclusion wording fails on an ordinary page and passes on the verdict page", () => {
  const conclusion = "This mod is " + "malicious" + ".\n"
  const { tmp, contentDir } = fixtureWithPages({
    "user-guide/ordinary.mdx": conclusion,
    "user-guide/rule-hit-is-not-a-verdict.mdx": conclusion,
  })
  try {
    const violations = scanWording(tmp, contentDir)
    assert.equal(violations.length, 1)
    assert.match(violations[0].file, /ordinary\.mdx$/)
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true })
  }
})

test("scope wording fails on an ordinary page and passes on the scope page", () => {
  const scope = "Configuration " + "profiles" + " are not covered.\n"
  const { tmp, contentDir } = fixtureWithPages({
    "faq/index.mdx": scope,
    "user-guide/scan-scope-and-coverage.mdx": scope,
  })
  try {
    const violations = scanWording(tmp, contentDir)
    assert.equal(violations.length, 1)
    assert.match(violations[0].file, /faq/)
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true })
  }
})
