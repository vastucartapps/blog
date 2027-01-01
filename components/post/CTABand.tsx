"use client";

import Link from "next/link";
import type { CTABandData } from "@/lib/types";

interface Props {
  data: CTABandData;
}

export function CTABand({ data }: Props) {
  return (
    <section className="ba-consult-card" aria-label={data.title}>
      <span className="ba-consult-kicker">1-on-1 Guidance</span>
      <h3>{data.title}</h3>
      <p>{data.subtitle}</p>
      <div className="ba-consult-acts">
        {data.buttons.map((b, i) => {
          const isPrimary = b.variant === "primary" || i === 0;
          const isExt = /^https?:\/\//.test(b.url);
          const cls = isPrimary ? "ba-consult-btn-gold" : "ba-consult-btn-ghost";
          return isExt ? (
            <a key={`${b.label}-${i}`} href={b.url} className={cls} target="_blank" rel="noopener noreferrer">
              {b.label} →
            </a>
          ) : (
            <Link key={`${b.label}-${i}`} href={b.url} className={cls}>
              {b.label} →
            </Link>
          );
        })}
      </div>
    </section>
  );
}
