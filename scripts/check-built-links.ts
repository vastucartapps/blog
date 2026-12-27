#!/usr/bin/env tsx
// ─────────────────────────────────────────────────────────────────
// check-built-links.ts — fails when the built site links to an
// internal address that has no page or no file.
//
// Reads the finished `next build` output, so it sees every link a
// visitor or a search engine sees, whichever component wrote it:
// links, pictures, share pictures, structured data, feeds, sitemaps.
//
// Usage:
//   npm run build && npx tsx scripts/check-built-links.ts
//   npx tsx scripts/check-built-links.ts --json out.json   # full list
// ─────────────────────────────────────────────────────────────────

import fs from "node:fs";
import path from "node:path";
import { extractInternalPaths, type FoundLink } from "../lib/built-links";

const ROOT = process.cwd();
const BUILD = path.join(ROOT, ".next");
const APP = path.join(BUILD, "server", "app");
const PUBLIC = path.join(ROOT, "public");

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

if (!fs.existsSync(path.join(BUILD, "prerender-manifest.json"))) {
  fail("No finished build in .next. Run `npm run build` first.");
}

const readJson = (file: string) =>
  JSON.parse(fs.readFileSync(path.join(BUILD, file), "utf8"));

// Every address the build answers: prerendered pages plus the routes
// without a parameter that are rendered on request (such as /search).
const answered = new Set<string>(Object.keys(readJson("prerender-manifest.json").routes));
for (const route of Object.values(readJson("app-path-routes-manifest.json")) as string[]) {
  if (!route.includes("[")) answered.add(route);
}
answered.delete("/_not-found");
answered.delete("/_global-error");

function exists(address: string): boolean {
  if (answered.has(address)) return true;
  const file = path.join(PUBLIC, address);
  if (file.startsWith(PUBLIC + path.sep) && fs.existsSync(file) && fs.statSync(file).isFile()) {
    return true;
  }
  return address.startsWith("/_next/static/")
    && fs.existsSync(path.join(BUILD, address.replace("/_next/", "")));
}

function* files(dir: string): Generator<string> {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!entry.name.endsWith(".segments")) yield* files(full);
    } else if (/\.(html|body)$/.test(entry.name) && !/\.(png|ico)\.body$/.test(entry.name)) {
      yield full;
    }
  }
}

const dead = new Map<string, { kinds: Set<FoundLink["kind"]>; pages: Set<string> }>();
let pages = 0;
let links = 0;
for (const file of files(APP)) {
  pages++;
  const page = "/" + path.relative(APP, file).replace(/\.(html|body)$/, "").replace(/^index$/, "");
  for (const { address, kind } of extractInternalPaths(fs.readFileSync(file, "utf8"))) {
    links++;
    if (exists(address)) continue;
    const row = dead.get(address) ?? { kinds: new Set(), pages: new Set() };
    row.kinds.add(kind);
    row.pages.add(page);
    dead.set(address, row);
  }
}

const rows = [...dead].map(([address, r]) => ({
  address,
  kinds: [...r.kinds],
  pages: [...r.pages],
})).sort((a, b) => b.pages.length - a.pages.length || a.address.localeCompare(b.address));

const jsonAt = process.argv.indexOf("--json");
if (jsonAt > 0) fs.writeFileSync(process.argv[jsonAt + 1], JSON.stringify(rows, null, 2));

if (pages < 50 || links < 1000) {
  fail(`Only ${pages} pages and ${links} links read, so this check proves nothing. Is the build complete?`);
}
if (rows.length > 0) {
  const affected = new Set(rows.flatMap((r) => r.pages));
  console.error(`${rows.length} linked addresses have no page or file, on ${affected.size} pages:`);
  for (const r of rows.slice(0, 40)) {
    console.error(`  ${r.address}  [${r.kinds.join(", ")}]  ${r.pages.length} pages, e.g. ${r.pages[0]}`);
  }
  if (rows.length > 40) console.error(`  ... and ${rows.length - 40} more`);
  process.exit(1);
}
console.log(`Every internal link has a page: ${links} links on ${pages} pages and feeds checked.`);
