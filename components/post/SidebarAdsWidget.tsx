"use client";

import { useEffect, useState } from "react";

interface AdProduct {
  id: string;
  title: string;
  image?: string;
  href: string;
  price?: string;
  ctaLabel?: string;
  kicker?: string;
}

/**
 * Fail-silent sidebar recommendations powered by `ads.vastucart.in`.
 * Renders NOTHING when no API URL is configured, unreachable, or zero items exist.
 */
export function SidebarAdsWidget({ category }: { category: string }) {
  const [items, setItems] = useState<AdProduct[]>([]);

  useEffect(() => {
    const endpoint = process.env.NEXT_PUBLIC_ADS_API_URL;
    if (!endpoint) return;
    let cancelled = false;
    fetch(
      `${endpoint}?placement=blog_article_sidebar&category=${encodeURIComponent(category)}`,
      { cache: "no-store" },
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (cancelled || !payload || !Array.isArray(payload.items)) return;
        const valid = payload.items
          .filter((x: AdProduct) => x && x.title && x.href)
          .slice(0, 2);
        setItems(valid);
      })
      .catch(() => {
        // Fail silently — zero empty boxes or broken UI
      });
    return () => {
      cancelled = true;
    };
  }, [category]);

  if (items.length === 0) return null;

  return (
    <div className="ba-rail-card" aria-label="Recommended from VastuCart">
      <div className="ba-rail-head">
        <h3>Recommended</h3>
      </div>
      <div className="ba-rail-stack">
        {items.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className="ba-rail-post"
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.image ? (
              <div className="ba-rail-post-pic">
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
            ) : null}
            <div className="ba-rail-post-body">
              {item.kicker ? (
                <span className="ba-rail-post-cat">{item.kicker}</span>
              ) : null}
              <strong>{item.title}</strong>
              <span className="ba-rail-post-meta">
                {item.price ? `${item.price} · ` : ""}
                {item.ctaLabel || "Explore"} →
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
