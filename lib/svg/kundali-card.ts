// ─────────────────────────────────────────────────────────────────
// kundali-card.ts — Heritage Noir 1024×1024 North-Indian kundali plate.
// Single Source of Truth palette: vc-tokens.css (--vc-espresso,
// --vc-oxblood, --vc-cordovan, --vc-champagne, --vc-antique-gold,
// --vc-gold-soft, --vc-cream, --vc-ivory).
// Zero label collisions · Zero bottom caption clipping · All 210 posts.
// ─────────────────────────────────────────────────────────────────

import { renderPlanetSymbol, type PlanetSymbolKey } from "./planet-symbols";

// ── Locked Heritage Noir Palette (vc-tokens.css) ───────────────────
const VC_ESPRESSO = "#201817";
const VC_OXBLOOD = "#432326";
const VC_CORDOVAN = "#65363a";
const VC_CHAMPAGNE = "#b08d57";
const VC_ANTIQUE_GOLD = "#d7bd91";
const VC_GOLD_SOFT = "#e9dbbb";
const VC_CREAM = "#f8f3ea";
const VC_IVORY = "#f5f0e7";

// ── North-Indian chart geometry (320×320 reference frame) ──────────
const HOUSE_POLYGONS: Record<number, string> = {
  1: "160,10 235,85 160,160 85,85",
  4: "10,160 85,85 160,160 85,235",
  7: "160,310 85,235 160,160 235,235",
  10: "310,160 235,235 160,160 235,85",
  11: "310,10 310,160 235,85",
  12: "310,10 160,10 235,85",
  2: "10,10 160,10 85,85",
  3: "10,10 10,160 85,85",
  5: "10,160 10,310 85,235",
  6: "10,310 160,310 85,235",
  8: "160,310 310,310 235,235",
  9: "310,310 310,160 235,235",
};

interface Cell {
  num: number;
  label: { x: number; y: number };
  content: { x: number; y: number };
}

// Balanced centroids for all 12 North-Indian diamond/triangle houses
const HOUSES: Cell[] = [
  { num: 1, label: { x: 160, y: 58 }, content: { x: 160, y: 84 } },
  { num: 2, label: { x: 85, y: 34 }, content: { x: 85, y: 40 } },
  { num: 3, label: { x: 34, y: 85 }, content: { x: 40, y: 85 } },
  { num: 4, label: { x: 85, y: 160 }, content: { x: 85, y: 158 } },
  { num: 5, label: { x: 34, y: 235 }, content: { x: 40, y: 235 } },
  { num: 6, label: { x: 85, y: 286 }, content: { x: 85, y: 274 } },
  { num: 7, label: { x: 160, y: 262 }, content: { x: 160, y: 232 } },
  { num: 8, label: { x: 235, y: 286 }, content: { x: 235, y: 274 } },
  { num: 9, label: { x: 286, y: 235 }, content: { x: 280, y: 235 } },
  { num: 10, label: { x: 235, y: 160 }, content: { x: 235, y: 158 } },
  { num: 11, label: { x: 286, y: 85 }, content: { x: 280, y: 85 } },
  { num: 12, label: { x: 235, y: 34 }, content: { x: 235, y: 40 } },
];

// ── Card + chart layout (guaranteed padding & zero bottom clip!) ───
const CARD = 1024;
const CHART_PX = 720; // 320 * 2.25
const SCALE = CHART_PX / 320;
const CHART_OX = (CARD - CHART_PX) / 2; // 152
const CHART_OY = 186; // chart spans y = 208.5..883.5 (leaves generous top & bottom bands!)

const sx = (x: number) => CHART_OX + x * SCALE;
const sy = (y: number) => CHART_OY + y * SCALE;

function scalePoints(points: string): string {
  return points
    .trim()
    .split(/\s+/)
    .map((pair) => {
      const [px, py] = pair.split(",").map(Number);
      return `${sx(px).toFixed(1)},${sy(py).toFixed(1)}`;
    })
    .join(" ");
}

const LAGNA_SIGN_INDEX: Record<string, number> = {
  mesh: 0, mesha: 0, aries: 0,
  vrishabha: 1, vrishabh: 1, taurus: 1,
  mithuna: 2, mithun: 2, gemini: 2,
  karka: 3, kark: 3, cancer: 3,
  simha: 4, sinha: 4, leo: 4,
  kanya: 5, virgo: 5,
  tula: 6, libra: 6,
  vrishchika: 7, vrishchik: 7, scorpio: 7,
  dhanu: 8, dhanus: 8, sagittarius: 8,
  makara: 9, makar: 9, capricorn: 9,
  kumbha: 10, kumbh: 10, aquarius: 10,
  meena: 11, meen: 11, pisces: 11,
};

const SIGN_NAME: string[] = [
  "Mesha", "Vrishabha", "Mithuna", "Karka", "Simha", "Kanya",
  "Tula", "Vrishchika", "Dhanu", "Makara", "Kumbha", "Meena",
];

const SIGN_ENGLISH: string[] = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces",
];

interface PlanetMeta {
  english: string;
  sanskrit: string;
  key: PlanetSymbolKey;
  accent: string;
}

const PLANETS: Record<string, PlanetMeta> = {
  surya: { english: "Sun", sanskrit: "Surya", key: "surya", accent: "#f3e0b5" },
  sun: { english: "Sun", sanskrit: "Surya", key: "surya", accent: "#f3e0b5" },
  chandra: { english: "Moon", sanskrit: "Chandra", key: "chandra", accent: "#f8f3ea" },
  moon: { english: "Moon", sanskrit: "Chandra", key: "chandra", accent: "#f8f3ea" },
  mangal: { english: "Mars", sanskrit: "Mangal", key: "mangal", accent: "#f3d5a5" },
  mars: { english: "Mars", sanskrit: "Mangal", key: "mangal", accent: "#f3d5a5" },
  budha: { english: "Mercury", sanskrit: "Budha", key: "budha", accent: "#e9dbbb" },
  mercury: { english: "Mercury", sanskrit: "Budha", key: "budha", accent: "#e9dbbb" },
  guru: { english: "Jupiter", sanskrit: "Guru", key: "guru", accent: "#f3e0b5" },
  jupiter: { english: "Jupiter", sanskrit: "Guru", key: "guru", accent: "#f3e0b5" },
  shukra: { english: "Venus", sanskrit: "Shukra", key: "shukra", accent: "#f8f3ea" },
  venus: { english: "Venus", sanskrit: "Shukra", key: "shukra", accent: "#f8f3ea" },
  shani: { english: "Saturn", sanskrit: "Shani", key: "shani", accent: "#d7bd91" },
  saturn: { english: "Saturn", sanskrit: "Shani", key: "shani", accent: "#d7bd91" },
  rahu: { english: "Rahu", sanskrit: "Rahu", key: "rahu", accent: "#d7bd91" },
  ketu: { english: "Ketu", sanskrit: "Ketu", key: "ketu", accent: "#e9dbbb" },
};

function ordinal(n: number): string {
  const map: Record<number, string> = {
    1: "1st", 2: "2nd", 3: "3rd", 4: "4th", 5: "5th", 6: "6th",
    7: "7th", 8: "8th", 9: "9th", 10: "10th", 11: "11th", 12: "12th",
  };
  return map[n] ?? `${n}th`;
}

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export interface KundaliCardOpts {
  planet: string;
  house: number;
  lagna: string;
  planetLabel?: string;
}

export function buildKundaliCardSvg(opts: KundaliCardOpts): string {
  const planetKey = (opts.planet ?? "").toLowerCase();
  const planet = PLANETS[planetKey];
  if (!planet) throw new Error(`Unknown planet: ${opts.planet}`);

  const house = opts.house;
  if (!Number.isInteger(house) || house < 1 || house > 12) {
    throw new Error(`Unknown house: ${opts.house}`);
  }

  const lagnaKey = (opts.lagna ?? "").toLowerCase();
  const lagnaSignIndex = LAGNA_SIGN_INDEX[lagnaKey];
  if (lagnaSignIndex === undefined) {
    throw new Error(`Unknown lagna: ${opts.lagna}`);
  }

  const lagnaSanskrit = SIGN_NAME[lagnaSignIndex];
  const lagnaEnglish = SIGN_ENGLISH[lagnaSignIndex];
  const planetLabel = opts.planetLabel ?? planet.english;

  const signAtHouse = (n: number) => ((lagnaSignIndex + n - 1) % 12) + 1;

  // Active house luminous antique-gold highlight polygon
  const activePoly = HOUSE_POLYGONS[house];
  const highlight = activePoly
    ? `  <polygon points="${scalePoints(activePoly)}" fill="url(#activeHouse)" stroke="${VC_GOLD_SOFT}" stroke-opacity="0.92" stroke-width="3"/>`
    : "";

  // Outer square + diagonals + inner diamond in luminous antique gold
  const square =
    `  <rect x="${sx(10).toFixed(1)}" y="${sy(10).toFixed(1)}" width="${(300 * SCALE).toFixed(1)}" height="${(300 * SCALE).toFixed(1)}" fill="rgba(32,24,23,0.42)" stroke="${VC_ANTIQUE_GOLD}" stroke-opacity="0.9" stroke-width="3.2" rx="4"/>` +
    `\n  <rect x="${(sx(10) - 9).toFixed(1)}" y="${(sy(10) - 9).toFixed(1)}" width="${(300 * SCALE + 18).toFixed(1)}" height="${(300 * SCALE + 18).toFixed(1)}" fill="none" stroke="${VC_CHAMPAGNE}" stroke-opacity="0.48" stroke-width="1.2" rx="6"/>`;

  const diag = (x1: number, y1: number, x2: number, y2: number) =>
    `  <line x1="${sx(x1).toFixed(1)}" y1="${sy(y1).toFixed(1)}" x2="${sx(x2).toFixed(1)}" y2="${sy(y2).toFixed(1)}" stroke="${VC_ANTIQUE_GOLD}" stroke-opacity="0.46" stroke-width="1.8"/>`;
  const diamond = (x1: number, y1: number, x2: number, y2: number) =>
    `  <line x1="${sx(x1).toFixed(1)}" y1="${sy(y1).toFixed(1)}" x2="${sx(x2).toFixed(1)}" y2="${sy(y2).toFixed(1)}" stroke="${VC_ANTIQUE_GOLD}" stroke-opacity="0.88" stroke-width="2.4"/>`;

  const lines = [
    diag(10, 10, 310, 310),
    diag(310, 10, 10, 310),
    diamond(160, 10, 310, 160),
    diamond(310, 160, 160, 310),
    diamond(160, 310, 10, 160),
    diamond(10, 160, 160, 10),
  ].join("\n");

  const houseGroups = HOUSES.map((c) => {
    const isActive = c.num === house;
    const signN = signAtHouse(c.num);
    const lx = sx(c.label.x);
    const ly = sy(c.label.y);
    const cx = sx(c.content.x);
    const cy = sy(c.content.y);

    if (!isActive) {
      // Inactive house: clean high-contrast sign number + subtle house label
      const rashi = `    <text x="${lx.toFixed(1)}" y="${(ly + 6).toFixed(1)}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="22" font-weight="600" fill="${VC_ANTIQUE_GOLD}" fill-opacity="0.72">${signN}</text>`;
      const hTag = `    <text x="${lx.toFixed(1)}" y="${(ly + 26).toFixed(1)}" text-anchor="middle" font-family="Inter, 'Helvetica Neue', Arial, sans-serif" font-size="11.5" font-weight="500" fill="${VC_CREAM}" fill-opacity="0.38" letter-spacing="0.06em">H${c.num}</text>`;
      return `  <g>\n${rashi}\n${hTag}\n  </g>`;
    }

    // Active house: glowing antique-gold medallion + pill badge (ZERO collision with house number!)
    const pillText = `${planetLabel} · H${c.num}`;
    const pillW = Math.max(108, pillText.length * 10.5 + 22);
    const glyph = renderPlanetSymbol(planet.key, {
      color: planet.accent,
      strokeWidth: 2.8,
      transform: "scale(0.68)",
    });
    const marker =
      `    <g transform="translate(${cx.toFixed(1)}, ${(cy - 8).toFixed(1)})">\n` +
      `      <circle r="44" fill="${VC_ANTIQUE_GOLD}" fill-opacity="0.2"/>\n` +
      `      <circle r="35" fill="none" stroke="${VC_GOLD_SOFT}" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="3 3"/>\n` +
      `      <circle r="30" fill="${VC_ESPRESSO}" stroke="${VC_GOLD_SOFT}" stroke-width="2.4"/>\n` +
      `      ${glyph}\n` +
      `    </g>`;
    const pill =
      `    <g transform="translate(${cx.toFixed(1)}, ${(cy + 40).toFixed(1)})">\n` +
      `      <rect x="${(-pillW / 2).toFixed(1)}" y="-13" width="${pillW.toFixed(1)}" height="26" rx="13" fill="${VC_ESPRESSO}" stroke="${VC_ANTIQUE_GOLD}" stroke-width="1.4"/>\n` +
      `      <text x="0" y="5" text-anchor="middle" font-family="Inter, 'Helvetica Neue', Arial, sans-serif" font-size="13.5" font-weight="700" fill="${VC_CREAM}" letter-spacing="0.04em">${escapeXml(pillText)}</text>\n` +
      `    </g>`;

    return `  <g>\n${marker}\n${pill}\n  </g>`;
  }).join("\n");

  const title = `${planet.english} in the ${ordinal(house)} House`;
  const subtitle = `${lagnaSanskrit} (${lagnaEnglish}) Lagna`;
  const caption = `North Indian D-1 (Rashi) Chart  ·  ${planet.sanskrit} in Bhava ${house}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${CARD}" height="${CARD}" viewBox="0 0 ${CARD} ${CARD}">
  <defs>
    <radialGradient id="kbg" cx="50%" cy="32%" r="72%">
      <stop offset="0%" stop-color="${VC_CORDOVAN}"/>
      <stop offset="52%" stop-color="${VC_OXBLOOD}"/>
      <stop offset="100%" stop-color="${VC_ESPRESSO}"/>
    </radialGradient>
    <linearGradient id="activeHouse" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${VC_GOLD_SOFT}" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="${VC_CHAMPAGNE}" stop-opacity="0.22"/>
    </linearGradient>
    <linearGradient id="goldRule" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${VC_ANTIQUE_GOLD}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${VC_ANTIQUE_GOLD}" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="${VC_ANTIQUE_GOLD}" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <!-- Rich Heritage Noir Oxblood Ground -->
  <rect width="${CARD}" height="${CARD}" fill="url(#kbg)"/>

  <!-- Double Antique-Gold Frame + Corner Diamond Ornaments -->
  <rect x="22" y="22" width="${CARD - 44}" height="${CARD - 44}" rx="18" fill="none" stroke="${VC_CHAMPAGNE}" stroke-opacity="0.72" stroke-width="2"/>
  <rect x="34" y="34" width="${CARD - 68}" height="${CARD - 68}" rx="12" fill="none" stroke="${VC_ANTIQUE_GOLD}" stroke-opacity="0.32" stroke-width="1"/>
  <g fill="${VC_ANTIQUE_GOLD}">
    <polygon points="34,27 41,34 34,41 27,34"/>
    <polygon points="${CARD - 34},27 ${CARD - 27},34 ${CARD - 34},41 ${CARD - 41},34"/>
    <polygon points="34,${CARD - 41} 41,${CARD - 34} 34,${CARD - 27} 27,${CARD - 34}"/>
    <polygon points="${CARD - 34},${CARD - 41} ${CARD - 27},${CARD - 34} ${CARD - 34},${CARD - 27} ${CARD - 41},${CARD - 34}"/>
  </g>

  <!-- Header Title Band -->
  <g text-anchor="middle">
    <text x="${CARD / 2}" y="82" font-family="Inter, 'Helvetica Neue', Arial, sans-serif" font-size="13.5" fill="${VC_ANTIQUE_GOLD}" letter-spacing="4.5" font-weight="700">PLANETARY PLACEMENT</text>
    <text x="${CARD / 2}" y="132" font-family="Georgia, 'Times New Roman', serif" font-size="46" fill="${VC_GOLD_SOFT}" font-weight="700">${escapeXml(title)}</text>
    <text x="${CARD / 2}" y="168" font-family="Georgia, serif" font-size="22" fill="${VC_CREAM}" fill-opacity="0.9" font-style="italic" letter-spacing="0.4">${escapeXml(subtitle)}</text>
  </g>
  <rect x="262" y="182" width="500" height="1.5" fill="url(#goldRule)"/>

  <!-- North-Indian Diamond Chart -->
${highlight}
${square}
${lines}
${houseGroups}

  <!-- Bottom Caption (generous 58px clearance — never clipped) -->
  <rect x="262" y="924" width="500" height="1.2" fill="url(#goldRule)"/>
  <text x="${CARD / 2}" y="962" text-anchor="middle" font-family="Georgia, serif" font-size="19" fill="${VC_ANTIQUE_GOLD}" font-style="italic" letter-spacing="0.8">${escapeXml(caption)}</text>
</svg>
`;
}
