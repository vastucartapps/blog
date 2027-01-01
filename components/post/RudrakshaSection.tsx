"use client";

import Image from "next/image";
import type { RudrakshaBead } from "@/lib/types";

interface Props {
  eyebrow?: string;
  heading?: string;
  introHtml?: string;
  beads: RudrakshaBead[];
}

export function RudrakshaSection({ eyebrow = "Rudraksha", heading, introHtml, beads }: Props) {
  return (
    <section aria-label={heading || "Rudraksha"}>
      {eyebrow ? <div className="ba-sec-eyebrow"><span>{eyebrow}</span></div> : null}
      {heading ? <h2 className="ba-card-h2">{heading}</h2> : null}
      {introHtml ? (
        <div
          className="prose-block ba-prose-body"
          style={{ marginBottom: 18 }}
          dangerouslySetInnerHTML={{ __html: introHtml }}
        />
      ) : null}

      <div className="ba-rudra-grid">
        {beads.map((b) => (
          <div key={b.mukhi} className="ba-rudra-card">
            <div className="ba-rudra-pic">
              <span className="ba-plate-rule is-l" aria-hidden="true" />
              <div className="ba-rudra-medallion">
                <Image
                  src="/heritage/planets/rudraksha-medallion.webp"
                  alt={`${b.mukhi} Mukhi Rudraksha`}
                  width={132}
                  height={132}
                />
              </div>
              <span className="ba-plate-rule is-r" aria-hidden="true" />
            </div>
            <div className="ba-rudra-body">
              <span className="ba-rudra-pill">{b.mukhi} Mukhi</span>
              <h3>{b.name}</h3>
              {b.sub ? <div className="ba-rudra-deity">{b.sub}</div> : null}
              <p>{b.benefit}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
