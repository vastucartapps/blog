"use client";

import Image from "next/image";
import Link from "next/link";
import type { YantraBlockData } from "@/lib/types";

interface Props {
  eyebrow?: string;
  heading?: string;
  yantra: YantraBlockData;
}

export function YantraSection({ eyebrow = "Yantra", heading, yantra }: Props) {
  const href = yantra.cta_url || "https://store.vastucart.in";
  const isExt = /^https?:\/\//.test(href);

  return (
    <section aria-label={heading || yantra.name}>
      {eyebrow ? <div className="ba-sec-eyebrow"><span>{eyebrow}</span></div> : null}
      {heading ? <h2 className="ba-card-h2">{heading}</h2> : null}

      <div className="ba-yantra-card">
        <div className="ba-yantra-pic">
          <span className="ba-plate-rule is-l" aria-hidden="true" />
          <div className="ba-yantra-medallion">
            <Image
              src="/heritage/planets/surya-yantra-medallion.webp"
              alt={yantra.name}
              width={220}
              height={220}
            />
          </div>
          <span className="ba-plate-rule is-r" aria-hidden="true" />
        </div>
        <div className="ba-yantra-body">
          <h3>{yantra.name}</h3>
          {yantra.sanskrit ? <div className="ba-yantra-sk">{yantra.sanskrit}</div> : null}
          <p className="ba-prose-body" style={{ margin: "10px 0 14px" }}>{yantra.description}</p>
          <dl className="ba-yantra-kv">
            {yantra.direction ? (
              <div><dt>Best Direction</dt><dd>{yantra.direction}</dd></div>
            ) : null}
            {yantra.install_day ? (
              <div><dt>Install On</dt><dd>{yantra.install_day}</dd></div>
            ) : null}
            {yantra.material ? (
              <div><dt>Material</dt><dd>{yantra.material}</dd></div>
            ) : null}
          </dl>
          {yantra.cta_label ? (
            isExt ? (
              <a href={href} target="_blank" rel="noopener noreferrer" className="ba-yantra-btn">
                {yantra.cta_label} →
              </a>
            ) : (
              <Link href={href} className="ba-yantra-btn">
                {yantra.cta_label} →
              </Link>
            )
          ) : null}
        </div>
      </div>
    </section>
  );
}
