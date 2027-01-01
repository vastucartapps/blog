"use client";

import { useState } from "react";

interface Props {
  eyebrow?: string;
  heading?: string;
  positive: string[];
  negative: string[];
  career: string[];
  positive_label?: string;
  negative_label?: string;
  career_label?: string;
}

export function EffectsGrid({
  eyebrow = "Placement Effects",
  heading,
  positive,
  negative,
  career,
  positive_label = "Strengths",
  negative_label = "Challenges",
  career_label = "Career best fits",
}: Props) {
  const [tab, setTab] = useState<"all" | "pos" | "neg" | "car">("all");
  const cols = [
    { id: "pos" as const, label: positive_label, items: positive, cls: "is-pos" },
    { id: "neg" as const, label: negative_label, items: negative, cls: "is-neg" },
    { id: "car" as const, label: career_label, items: career, cls: "is-car" },
  ];
  const visible = tab === "all" ? cols : cols.filter((c) => c.id === tab);

  return (
    <section aria-label={heading || "Effects"}>
      {eyebrow ? <div className="ba-sec-eyebrow"><span>{eyebrow}</span></div> : null}
      {heading ? <h2 className="ba-card-h2">{heading}</h2> : null}
      <div className="ba-fx-tabs" role="tablist" aria-label="Filter effects">
        <button type="button" className={`ba-fx-tab${tab === "all" ? " is-active" : ""}`} onClick={() => setTab("all")}>All ({positive.length + negative.length + career.length})</button>
        <button type="button" className={`ba-fx-tab${tab === "pos" ? " is-active" : ""}`} onClick={() => setTab("pos")}>{positive_label} ({positive.length})</button>
        <button type="button" className={`ba-fx-tab${tab === "neg" ? " is-active" : ""}`} onClick={() => setTab("neg")}>{negative_label} ({negative.length})</button>
        <button type="button" className={`ba-fx-tab${tab === "car" ? " is-active" : ""}`} onClick={() => setTab("car")}>{career_label} ({career.length})</button>
      </div>
      <div className={`ba-fx-grid${tab !== "all" ? " is-single" : ""}`}>
        {visible.map((c) => (
          <div key={c.id} className={`ba-fx-card ${c.cls}`}>
            <div className="ba-fx-head">
              <span className="ba-fx-dot" aria-hidden="true" />
              <strong>{c.label}</strong>
            </div>
            <ul className="ba-fx-list">
              {c.items.map((item, i) => (
                <li key={`${c.id}-${i}`}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
