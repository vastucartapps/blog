import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { getPublishedPosts } from "@/lib/content";
import { wideCardSvg } from "@/lib/svg/wide-card";

const ROOT = process.cwd();

function files(dir: string, ext: RegExp): string[] {
  return fs
    .readdirSync(path.join(ROOT, dir), { recursive: true, encoding: "utf8" })
    .filter((f) => ext.test(f) && !f.includes("__tests__"))
    .map((f) => path.join(dir, f));
}
const read = (f: string) => fs.readFileSync(path.join(ROOT, f), "utf8");
const screens = [...files("app", /\.tsx$/), ...files("components", /\.tsx$/)];

test("article HTML is never put inside a paragraph, it has paragraphs of its own", () => {
  const bad = screens.filter((f) => /<p\b(?:[^>]|=>)*?dangerouslySetInnerHTML/.test(read(f)));
  assert.deepEqual(bad, [], "the browser moves the inner paragraph out and React reports an error");
});

test("the number of articles is counted, not typed", () => {
  const typed = screens.filter((f) => /\b\d{3} (?:long-form )?articles\b/i.test(read(f).replace(/\/\*[\s\S]*?\*\//g, "")));
  assert.deepEqual(typed, []);
});

test("every component is used by a page", () => {
  const all = [...screens, ...files("lib", /\.ts$/)].map(read).join("\n");
  const unused = files("components", /\.tsx$/).filter(
    (f) => !new RegExp(`/${path.basename(f, ".tsx")}["']`).test(all),
  );
  assert.deepEqual(unused, [], "left over from an earlier design");
});

test("no blue in the styles", () => {
  const blue: string[] = [];
  for (const f of files("styles", /\.css$/)) {
    for (const [, hex] of read(f).matchAll(/#([0-9a-f]{6})\b/gi)) {
      const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
      if (b > r && b > g && b - Math.min(r, g) > 12) blue.push(`${f} #${hex}`);
    }
  }
  assert.deepEqual(blue, []);
});

test("every list picture has the shape of its frame", async () => {
  const wrong: string[] = [];
  for (const post of getPublishedPosts()) {
    const src = post.meta.og_image;
    if (!src?.startsWith("/")) continue;
    const { width, height } = await sharp(path.join(ROOT, "public", src)).metadata();
    if (width !== 1200 || height !== 630) wrong.push(src);
  }
  assert.deepEqual(wrong, []);
});

test("the wide card keeps the name at the top of the square card", () => {
  const dir = path.join("public", "posts", "guru-6th-house-pisces-lagna");
  const wide = wideCardSvg(read(path.join(dir, "guru-6th-house-pisces-lagna-hero-v3.svg")), "chart");
  const top = Number(wide.match(/viewBox="0 (\d+) 524/)?.[1]);
  const title = Number(wide.match(/y="(\d+)"[^>]*font-size="92"/)?.[1]);
  assert.ok(title - 92 >= top, `name starts at ${title - 92}, picture starts at ${top}`);
});

test("article headings keep their full wording", () => {
  const page = read("app/(blog)/[category]/[subcategory]/[slug]/page.tsx");
  assert.match(page, /<h1[^>]*title_html/, "the heading must come from title_html, which names the ascendant");
});

test("the complete guide links to every article, also those behind Show more", () => {
  const guide = read("components/hub/CompleteGuideClient.tsx");
  assert.match(guide, /filtered\.map\(\(p, i\)/);
  assert.match(guide, /hidden=\{i >= limit\}/);
});

test("the header and footer carry their own styles to every page", () => {
  assert.match(read("styles/vc-header.css"), /\.vc-home-tile/);
  assert.match(read("styles/vc-footer.css"), /\.vc-ftr-cols \{ grid-template-columns: 1fr/);
  assert.match(read("components/layout/HeaderClient.tsx"), /styles\/vc-header\.css/);
  assert.match(read("components/layout/FooterClient.tsx"), /styles\/vc-footer\.css/);
});

test("no card has a flat white or nearly white background", () => {
  const white: string[] = [];
  const nearWhite = (hex: string) => {
    const full = hex.length === 3 ? hex.replace(/./g, "$&$&") : hex;
    return [0, 2, 4].every((i) => parseInt(full.slice(i, i + 2), 16) >= 243);
  };
  const flat = /background(?:-color|Color)?["']?\s*:\s*["'`]?\s*(?:#([0-9a-f]{6}|[0-9a-f]{3})\b|(white)\b|rgba?\(\s*255\s*,\s*255\s*,\s*255\s*(?:,\s*(?:1|0?\.[3-9]\d*)\s*)?\))/gi;
  for (const f of [...files("styles", /\.css$/), ...screens]) {
    for (const m of read(f).matchAll(flat)) {
      if (!m[1] || nearWhite(m[1])) white.push(`${f} ${m[0]}`);
    }
    for (const m of read(f).matchAll(/background[^;\n]*gradient\([^;\n]*(?:#fff\b|#ffffff\b)/gi)) white.push(`${f} ${m[0]}`);
  }
  for (const f of files("styles", /\.css$/)) {
    if (/background[^;]*vc-pure-cream/.test(read(f))) white.push(`${f} --vc-pure-cream`);
  }
  assert.deepEqual(white, [], "use var(--card-cream) and var(--card-parchment)");
});
