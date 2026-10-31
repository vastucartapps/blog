import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"

/**
 * Headings have to step down one level at a time.
 *
 * An article is a document, and its headings are its table of contents. A reader using a screen reader moves
 * through a page by them, and a jump from a section heading straight to a fourth-level one tells them they
 * have missed something that was never there. Search engines read the same structure to work out what a page
 * is about.
 *
 * The blog's articles are built from components, so the order is decided here rather than in any one article:
 * a card dropped into the body of a post inherits whatever depth the component chose. The two promo cards
 * were using the fourth level inside second-level sections, which is the skip this prevents coming back.
 */

const COMPONENTS = join(process.cwd(), "components")

function tsxFiles(dir: string): string[] {
  const out: string[] = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) out.push(...tsxFiles(full))
    else if (entry.endsWith(".tsx")) out.push(full)
  }
  return out
}

const files = tsxFiles(COMPONENTS)

test("there are components to check, so this cannot pass by finding nothing", () => {
  assert.ok(files.length > 10, `expected the blog's components, found ${files.length}`)
})

test("nothing dropped into the body of an article heads itself below the third level", () => {
  // Anything inside a post sits under an h2 section at best, so h3 is the deepest level
  // that can follow without skipping one. h4 and below are what produced the skips.
  const offenders = files
    .filter((f) => join(f).includes(join("components", "post")))
    .filter((f) => /<h[456][\s>]/.test(readFileSync(f, "utf8")))
    .map((f) => f.replace(COMPONENTS, "components"))
  assert.deepEqual(offenders, [], `these head themselves too deep for an article body:\n  ${offenders.join("\n  ")}`)
})
