"use client";

import type { CompatibilityScore } from "@/lib/types";

interface Props {
  eyebrow?: string;
  heading?: string;
  number: number;
  compatibilities: CompatibilityScore[];
  category?: string;
}

export function CompatibilityGrid({
  eyebrow = "Number Compatibility",
  heading,
  number,
  compatibilities,
}: Props) {
  const map = new Map<number, CompatibilityScore>();
  compatibilities.forEach((c) => map.set(c.with, c));

  return (
    <section aria-label={heading || `Compatibility for number ${number}`}>
      {eyebrow ? <div className="ba-sec-eyebrow"><span>{eyebrow}</span></div> : null}
      {heading ? <h2 className="ba-card-h2">{heading}</h2> : null}
      <p className="ba-prose-body" style={{ marginBottom: 16 }}>
        Compatibility scores for life path number{" "}
        <strong style={{ color: "var(--vc-oxblood)" }}>{number}</strong> paired with
        every other number, 1 through 9.
      </p>

      <div className="ba-compat-grid">
        {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => {
          const c = map.get(n) ?? { with: n, score: "neutral" as const, label: "Neutral" };
          const isSelf = n === number;
          const toneCls = isSelf
            ? "is-self"
            : c.score === "high"
              ? "is-high"
              : c.score === "low"
                ? "is-low"
                : "is-neutral";
          return (
            <div key={n} className={`ba-compat-card ${toneCls}`}>
              <span className="ba-compat-num">{n}</span>
              <div className="ba-compat-body">
                <strong>{isSelf ? "Self" : c.label}</strong>
                <span>{isSelf ? "Pure resonance" : (c.note ?? "Balanced match")}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
