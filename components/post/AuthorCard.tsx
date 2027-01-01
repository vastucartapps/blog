"use client";

import Image from "next/image";
import Link from "next/link";
import type { AuthorCardData } from "@/lib/types";
import { getAuthor } from "@/lib/authors";
import { authorUrl } from "@/lib/internal-links";

interface Props {
  author: AuthorCardData;
}

export function AuthorCard({ author }: Props) {
  const profile = getAuthor(author.author_id);
  if (!profile) return null;

  return (
    <section className="ba-author-card" aria-label="About the author">
      <div className="ba-author-mono">
        <Image
          src="/heritage/vastucart-logo-heritage.svg"
          alt="VastuCart Editorial Desk"
          width={56}
          height={56}
        />
      </div>
      <div>
        <span className="bl-kicker" style={{ marginBottom: 4 }}>
          {author.title_line || "Written & Fact-Checked By"}
        </span>
        <h3>
          <Link href={authorUrl(author.author_id)} style={{ color: "inherit", textDecoration: "none" }}>
            {profile.name}
          </Link>
        </h3>
        <p>{author.bio}</p>
        {author.badges?.length ? (
          <div className="ba-author-badges">
            {author.badges.map((b, i) => (
              <span key={`${b.label}-${i}`} className="ba-author-badge">
                {b.label}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
