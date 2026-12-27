// ─────────────────────────────────────────────────────────────────
// lagna-card.ts — pictures for the lagna profile guides.
//
// The planet-in-house cards (hero-card.ts) need a planet and a house,
// which a lagna guide does not have. This builds the guide's own two:
// the 1200×630 card used as share picture and hero, and the 1024×1024
// North Indian chart. Same Heritage colours, chart and sign drawings.
// ─────────────────────────────────────────────────────────────────

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { LAGNA_LABELS, PLANET_LABELS, type LagnaSlug, type PlanetSlug } from "../internal-links";
import { renderPlanetSymbol } from "./planet-symbols";

const SIGNS = Object.keys(LAGNA_LABELS) as LagnaSlug[];

const RULERS: Record<LagnaSlug, PlanetSlug> = {
  mesh: "mangal", vrishabha: "shukra", mithuna: "budha", karka: "chandra",
  simha: "surya", kanya: "budha", tula: "shukra", vrishchika: "mangal",
  dhanu: "guru", makara: "shani", kumbha: "shani", meena: "guru",
};

// Where each house carries its sign number, in a 340×340 frame.
// Houses run anti-clockwise from the top.
const HOUSE_LABEL: [number, number][] = [
  [170, 98], [90, 44], [42, 96], [90, 176], [42, 256], [90, 308],
  [170, 256], [250, 308], [298, 256], [250, 176], [298, 96], [250, 44],
];

function chart(lagna: LagnaSlug): string {
  const first = SIGNS.indexOf(lagna);
  const numbers = HOUSE_LABEL.map(([x, y], i) => {
    const sign = ((first + i) % 12) + 1;
    return i === 0
      ? `<text x="${x}" y="${y}" font-size="30" font-weight="700" fill="#7a5d2f">${sign}</text>`
      : `<text x="${x}" y="${y}" font-size="17" fill="#432326" opacity="0.8">${sign}</text>`;
  }).join("");
  return `<polygon points="170,10 250,90 170,170 90,90" fill="#b08d57" opacity="0.28"/>
    <g fill="none" stroke="#432326" stroke-width="1.6" opacity="0.6">
      <rect x="10" y="10" width="320" height="320"/>
      <polygon points="170,10 330,170 170,330 10,170"/>
      <path d="M10 10 330 330M330 10 10 330"/>
    </g>
    <polygon points="170,10 250,90 170,170 90,90" fill="none" stroke="#7a5d2f" stroke-width="2.6"/>
    <g font-family="Georgia, serif" text-anchor="middle">
      <text x="170" y="62" font-size="13" font-style="italic" font-weight="700" fill="#7a5d2f">Asc</text>
      ${numbers}
    </g>`;
}

const PARCHMENT = `<radialGradient id="parchment" cx="50%" cy="45%" r="70%">
    <stop offset="0%" stop-color="#f6efe0"/><stop offset="100%" stop-color="#d7bd91"/>
  </radialGradient>`;

/** 1200×630 card: name, sign drawing and ruling planet beside the chart. */
export async function buildLagnaCardSvg(lagna: LagnaSlug): Promise<string> {
  const { english, sanskrit } = LAGNA_LABELS[lagna];
  const ruler = RULERS[lagna];
  const icon = path.join(process.cwd(), "public", "zodiac-icons", `${english.toLowerCase()}.webp`);
  // The SVG renderer cannot read WebP inside an SVG, so the drawing goes in as PNG.
  const png = await sharp(fs.readFileSync(icon)).png().toBuffer();
  const sign = `data:image/png;base64,${png.toString("base64")}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="plum" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#65363a"/><stop offset="55%" stop-color="#432326"/><stop offset="100%" stop-color="#2c1618"/>
    </linearGradient>
    ${PARCHMENT}
    <clipPath id="round"><circle r="68"/></clipPath>
  </defs>
  <rect width="600" height="630" fill="url(#plum)"/>
  <rect x="600" width="600" height="630" fill="url(#parchment)"/>
  <g transform="translate(70 0)" font-family="Georgia, serif">
    <text y="92" font-family="'Helvetica Neue', Arial, sans-serif" font-size="15" letter-spacing="4" fill="#d7bd91">LAGNA PROFILE</text>
    <text y="180" font-size="${sanskrit.length > 8 ? 62 : 72}" font-style="italic" fill="#d7bd91">${sanskrit} Lagna</text>
    <text y="236" font-size="34" fill="#f6efe0">${english} Ascendant</text>
    <path d="M0 274h96" stroke="#b08d57" stroke-width="2"/>
    <g text-anchor="middle">
      <g transform="translate(82 410)">
        <circle r="72" fill="#f6efe0" stroke="#d7bd91" stroke-width="2"/>
        <image xlink:href="${sign}" x="-64" y="-64" width="128" height="128" clip-path="url(#round)"/>
        <text y="114" font-size="24" font-style="italic" fill="#f6efe0">${english}</text>
      </g>
      <text x="230" y="417" font-size="22" font-style="italic" fill="#d7bd91">ruled by</text>
      <g transform="translate(378 410)">
        <circle r="72" fill="#2c1618" stroke="#d7bd91" stroke-width="2"/>
        ${renderPlanetSymbol(ruler, { color: "#d7bd91", strokeWidth: 3.4, transform: "scale(1.2)" })}
        <text y="114" font-size="24" font-style="italic" fill="#f6efe0">${PLANET_LABELS[ruler].sanskrit}</text>
      </g>
    </g>
  </g>
  <g transform="translate(662 77) scale(1.4)">${chart(lagna)}</g>
</svg>`;
}

/** 1024×1024 North Indian chart with the lagna's sign in the first house. */
export function buildLagnaChartSvg(lagna: LagnaSlug): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <defs>${PARCHMENT}</defs>
  <rect width="1024" height="1024" fill="url(#parchment)"/>
  <g transform="translate(36 36) scale(2.8)">${chart(lagna)}</g>
</svg>`;
}
