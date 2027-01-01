"use client";

import Link from "next/link";
import Image from "next/image";
import type { RelatedPostRef } from "@/lib/types";

export interface RelatedPostCard extends RelatedPostRef {
  image?: { src: string; alt: string; width?: number; height?: number } | null;
}

interface Props {
  eyebrow?: string;
  heading?: string;
  posts: RelatedPostCard[];
}

export function RelatedPosts({ eyebrow = "Continue reading", heading = "Related Guides", posts }: Props) {
  if (!posts?.length) return null;

  return (
    <section className="ba-paper-card ba-rel-wrap" aria-label={heading}>
      {eyebrow ? (
        <div className="ba-sec-eyebrow">
          <span>{eyebrow}</span>
        </div>
      ) : null}
      {heading ? <h2 className="ba-card-h2">{heading}</h2> : null}
      <div className="ba-rel-carousel">
        {posts.map((p, i) => (
          <Link key={`${p.href}-${i}`} href={p.href} className="ba-rel-tile">
            <div className="ba-rel-tile-pic">
              {p.image?.src ? (
                <Image
                  src={p.image.src}
                  alt={p.image.alt || p.title}
                  fill
                  sizes="(max-width: 639px) 84vw, 280px"
                />
              ) : (
                <Image
                  src="/heritage/hero-article-surya.webp"
                  alt={p.title}
                  fill
                  sizes="(max-width: 639px) 84vw, 280px"
                />
              )}
            </div>
            <div className="ba-rel-tile-body">
              <strong>{p.title}</strong>
              {p.sub ? <p>{p.sub}</p> : null}
              <span className="ba-rel-tile-cta">Read Guide →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
