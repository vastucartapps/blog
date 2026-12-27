#!/usr/bin/env tsx
// ─────────────────────────────────────────────────────────────────
// generate-lagna-cards.ts — makes the pictures a lagna guide names
// but does not have yet: its share picture, its hero and its chart.
// Pictures that already exist are left alone.
//
// Usage: npx tsx scripts/generate-lagna-cards.ts
// ─────────────────────────────────────────────────────────────────

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { LAGNA_LABELS, type LagnaSlug } from "../lib/internal-links";
import { buildLagnaCardSvg, buildLagnaChartSvg } from "../lib/svg/lagna-card";

const GUIDES = path.join(process.cwd(), "content", "jyotish", "lagna-profiles");

async function make(address: string, render: (file: string) => Promise<unknown>) {
  const file = path.join(process.cwd(), "public", address);
  if (fs.existsSync(file)) return console.log(`  kept  ${address}`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  await render(file);
  console.log(`  made  ${address} (${Math.round(fs.statSync(file).size / 1024)} KB)`);
}

async function main() {
  for (const name of fs.readdirSync(GUIDES).filter((f) => f.endsWith(".json"))) {
    const post = JSON.parse(fs.readFileSync(path.join(GUIDES, name), "utf8"));
    const lagna = (post.lagna_id === "mesha" ? "mesh" : post.lagna_id) as LagnaSlug;
    if (!LAGNA_LABELS[lagna]) throw new Error(`${name}: unknown lagna_id "${post.lagna_id}"`);

    const card = Buffer.from(await buildLagnaCardSvg(lagna));
    const chart = Buffer.from(buildLagnaChartSvg(lagna));
    const own = `/posts/${post.slug}/${post.slug}`;
    if (String(post.meta.og_image).startsWith("/")) {
      await make(post.meta.og_image, (f) => sharp(card).png({ palette: true, quality: 90 }).toFile(f));
    }
    await make(`${own}-hero.webp`, (f) => sharp(card).webp({ quality: 90 }).toFile(f));
    await make(`${own}-north-indian-kundali.webp`, (f) => sharp(chart).webp({ quality: 90 }).toFile(f));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
