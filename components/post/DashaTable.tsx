"use client";

import type { DashaRow } from "@/lib/types";

interface Props {
  eyebrow?: string;
  heading?: string;
  introHtml?: string;
  rows: DashaRow[];
}

/**
 * Single Source of Truth: uses ONLY locked Heritage Noir tokens from `vc-tokens.css`
 * (`--vc-oxblood`, `--vc-cordovan`, `--vc-rosewood`, `--vc-gold-dark`, `--vc-champagne`,
 * `--vc-antique-gold`, `--vc-stone-muted`). Zero invented off-palette hexes.
 */
function resolveBarFill(intensity: string): string {
  const s = intensity.toLowerCase();
  if (s.includes("very high") || s.includes("peak") || s.includes("apex") || s.includes("pivotal") || s.includes("powerful")) {
    return "linear-gradient(90deg, var(--vc-oxblood) 0%, var(--vc-gold-dark) 55%, var(--vc-champagne) 100%)";
  }
  if (s.includes("high") || s.includes("active") || s.includes("strong")) {
    return "linear-gradient(90deg, var(--vc-oxblood) 0%, var(--vc-cordovan) 100%)";
  }
  if (s.includes("good") || s.includes("excellent") || s.includes("expansive") || s.includes("outstanding")) {
    return "linear-gradient(90deg, var(--vc-gold-dark) 0%, var(--vc-champagne) 100%)";
  }
  if (s.includes("mixed") || s.includes("conditional")) {
    return "linear-gradient(90deg, var(--vc-rosewood) 0%, var(--vc-antique-gold) 100%)";
  }
  return "linear-gradient(90deg, var(--vc-stone-muted) 0%, var(--vc-limestone) 100%)";
}

function resolveBarWidth(intensity: string, explicit?: number): number {
  if (typeof explicit === "number" && explicit > 0) return Math.min(100, Math.max(18, explicit));
  const s = intensity.toLowerCase();
  if (s.includes("very high") || s.includes("peak") || s.includes("apex")) return 92;
  if (s.includes("high") || s.includes("powerful") || s.includes("outstanding")) return 82;
  if (s.includes("good") || s.includes("active") || s.includes("excellent")) return 72;
  if (s.includes("mixed") || s.includes("conditional")) return 58;
  return 44;
}

export function DashaTable({ eyebrow = "Vimshottari Dasha", heading, introHtml, rows }: Props) {
  return (
    <section aria-label={heading || "Vimshottari Dasha"}>
      {eyebrow ? <div className="ba-sec-eyebrow"><span>{eyebrow}</span></div> : null}
      {heading ? <h2 className="ba-card-h2">{heading}</h2> : null}
      {introHtml ? (
        <div
          className="prose-block ba-prose-body"
          style={{ marginBottom: 18 }}
          dangerouslySetInnerHTML={{ __html: introHtml }}
        />
      ) : null}

      <div className="ba-tbl-wrap">
        <table className="ba-tbl">
          <thead>
            <tr>
              <th>Mahadasha</th>
              <th>Key Themes</th>
              <th>Intensity</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const barBg = resolveBarFill(r.intensity);
              const barWidth = resolveBarWidth(r.intensity, r.intensity_bar_width);
              return (
                <tr key={`${r.mahadasha}-${i}`} className={r.highlight ? "is-hi" : undefined}>
                  <td>
                    <strong>{r.mahadasha}</strong>
                    {r.highlight ? (
                      <span
                        style={{
                          marginLeft: 8,
                          display: "inline-flex",
                          padding: "2px 8px",
                          borderRadius: 999,
                          fontSize: 9.5,
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          background: "var(--vc-bg-gold-btn)",
                          color: "var(--vc-espresso)",
                        }}
                      >
                        Peak
                      </span>
                    ) : null}
                    <br />
                    <span style={{ fontSize: 11.5, fontWeight: 500, color: "var(--vc-stone-muted)" }}>
                      {r.duration}
                    </span>
                  </td>
                  <td>{r.themes}</td>
                  <td>
                    <div className="ba-dasha-meter">
                      <div className="ba-dasha-track">
                        <div
                          className="ba-dasha-fill"
                          style={{ width: `${barWidth}%`, background: barBg }}
                        />
                      </div>
                      <span className="ba-dasha-lbl">{r.intensity}</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
