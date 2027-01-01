"use client";

import type { InfoCard } from "@/lib/types";
import { Icon, type IconName } from "@/components/ui/Icon";

interface Props {
  eyebrow?: string;
  heading?: string;
  cards: InfoCard[];
}

export function InfoGrid({ eyebrow, heading, cards }: Props) {
  return (
    <section aria-label={heading || "Profile details"}>
      {eyebrow ? <div className="ba-sec-eyebrow"><span>{eyebrow}</span></div> : null}
      {heading ? <h2 className="ba-card-h2">{heading}</h2> : null}
      <div className="ba-info-grid">
        {cards.map((c, i) => (
          <div key={`${c.title}-${i}`} className="ba-info-card">
            <div className="ba-info-head">
              <span className="ba-info-ico" aria-hidden="true">
                <Icon name={c.icon as IconName} size={18} />
              </span>
              <div>
                <strong>{c.title}</strong>
                {c.subtitle ? <span className="ba-info-sub">{c.subtitle}</span> : null}
              </div>
            </div>
            <dl className="ba-info-kv">
              {c.items.map((kv, j) => (
                <div key={`${kv.k}-${j}`} className="ba-info-row">
                  <dt>{kv.k}</dt>
                  <dd>{kv.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
