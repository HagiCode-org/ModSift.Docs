import path from "node:path"
import { fileURLToPath } from "node:url"
import { scanWording } from "./residue-patterns.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const violations = scanWording(root)
if (violations.length > 0) {
  for (const v of violations) console.error(`${v.file}:${v.line} ${v.word}`)
  console.error(`Wording check failed: ${violations.length} violation(s).`)
  process.exit(1)
}
console.log("Wording check passed: conclusion and scope wording appear only on their allowed pages.")
