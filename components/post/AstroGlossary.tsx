"use client";

interface Term {
  term: string;
  meaning: string;
}

interface Props {
  eyebrow?: string;
  heading?: string;
  intro_html?: string;
  terms: Term[];
}

export function AstroGlossary({
  eyebrow = "Quick reference",
  heading = "Terms used in this article",
  intro_html,
  terms,
}: Props) {
  return (
    <section className="ba-paper-card ba-gloss-wrap" aria-label={heading}>
      <div className="ba-sec-eyebrow">
        <span>{eyebrow}</span>
      </div>
      <h3 className="ba-card-h3">{heading}</h3>
      {intro_html ? (
        <div
          className="ba-card-intro"
          dangerouslySetInnerHTML={{ __html: intro_html }}
        />
      ) : null}
      <dl className="ba-gloss-grid">
        {terms.map((t, i) => (
          <div key={`${t.term}-${i}`} className="ba-gloss-card">
            <dt>{t.term}</dt>
            <dd>{t.meaning}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
