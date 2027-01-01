"use client";

import Link from "next/link";

interface Props {
  eyebrow?: string;
  heading?: string;
  planet: string;
  house: number;
  lagna: string;
  legend: { color: "saffron" | "white" | "teal"; text: string }[];
  ctaLabel?: string;
  ctaUrl?: string;
}

const HOUSE_POLYGONS: Record<number, string> = {
  1:  "160,10 235,85 160,160 85,85",
  4:  "10,160 85,85 160,160 85,235",
  7:  "160,310 85,235 160,160 235,235",
  10: "310,160 235,235 160,160 235,85",
  11: "310,10 310,160 235,85",
  12: "310,10 160,10 235,85",
  2:  "10,10 160,10 85,85",
  3:  "10,10 10,160 85,85",
  5:  "10,160 10,310 85,235",
  6:  "10,310 160,310 85,235",
  8:  "160,310 310,310 235,235",
  9:  "310,310 310,160 235,235",
};

const HOUSES = [
  { num: 1,  lx: 160, ly: 60,  cx: 160, cy: 84 },
  { num: 2,  lx: 85,  ly: 36,  cx: 85,  cy: 42 },
  { num: 3,  lx: 36,  ly: 85,  cx: 42,  cy: 85 },
  { num: 4,  lx: 85,  ly: 160, cx: 85,  cy: 158 },
  { num: 5,  lx: 36,  ly: 235, cx: 42,  cy: 235 },
  { num: 6,  lx: 85,  ly: 284, cx: 85,  cy: 270 },
  { num: 7,  lx: 160, ly: 260, cx: 160, cy: 232 },
  { num: 8,  lx: 235, ly: 284, cx: 235, cy: 270 },
  { num: 9,  lx: 284, ly: 235, cx: 278, cy: 235 },
  { num: 10, lx: 235, ly: 160, cx: 235, cy: 158 },
  { num: 11, lx: 284, ly: 85,  cx: 278, cy: 85 },
  { num: 12, lx: 235, ly: 36,  cx: 235, cy: 42 },
];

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

function dotColor(color: "saffron" | "white" | "teal") {
  if (color === "saffron") return "var(--vc-antique-gold)";
  if (color === "teal") return "var(--vc-champagne)";
  return "var(--vc-pure-cream)";
}

/**
 * Heritage Noir On-Page North-Indian Kundali Chart (exact visual parity with
 * `lib/svg/kundali-card.ts` 1024×1024 royal print plates).
 * Strictly locked to `vc-tokens.css` (`--vc-*`). Zero label overlap.
 */
export function KundaliVisual({
  eyebrow = "Kundali Visual",
  heading,
  planet,
  house,
  lagna,
  legend,
  ctaLabel,
  ctaUrl,
}: Props) {
  const lagnaIdx = LAGNA_SIGN_INDEX[(lagna || "").toLowerCase()] ?? 0;
  const signAt = (n: number) => ((lagnaIdx + n - 1) % 12) + 1;
  const isExt = ctaUrl ? /^https?:\/\//.test(ctaUrl) : false;

  return (
    <section aria-label={heading || `North Indian kundali chart`}>
      {eyebrow ? (
        <div className="ba-sec-eyebrow">
          <span>{eyebrow}</span>
        </div>
      ) : null}
      {heading ? <h2 className="ba-card-h2">{heading}</h2> : null}

      <div className="ba-kundali-plate">
        <div className="ba-kundali-svg-wrap">
          <svg
            width="360"
            height="360"
            viewBox="0 0 320 320"
            role="img"
            aria-label={`North Indian kundali chart with ${planet} in house ${house} for ${lagna} lagna`}
          >
            {/* Outer antique-gold double border */}
            <rect
              x="4"
              y="4"
              width="312"
              height="312"
              rx="6"
              fill="none"
              stroke="var(--vc-champagne)"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
            <rect
              x="10"
              y="10"
              width="300"
              height="300"
              rx="4"
              fill="rgba(32, 24, 23, 0.44)"
              stroke="var(--vc-antique-gold)"
              strokeOpacity="0.9"
              strokeWidth="1.8"
            />
            {/* Diagonals */}
            <line x1="10" y1="10" x2="310" y2="310" stroke="var(--vc-antique-gold)" strokeOpacity="0.46" strokeWidth="1.1" />
            <line x1="310" y1="10" x2="10" y2="310" stroke="var(--vc-antique-gold)" strokeOpacity="0.46" strokeWidth="1.1" />
            {/* Inner diamond */}
            <line x1="160" y1="10" x2="310" y2="160" stroke="var(--vc-antique-gold)" strokeOpacity="0.88" strokeWidth="1.5" />
            <line x1="310" y1="160" x2="160" y2="310" stroke="var(--vc-antique-gold)" strokeOpacity="0.88" strokeWidth="1.5" />
            <line x1="160" y1="310" x2="10" y2="160" stroke="var(--vc-antique-gold)" strokeOpacity="0.88" strokeWidth="1.5" />
            <line x1="10" y1="160" x2="160" y2="10" stroke="var(--vc-antique-gold)" strokeOpacity="0.88" strokeWidth="1.5" />

            {/* Highlight ONLY the active house polygon */}
            {HOUSE_POLYGONS[house] ? (
              <polygon
                points={HOUSE_POLYGONS[house]}
                fill="rgba(215, 189, 145, 0.24)"
                stroke="var(--vc-gold-soft)"
                strokeWidth="1.8"
              />
            ) : null}

            {HOUSES.map((c) => {
              const isActive = c.num === house;
              if (!isActive) {
                return (
                  <g key={c.num}>
                    <text
                      x={c.lx}
                      y={c.ly + 2}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontFamily="Georgia, serif"
                      fontWeight="600"
                      fill="var(--vc-antique-gold)"
                      fillOpacity="0.78"
                    >
                      {signAt(c.num)}
                    </text>
                    <text
                      x={c.lx}
                      y={c.ly + 12}
                      textAnchor="middle"
                      fontSize="6.5"
                      fontFamily="Inter, sans-serif"
                      fontWeight="500"
                      fill="var(--vc-cream)"
                      fillOpacity="0.42"
                    >
                      H{c.num}
                    </text>
                  </g>
                );
              }
              const pillText = `${planet} · H${c.num}`;
              const pillW = Math.max(54, pillText.length * 4.9 + 14);
              return (
                <g key={c.num}>
                  <circle cx={c.cx} cy={c.cy - 4} r="18" fill="var(--vc-antique-gold)" fillOpacity="0.2" />
                  <circle cx={c.cx} cy={c.cy - 4} r="14" fill="none" stroke="var(--vc-gold-soft)" strokeOpacity="0.6" strokeWidth="0.9" strokeDasharray="2 2" />
                  <circle cx={c.cx} cy={c.cy - 4} r="10" fill="var(--vc-espresso)" stroke="var(--vc-gold-soft)" strokeWidth="1.4" />
                  <circle cx={c.cx} cy={c.cy - 4} r="3.4" fill="var(--vc-gold-soft)" />
                  <g transform={`translate(${c.cx}, ${c.cy + 15})`}>
                    <rect
                      x={-pillW / 2}
                      y="-7"
                      width={pillW}
                      height="14"
                      rx="7"
                      fill="var(--vc-espresso)"
                      stroke="var(--vc-antique-gold)"
                      strokeWidth="0.9"
                    />
                    <text
                      x="0"
                      y="2.5"
                      textAnchor="middle"
                      fontSize="7"
                      fontFamily="Inter, sans-serif"
                      fontWeight="700"
                      fill="var(--vc-cream)"
                      letterSpacing="0.03em"
                    >
                      {pillText}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="ba-kundali-info">
          <h3>Reading this North Indian chart</h3>
          <ul className="ba-kundali-legend">
            {legend.map((item, idx) => (
              <li key={idx}>
                <span
                  className="ba-kundali-dot"
                  style={{ background: dotColor(item.color) }}
                  aria-hidden="true"
                />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
          {ctaLabel && ctaUrl ? (
            isExt ? (
              <a
                href={ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ba-kundali-btn"
              >
                {ctaLabel} →
              </a>
            ) : (
              <Link href={ctaUrl} className="ba-kundali-btn">
                {ctaLabel} →
              </Link>
            )
          ) : null}
        </div>
      </div>
    </section>
  );
}
