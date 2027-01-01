import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { autoLinkProseHtml } from "../auto-prose-linker";
import { extractInternalPaths, ownPath } from "../built-links";
import { getPublishedPosts } from "../content";
import {
  LAGNA_LABELS,
  LAGNA_SLUGS,
  ORDINAL,
  PLANET_LABELS,
  planetInHouseUrl,
  tagUrl,
  type LagnaSlug,
  type PlanetSlug,
} from "../internal-links";
import { buildPostSchema } from "../schema/post";
import {
  STANDALONE_PAGES,
  fileExists,
  labelHref,
  pageExists,
  tagIndex,
  withPage,
} from "../site-pages";

// December 2026: 394 addresses the blog linked to had no page. Header labels
// linked to tag pages nobody built, names linked to guides nobody had written.
// The finished build is checked by scripts/check-built-links.ts; these tests
// pin the rule itself and fail without needing a build.

const posts = getPublishedPosts();
const read = (text: string, kind?: string) =>
  extractInternalPaths(text).filter((l) => !kind || l.kind === kind).map((l) => l.address);

test("the published articles were found", () => {
  assert.ok(posts.length > 100, `found ${posts.length}`);
});

test("a header label links only to a page that exists, else it is plain text", () => {
  const plain = posts.flatMap((p) => p.hero.tags).filter((t) => {
    const href = labelHref(t.label);
    if (href) assert.ok(pageExists(href), `${t.label} -> ${href}`);
    return href === null;
  });
  // The two label lists differ, so some labels must come out as plain text.
  assert.ok(plain.length > 0, "every label became a link: is the check still there?");
  assert.equal(labelHref("A label no article uses"), null);
});

test("a label that has a page keeps its link", () => {
  assert.equal(labelHref("Mesh Lagna"), "/jyotish/lagna-profiles/mesh-lagna-complete-guide");
  const [tag] = tagIndex().values();
  assert.ok(labelHref(tag.label));
  assert.ok(pageExists(tagUrl(tag.label)));
});

test("names inside article text link only to guides that exist", () => {
  const names = [...Object.values(PLANET_LABELS), ...Object.values(LAGNA_LABELS)]
    .flatMap((n) => [n.sanskrit, n.english, `${n.sanskrit} Lagna`]);
  const html = autoLinkProseHtml(names.map((n) => `<p>${n}</p>`).join(""));
  const links = read(html, "link");
  assert.ok(links.includes("/jyotish/lagna-profiles/mesh-lagna-complete-guide"));
  assert.deepEqual(links.filter((l) => !pageExists(l)), []);
});

test("references to unwritten articles are left out", () => {
  const live = { href: "/jyotish/graha-in-bhava/sun-1st-house-aries-lagna" };
  const unwritten = { href: "/jyotish/graha-in-bhava/no-such-article" };
  const wrongFolder = { href: "/gemstones/by-planet/sun-1st-house-aries-lagna" };
  assert.deepEqual(withPage([live, unwritten, wrongFolder]), [live]);
});

test("no article refers to an existing article by the wrong name", () => {
  const live = new Map<string, string>();
  for (const [planet, name] of Object.entries(PLANET_LABELS) as [PlanetSlug, { english: string }][]) {
    for (const lagna of Object.keys(LAGNA_SLUGS) as LagnaSlug[]) {
      for (const house of Object.keys(ORDINAL).map(Number)) {
        const href = planetInHouseUrl(planet, house, lagna);
        if (!pageExists(href)) continue;
        const rest = href.replace(/^.*\/[a-z]+-/, "");
        for (const alias of [planet, name.english.toLowerCase()]) {
          live.set(`/jyotish/graha-in-bhava/${alias}-${rest}`, href);
        }
      }
    }
  }
  assert.ok(live.size > 200, "planetInHouseUrl no longer matches the published addresses");
  const wrong = posts.flatMap((p) =>
    p.content.flatMap((b) => (b.type === "related-posts" ? b.posts : []))
      .filter((r) => !pageExists(r.href) && live.has(r.href))
      .map((r) => `${p.slug}: ${r.href} should be ${live.get(r.href)}`));
  assert.deepEqual(wrong, []);
});

test("structured data names only pages and pictures that exist", () => {
  const dead = new Set<string>();
  for (const post of posts) {
    for (const entity of buildPostSchema(post)) {
      const script = `<script type="application/ld+json">${JSON.stringify(entity)}</script>`;
      for (const address of read(script)) {
        if (!pageExists(address) && !fileExists(address)) dead.add(address);
      }
    }
  }
  assert.deepEqual([...dead], []);
});

test("every share picture and in-article picture is on disk", () => {
  const missing = posts.flatMap((p) => [
    p.meta.og_image,
    ...p.content.flatMap((b) =>
      b.type === "image-figure" && b.filename ? [`/posts/${p.slug}/${b.filename}`] : []),
  ]).filter((src) => src?.startsWith("/") && !fileExists(src));
  assert.deepEqual(missing, []);
});

test("the list of standalone pages matches the app folder", () => {
  const app = join(process.cwd(), "app");
  const found = readdirSync(app, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(app, d.name, "page.tsx")))
    .map((d) => `/${d.name}`);
  assert.deepEqual([...STANDALONE_PAGES].sort(), ["/", ...found].sort());
});

test("the link reader sees every way a page can name an address", () => {
  const page = `<html><a href="/a?x=1#y">a</a><a href="https://blog.vastucart.in/b/">b</a>
    <img src="/_next/image?url=%2Fc.webp&amp;w=640" srcSet="/d.webp 1x, /e.webp 2x">
    <meta property="og:image" content="https://blog.vastucart.in/f.png">
    <script type="application/ld+json">{"@id":"https://blog.vastucart.in/id","url":"https://blog.vastucart.in/g"}</script>
    <a href="https://store.vastucart.in/z">z</a><a href="mailto:x@y.z">m</a></html>`;
  assert.deepEqual(read(page).sort(), ["/a", "/b", "/c.webp", "/d.webp", "/e.webp", "/f.png", "/g"]);
  assert.deepEqual(read("<urlset><loc>https://blog.vastucart.in/h</loc></urlset>"), ["/h"]);
  assert.equal(ownPath("//other.site/x"), null);
  assert.equal(ownPath("https://blog.vastucart.in"), "/");
});
