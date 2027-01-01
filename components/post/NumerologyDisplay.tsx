"use client";

import type { NumerologyDisplayData } from "@/lib/types";

interface Props {
  eyebrow?: string;
  heading?: string;
  data: NumerologyDisplayData;
  category?: string;
}

export function NumerologyDisplay({ eyebrow = "Core Vibration", heading, data }: Props) {
  return (
    <section aria-label={heading || `Number ${data.number}`}>
      {eyebrow ? <div className="ba-sec-eyebrow"><span>{eyebrow}</span></div> : null}
      {heading ? <h2 className="ba-card-h2">{heading}</h2> : null}

      <div className="ba-num-card">
        <div className="ba-num-plate">
          <svg
            aria-hidden="true"
            className="ba-num-geo"
            width="220"
            height="220"
            viewBox="0 0 220 220"
          >
            <circle cx="110" cy="110" r="100" fill="none" stroke="currentColor" strokeWidth="0.9" />
            <circle cx="110" cy="110" r="80" fill="none" stroke="currentColor" strokeWidth="0.7" />
            <polygon points="110,20 200,170 20,170" fill="none" stroke="currentColor" strokeWidth="0.7" />
            <polygon points="110,200 200,50 20,50" fill="none" stroke="currentColor" strokeWidth="0.6" />
          </svg>
          <div className="ba-num-glyph">{data.number}</div>
          {data.vibration ? <div className="ba-num-vib">{data.vibration}</div> : null}
        </div>

        <dl className="ba-num-meta">
          <div><dt>Planet</dt><dd>{data.planet}</dd></div>
          <div><dt>Element</dt><dd>{data.element}</dd></div>
          <div><dt>Color</dt><dd>{data.color}</dd></div>
          <div><dt>Energy</dt><dd>Yang</dd></div>
        </dl>
      </div>
    </section>
  );
}
