"use client";

interface Props {
  question: string;
  answer_html: string;
  elaboration_html?: string;
}

export function GeoAnswer({ question, answer_html, elaboration_html }: Props) {
  return (
    <section aria-label={question}>
      <h2 className="ba-card-h2">{question}</h2>
      <div
        className="geo-answer ba-geo-lead"
        dangerouslySetInnerHTML={{ __html: answer_html }}
      />
      {elaboration_html ? (
        <div
          className="prose-block ba-prose-body"
          style={{ marginTop: 14 }}
          dangerouslySetInnerHTML={{ __html: elaboration_html }}
        />
      ) : null}
    </section>
  );
}
