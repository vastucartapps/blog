"use client";

interface Props {
  label?: string;
  html: string;
  anchor?: boolean;
}

export function TldrBlock({ label = "The short answer", html, anchor }: Props) {
  return (
    <section
      id={anchor ? "tldr" : undefined}
      className={`ba-tldr-card${anchor ? " tldr" : ""}`}
    >
      <div className="ba-tldr-lbl">{label}</div>
      <div
        className="prose-block ba-tldr-body"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  );
}
