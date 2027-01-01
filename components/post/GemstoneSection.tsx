"use client";

import Image from "next/image";
import Link from "next/link";
import type { GemCard } from "@/lib/types";

interface Props {
  eyebrow?: string;
  heading?: string;
  introHtml?: string;
  cards: GemCard[];
  disclaimer: string;
}

export function GemstoneSection({
  eyebrow = "Ratna (Gemstone)",
  heading,
  introHtml,
  cards,
  disclaimer,
}: Props) {
  return (
    <section aria-label={heading || "Gemstones"}>
      {eyebrow ? <div className="ba-sec-eyebrow"><span>{eyebrow}</span></div> : null}
      {heading ? <h2 className="ba-card-h2">{heading}</h2> : null}
      {introHtml ? (
        <div
          className="prose-block ba-prose-body"
          style={{ marginBottom: 18 }}
          dangerouslySetInnerHTML={{ __html: introHtml }}
        />
      ) : null}

      <div className="ba-gem-grid">
        {cards.map((card, i) => {
          if (card.role === "shop") {
            const href = card.shop_url || "https://consultations.vastucart.in";
            const isExt = /^https?:\/\//.test(href);
            return (
              <div key={`shop-${i}`} className="ba-gem-card is-consult">
                <div className="ba-gem-consult-seal">
                  <Image
                    src="/heritage/vastucart-logo-heritage.svg"
                    alt="VastuCart Editorial"
                    width={46}
                    height={46}
                  />
                </div>
                <div className="ba-gem-consult-copy">
                  <span className="ba-gem-role">1-on-1 Chart Review</span>
                  <h3>{card.name}</h3>
                  {card.sub ? <p className="ba-gem-sub">{card.sub}</p> : null}
                </div>
                {isExt ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="ba-gem-btn-gold">
                    {card.shop_label || "Book a Consultation"} →
                  </a>
                ) : (
                  <Link href={href} className="ba-gem-btn-gold">
                    {card.shop_label || "Book a Consultation"} →
                  </Link>
                )}
              </div>
            );
          }

          const imgSrc = card.image_slug
            ? `/gemstones/${card.image_slug}.webp`
            : "/heritage/planets/manik-ruby-medallion.webp";
          return (
            <div key={`${card.name}-${i}`} className="ba-gem-card">
              <div className="ba-gem-pic">
                <Image
                  src={imgSrc}
                  alt={card.name}
                  fill
                  sizes="(max-width: 767px) 100vw, 240px"
                />
                <span className={`ba-gem-badge${card.role === "primary" ? " is-primary" : ""}`}>
                  {card.role === "primary" ? "Primary" : "Secondary"}
                </span>
              </div>
              <div className="ba-gem-body">
                <h3>{card.name}</h3>
                {card.sub ? <p className="ba-gem-sub">{card.sub}</p> : null}
                {card.items?.length ? (
                  <dl className="ba-gem-kv">
                    {card.items.map((kv, j) => (
                      <div key={`${kv.k}-${j}`} className="ba-gem-row">
                        <dt>{kv.k}</dt>
                        <dd>{kv.v}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      {disclaimer ? (
        <p className="ba-gem-disclaimer">
          <strong>Note:</strong> {disclaimer}
        </p>
      ) : null}
    </section>
  );
}
