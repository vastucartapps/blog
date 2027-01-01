"use client";

interface Props {
  anchor?: boolean;
  eyebrow?: string;
  heading?: string;
  html: string;
}

export function ProseBlock({ eyebrow, heading, html, anchor }: Props) {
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
      {heading ? <h2 className="ba-card-h2">{heading}</h2> : null}
      <div
        className="prose-block ba-prose-body"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  );
}
