"use client";

import Link from "next/link";
import type { StotraBlockData } from "@/lib/types";

interface Props {
  eyebrow?: string;
  heading?: string;
  stotra: StotraBlockData;
}

export function StotraSection({ eyebrow = "Sacred Hymn", heading, stotra }: Props) {
  const isExt = /^https?:\/\//.test(stotra.url);
  return (
    <section aria-label={heading || stotra.title}>
      {eyebrow ? <div className="ba-sec-eyebrow"><span>{eyebrow}</span></div> : null}
      {heading ? <h2 className="ba-card-h2">{heading}</h2> : null}

      <div className="ba-stotra-card">
        <span className="ba-stotra-kicker">{stotra.eyebrow}</span>
        <h3 className="ba-stotra-title">{stotra.title}</h3>
        {stotra.sub ? <p className="ba-stotra-sub">{stotra.sub}</p> : null}

        <div
          className="ba-stotra-verse"
          dangerouslySetInnerHTML={{ __html: stotra.verse }}
        />
        <p className="ba-stotra-trans">
          <strong>Translation:</strong> {stotra.translation}
        </p>

        {isExt ? (
          <a
            href={stotra.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ba-stotra-btn"
          >
            Read Full Stotra →
          </a>
        ) : (
          <Link href={stotra.url} className="ba-stotra-btn">
            Read Full Stotra →
          </Link>
        )}
      </div>
    </section>
  );
}
