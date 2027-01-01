"use client";

import type { StatCell } from "@/lib/types";
import { Icon, type IconName } from "@/components/ui/Icon";

interface Props {
  cells: StatCell[];
  category?: string;
}

function tileTone(label: string, tone?: string): string {
  const l = label.toLowerCase();
  if (l.includes("planet") || l.includes("graha") || l.includes("number")) return "is-sun";
  if (l.includes("strength") || l.includes("dignity") || tone === "good") return "is-good";
  if (l.includes("lagna") || l.includes("sign") || l.includes("ascendant")) return "is-lagna";
  return "is-bhava";
}

export function StatStrip({ cells }: Props) {
  return (
    <div className="ba-stat-strip" role="region" aria-label="At a glance summary">
      {cells.map((c, i) => {
        const cls = tileTone(c.label, c.tone);
        return (
          <div key={`${c.label}-${i}`} className={`ba-stat-tile ${cls}`}>
            <span className="ba-stat-ico" aria-hidden="true">
              {c.icon ? (
                <Icon name={c.icon as IconName} size={20} />
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
                </svg>
              )}
            </span>
            <span className="ba-stat-lbl">{c.label}</span>
            <strong className="ba-stat-val">{c.value}</strong>
            {c.sub ? <span className="ba-stat-sub">{c.sub}</span> : null}
          </div>
        );
      })}
    </div>
  );
}
