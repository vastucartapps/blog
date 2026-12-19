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
    heroBg: "#432326",
    accentColor: "#d7bd91",
    accentPale: "#f6efe0",
    accentMid: "#efe2c6",
    accentDeep: "#7a5d2f",
    badgeVariant: "saffron",
    glowColor: "rgba(133, 83, 74, 0.22)",
    glowColorAlt: "rgba(122, 93, 47, 0.10)",
    tagColor: "#dcc2bf",
    tagBg: "rgba(133, 83, 74, 0.20)",
    tagBorder: "rgba(154, 110, 105, 0.40)",
    statLabelColor: "#85534a",
  },
  numerology: {
    heroBg: "#2a1c10",
    accentColor: "#d7bd91",
    accentPale: "#f6efe0",
    accentMid: "#e6d3ad",
    accentDeep: "#664d27",
    badgeVariant: "gold",
    glowColor: "rgba(215, 189, 145, 0.22)",
    glowColorAlt: "rgba(102, 77, 39, 0.10)",
    tagColor: "#d7bd91",
    tagBg: "rgba(215, 189, 145, 0.20)",
    tagBorder: "rgba(215, 189, 145, 0.40)",
    statLabelColor: "#664d27",
  },
  tarot: {
    heroBg: "#2c1618",
    accentColor: "#d4a0a8",
    accentPale: "#fdf0f1",
    accentMid: "#f5d5d9",
    accentDeep: "#8f4b56",
    badgeVariant: "rose",
    glowColor: "rgba(183, 110, 121, 0.22)",
    glowColorAlt: "rgba(143, 75, 86, 0.10)",
    tagColor: "#d4a0a8",
    tagBg: "rgba(183, 110, 121, 0.20)",
    tagBorder: "rgba(183, 110, 121, 0.40)",
    statLabelColor: "#8f4b56",
  },
  vastu: {
    heroBg: "#201817",
    accentColor: "#cfa8a0",
    accentPale: "#f8f1f0",
    accentMid: "#dcc2bf",
    accentDeep: "#7a4a42",
    badgeVariant: "green",
    glowColor: "rgba(133, 83, 74, 0.22)",
    glowColorAlt: "rgba(122, 74, 66, 0.10)",
    tagColor: "#cfa8a0",
    tagBg: "rgba(133, 83, 74, 0.20)",
    tagBorder: "rgba(133, 83, 74, 0.40)",
    statLabelColor: "#7a4a42",
  },
  puja: {
    heroBg: "#3a2a0c",
    accentColor: "#c4a572",
    accentPale: "#f6efe0",
    accentMid: "#efe2c6",
    accentDeep: "#664d27",
    badgeVariant: "saffron",
    glowColor: "rgba(196, 165, 114, 0.22)",
    glowColorAlt: "rgba(102, 77, 39, 0.10)",
    tagColor: "#c4a572",
    tagBg: "rgba(196, 165, 114, 0.20)",
    tagBorder: "rgba(196, 165, 114, 0.40)",
    statLabelColor: "#664d27",
  },
  festivals: {
    heroBg: "#4a2a4f",
    accentColor: "#d9c3dc",
    accentPale: "#f4ecf5",
    accentMid: "#e6d6e8",
    accentDeep: "#5b3560",
    badgeVariant: "saffron",
    glowColor: "rgba(138, 90, 146, 0.22)",
    glowColorAlt: "rgba(91, 53, 96, 0.10)",
    tagColor: "#d9c3dc",
    tagBg: "rgba(138, 90, 146, 0.20)",
    tagBorder: "rgba(138, 90, 146, 0.40)",
    statLabelColor: "#5b3560",
  },
  gemstones: {
    heroBg: "#3a1d2a",
    accentColor: "#e0b7c2",
    accentPale: "#fbeff2",
    accentMid: "#f0d2da",
    accentDeep: "#8a4a63",
    badgeVariant: "gold",
    glowColor: "rgba(224, 183, 194, 0.22)",
    glowColorAlt: "rgba(138, 74, 99, 0.10)",
    tagColor: "#e0b7c2",
    tagBg: "rgba(224, 183, 194, 0.20)",
    tagBorder: "rgba(224, 183, 194, 0.40)",
    statLabelColor: "#8a4a63",
  },
  rudraksha: {
    heroBg: "#3d2a1f",
    accentColor: "#c9a07a",
    accentPale: "#f7efe6",
    accentMid: "#ead9c6",
    accentDeep: "#7a5030",
    badgeVariant: "rose",
    glowColor: "rgba(201, 160, 122, 0.22)",
    glowColorAlt: "rgba(122, 80, 48, 0.10)",
    tagColor: "#c9a07a",
    tagBg: "rgba(201, 160, 122, 0.20)",
    tagBorder: "rgba(201, 160, 122, 0.40)",
    statLabelColor: "#7a5030",
  },
};

export type CategoryId = keyof typeof CATEGORY_THEMES;

export function getTheme(category: string | undefined): CategoryTheme {
  if (!category) return CATEGORY_THEMES.jyotish;
  return CATEGORY_THEMES[category] ?? CATEGORY_THEMES.jyotish;
}
