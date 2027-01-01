// ─────────────────────────────────────────────────────────────────
// wide-card.ts: the 1200×630 card made from a 1060×1048 hero card.
//
// The wide card is the share picture and the picture on every list.
// It used to be a slice cut from the middle of the square card, which
// lost the planet's name and half the traits. Here the two halves are
// placed again so the name, the emblems and the whole chart all fit.
// The traits are left out: they are too small to read at this size.
// ─────────────────────────────────────────────────────────────────

import sharp from "sharp";

/** Window of the square card that holds its chart or mandala. */
const RIGHT = { chart: "535 251 520 546", mandala: "517 232 556 584" } as const;

export function wideCardSvg(svg: string, right: keyof typeof RIGHT): string {
  const defs = svg.match(/<defs>([\s\S]*?)<\/defs>/)?.[1];
  const art = svg.match(/<\/defs>([\s\S]*)<\/svg>/)?.[1];
  if (!defs || !art) throw new Error("wide-card: not a hero card SVG");
  const clean = art
    // Backgrounds are drawn again at the new size.
    .replace(/<rect[^>]*(?:height="1048")[^>]*\/>/g, "")
    // The line between the halves and the captions under the chart.
    .replace(/<line x1="529"[^>]*\/>/g, "")
    .replace(/<text(?: id="[^"]*")? x="795"[\s\S]*?<\/text>/g, "");
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>${defs}</defs>
  <rect width="600" height="630" fill="url(#bgTeal)"/>
  <rect x="600" width="600" height="630" fill="url(#bgCream)"/>
  <svg x="15" width="569" height="630" viewBox="0 80 524 580">${clean}</svg>
  <svg x="600" width="600" height="630" viewBox="${RIGHT[right]}">${clean}</svg>
</svg>`;
}

export async function writeWideCard(svg: string, right: keyof typeof RIGHT, file: string) {
  await sharp(Buffer.from(wideCardSvg(svg, right))).webp({ quality: 90 }).toFile(file);
}
