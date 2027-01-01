// ─────────────────────────────────────────────────────────────────
// site-pages.ts — the one place that knows which addresses on this
// site exist.
//
// lib/internal-links.ts says where a page for a planet, a lagna or a
// tag WOULD live. This file says whether that page is there. Anything
// that turns a name, a label or a reference into a link asks here
// first: no page means plain text, never a link that answers 404.
//
// When a missing guide is published, its links appear by themselves.
//
// Server only: it reads content/ and public/ from disk.
// Guards: npm run test:links (this rule) and, after a build,
// npm run check:links (every link in the finished pages).
// ─────────────────────────────────────────────────────────────────

import fs from "node:fs";
import path from "node:path";
import { AUTHORS } from "./authors";
import { ownPath } from "./built-links";
import { CATEGORIES } from "./categories";
import { getPublishedPosts } from "./content";
import {
  authorUrl,
  categoryPillarUrl,
  categoryUrl,
  isValidCategoryPair,
  postUrl,
  resolveEntityLink,
  slugifyTag,
  subcategoryUrl,
  tagUrl,
} from "./internal-links";

/** Pages that have their own folder in app/ and take no parameter. */
export const STANDALONE_PAGES = [
  "/",
  "/authors",
  "/classical-sources",
  "/editorial-standards",
  "/glossary",
  "/search",
] as const;

export interface TagInfo {
  slug: string;
  /** First-seen original casing of the tag, used as the page title. */
  label: string;
  count: number;
}

interface SiteIndex {
  tags: Map<string, TagInfo>;
  pages: Set<string>;
}

function buildIndex(): SiteIndex {
  const posts = getPublishedPosts();
  const tags = new Map<string, TagInfo>();
  const pages = new Set<string>(STANDALONE_PAGES);

  for (const cat of CATEGORIES) {
    pages.add(categoryUrl(cat.slug));
    pages.add(categoryPillarUrl(cat.slug));
    for (const sub of cat.subcategories) pages.add(subcategoryUrl(cat.slug, sub.slug));
  }
  for (const id of Object.keys(AUTHORS)) pages.add(authorUrl(id));
  for (const post of posts) {
    if (isValidCategoryPair(post.category, post.subcategory)) {
      pages.add(postUrl(post.category, post.subcategory, post.slug));
    }
    for (const raw of post.tags ?? []) {
      const slug = slugifyTag(raw);
      if (!slug) continue;
      const known = tags.get(slug);
      if (known) known.count++;
      else tags.set(slug, { slug, label: raw, count: 1 });
      pages.add(tagUrl(raw));
    }
  }
  return { tags, pages };
}

let built: SiteIndex | null = null;
function siteIndex(): SiteIndex {
  // Content only changes under a running server while writing locally.
  if (!built || process.env.NODE_ENV === "development") built = buildIndex();
  return built;
}

/** Every tag that has a page. The tag route builds exactly these. */
export function tagIndex(): Map<string, TagInfo> {
  return siteIndex().tags;
}

/** True when this site has a page at the address. Query and fragment are ignored. */
export function pageExists(href: string): boolean {
  const address = ownPath(href);
  return address !== null && siteIndex().pages.has(address);
}

/** True when public/ holds a file at the address. */
export function fileExists(src: string): boolean {
  const address = ownPath(src);
  if (!address) return false;
  const file = path.join(process.cwd(), "public", address);
  return fs.statSync(file, { throwIfNoEntry: false })?.isFile() ?? false;
}

/**
 * Where a label may link to: the guide for the planet, lagna, house or
 * category it names, else its tag page, else null for plain text.
 */
export function labelHref(label: string): string | null {
  const guide = resolveEntityLink(label);
  if (guide && pageExists(guide)) return guide;
  const tag = tagUrl(label);
  return pageExists(tag) ? tag : null;
}

/** Keeps only the references whose page exists. */
export function withPage<T extends { href: string }>(refs: readonly T[]): T[] {
  return refs.filter((ref) => pageExists(ref.href));
}
