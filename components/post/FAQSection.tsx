"use client";

import { useState } from "react";
import type { FAQItem } from "@/lib/types";

interface Props {
  eyebrow?: string;
  heading?: string;
  items: FAQItem[];
}

export function FAQSection({ eyebrow = "Common questions", heading = "Frequently Asked Questions", items }: Props) {
  const [open, setOpen] = useState<number | null>(0);
  if (!items?.length) return null;

  return (
    <section className="ba-paper-card ba-faq-wrap" aria-label={heading}>
      {eyebrow ? (
        <div className="ba-sec-eyebrow">
          <span>{eyebrow}</span>
        </div>
      ) : null}
      {heading ? <h2 className="ba-card-h2">{heading}</h2> : null}
      <div className="ba-faq-list">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={`${item.q}-${i}`} className={`ba-faq-item${isOpen ? " is-open" : ""}`}>
              <button
                type="button"
                className="ba-faq-q"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
              >
                <span>{item.q}</span>
                <span className="ba-faq-ico" aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen ? (
                <div className="ba-faq-a">
                  <div dangerouslySetInnerHTML={{ __html: item.a }} />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
