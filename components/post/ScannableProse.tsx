"use client";

interface Subsection {
  h3: string;
  html: string;
}

interface Props {
  anchor?: boolean;
  eyebrow?: string;
  heading: string;
  lead_html: string;
  subsections: Subsection[];
}

export function ScannableProse({ eyebrow, heading, lead_html, subsections, anchor }: Props) {
  return (
    <section
      id={anchor ? "tldr" : undefined}
      className={`ba-paper-card ba-prose-card${anchor ? " tldr" : ""}`}
    >
      {eyebrow ? (
        <div className="ba-sec-eyebrow">
          <span>{eyebrow}</span>
        </div>
      ) : null}
      <h2 className="ba-card-h2">{heading}</h2>
      <div
        className="prose-block ba-prose-lead"
        dangerouslySetInnerHTML={{ __html: lead_html }}
      />
      {subsections.map((sub, i) => (
        <div key={`${sub.h3}-${i}`} className="ba-subsec">
          <h3 className="ba-subsec-h3">{sub.h3}</h3>
          <div
            className="prose-block ba-prose-body"
            dangerouslySetInnerHTML={{ __html: sub.html }}
          />
        </div>
      ))}
    </section>
  );
}
