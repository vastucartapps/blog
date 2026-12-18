// ─────────────────────────────────────────────────────────────────
// Category visual themes.
//
// Same layout, same components, same spacing across every category.
// Only the colour palette and accent ornaments change. Each theme is
// pure data — no behaviour, no JSX. Components import getTheme(slug)
// and apply the values via inline style. Layout is FROZEN; this file
// only swaps colour and tint values.
//
// Source of truth: public/category_variation_system.html
// ─────────────────────────────────────────────────────────────────

export interface CategoryTheme {
  /** Hero outer background colour beneath the diamond pattern */
  heroBg: string;
  /** Primary accent colour (badges, eyebrows, divider gem, link hover) */
  accentColor: string;
  /** Pale tint of the accent (badge bg, soft fills) */
  accentPale: string;
  /** Mid tint of the accent (badge border, hover fills) */
  accentMid: string;
  /** Saturated dark version of accent (used on light backgrounds) */
  accentDeep: string;
  /** Existing Badge tone variant name to fall back on */
  badgeVariant: "saffron" | "teal" | "rose" | "gold" | "green";
  /** Radial glow colour used on hero ::before */
  glowColor: string;
  /** Secondary radial glow colour used on hero ::after */
  glowColorAlt: string;
  /** Text colour for highlighted (teal-style) hero tag chip */
  tagColor: string;
  /** Background colour for highlighted hero tag chip */
  tagBg: string;
  /** Border colour for highlighted hero tag chip */
  tagBorder: string;
  /** Stat strip label colour (uppercase eyebrow above each cell) */
  statLabelColor: string;
}

export const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  jyotish: {
    heroBg: "#341d38",
    accentColor: "#c4a16a",
    accentPale: "#f6efe0",
    accentMid: "#efe2c6",
    accentDeep: "#8a6a2f",
    badgeVariant: "saffron",
    glowColor: "rgba(107,58,115,0.22)",
    glowColorAlt: "rgba(138,106,47,0.10)",
    tagColor: "#c9a6cf",
    tagBg: "rgba(107,58,115,0.20)",
    tagBorder: "rgba(138,90,146,0.40)",
    statLabelColor: "#6b3a73",
  },
  numerology: {
    heroBg: "#1a1a0e",
    accentColor: "#d8bd8a",
    accentPale: "#f6efe0",
    accentMid: "#d8bd8a",
    accentDeep: "#c4a16a",
    badgeVariant: "gold",
    glowColor: "rgba(196,161,106,0.30)",
    glowColorAlt: "rgba(138,106,47,0.10)",
    tagColor: "#d8bd8a",
    tagBg: "rgba(196,161,106,0.20)",
    tagBorder: "rgba(216,189,138,0.40)",
    statLabelColor: "#c4a16a",
  },
  tarot: {
    heroBg: "#26142a",
    accentColor: "#d4a0a8",
    accentPale: "#fdf0f1",
    accentMid: "#f5d5d9",
    accentDeep: "#b76e79",
    badgeVariant: "rose",
    glowColor: "rgba(183,110,121,0.30)",
    glowColorAlt: "rgba(155,89,182,0.18)",
    tagColor: "#d4a0a8",
    tagBg: "rgba(183,110,121,0.20)",
    tagBorder: "rgba(212,160,168,0.40)",
    statLabelColor: "#b76e79",
  },
  vastu: {
    heroBg: "#1b0d1b",
    accentColor: "#bc80be",
    accentPale: "#f6eef6",
    accentMid: "#dbbbdc",
    accentDeep: "#773779",
    badgeVariant: "green",
    glowColor: "rgba(119,55,121,0.28)",
    glowColorAlt: "rgba(188,128,190,0.14)",
    tagColor: "#bc80be",
    tagBg: "rgba(119,55,121,0.20)",
    tagBorder: "rgba(188,128,190,0.40)",
    statLabelColor: "#773779",
  },
  puja: {
    heroBg: "#46330f",
    accentColor: "#c4a16a",
    accentPale: "#f6efe0",
    accentMid: "#efe2c6",
    accentDeep: "#8a6a2f",
    badgeVariant: "saffron",
    glowColor: "rgba(138,106,47,0.26)",
    glowColorAlt: "rgba(183,110,121,0.10)",
    tagColor: "#c4a16a",
    tagBg: "rgba(138,106,47,0.20)",
    tagBorder: "rgba(196,161,106,0.40)",
    statLabelColor: "#8a6a2f",
  },
  festivals: {
    heroBg: "#46330f",
    accentColor: "#c4a16a",
    accentPale: "#f6efe0",
    accentMid: "#efe2c6",
    accentDeep: "#8a6a2f",
    badgeVariant: "saffron",
    glowColor: "rgba(138,106,47,0.34)",
    glowColorAlt: "rgba(196,161,106,0.16)",
    tagColor: "#c4a16a",
    tagBg: "rgba(138,106,47,0.22)",
    tagBorder: "rgba(196,161,106,0.42)",
    statLabelColor: "#8a6a2f",
  },
  gemstones: {
    heroBg: "#46330f",
    accentColor: "#d8bd8a",
    accentPale: "#f6efe0",
    accentMid: "#d8bd8a",
    accentDeep: "#c4a16a",
    badgeVariant: "gold",
    glowColor: "rgba(196,161,106,0.32)",
    glowColorAlt: "rgba(138,106,47,0.12)",
    tagColor: "#d8bd8a",
    tagBg: "rgba(196,161,106,0.22)",
    tagBorder: "rgba(216,189,138,0.42)",
    statLabelColor: "#c4a16a",
  },
  rudraksha: {
    heroBg: "#1a0e0e",
    accentColor: "#d4a0a8",
    accentPale: "#fdf0f1",
    accentMid: "#f5d5d9",
    accentDeep: "#b76e79",
    badgeVariant: "rose",
    glowColor: "rgba(183,110,121,0.28)",
    glowColorAlt: "rgba(212,160,168,0.14)",
    tagColor: "#d4a0a8",
    tagBg: "rgba(183,110,121,0.20)",
    tagBorder: "rgba(212,160,168,0.40)",
    statLabelColor: "#b76e79",
  },
};

export type CategoryId = keyof typeof CATEGORY_THEMES;

export function getTheme(category: string | undefined): CategoryTheme {
  if (!category) return CATEGORY_THEMES.jyotish;
  return CATEGORY_THEMES[category] ?? CATEGORY_THEMES.jyotish;
}
