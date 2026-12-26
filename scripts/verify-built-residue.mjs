import path from "node:path"
import fs from "node:fs"
import { fileURLToPath } from "node:url"
import { RESIDUE_PATTERNS, scanBuiltDirectory } from "./residue-patterns.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
// VERIFY_DIST_DIR points the check at a build written outside the repository (for example `astro build --outDir`); default is dist/.
const dist = process.env.VERIFY_DIST_DIR ? path.resolve(process.env.VERIFY_DIST_DIR) : path.join(root, "dist")
if (!fs.existsSync(dist)) {
  console.error("dist/ is missing: run the build first.")
  process.exit(1)
}
const hits = scanBuiltDirectory(dist, RESIDUE_PATTERNS, { stripShell: true })
if (hits.length > 0) {
  for (const hit of hits) console.error(`${hit.file} ${hit.pattern}: ${hit.sample}`)
  console.error(`Built residue check failed: ${hits.length} hit(s).`)
  process.exit(1)
}
console.log("Built residue check passed: dist/ contains no product residue outside the shared HagiLight shell.")
