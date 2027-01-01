import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SITE_URL } from "@/lib/utils";
import { getPublishedPosts } from "@/lib/content";
import { getCategory } from "@/lib/categories";
import { resolveFeaturedImage } from "@/lib/post-images";
import { BLOG_WEBSITE_REF, type SchemaEntity } from "@/lib/schema/constants";
import { SearchForm } from "./SearchForm";
import "@/styles/heritage-tag.css";
import "@/styles/heritage-search.css";

const URL = `${SITE_URL}/search`;

export const metadata: Metadata = {
  title: "Search — VastuCart Blog",
  description:
    "Search long-form Vedic astrology, Jyotish, Vastu, numerology, tarot, gemstones and rudraksha articles from the VastuCart Blog library.",
  alternates: { canonical: URL },
  robots: { index: false, follow: true },
};

interface SearchParams {
  q?: string;
}

function ranked(q: string) {
  const needle = q.trim().toLowerCase();
  if (!needle) return [];
  const tokens = needle.split(/\s+/).filter(Boolean);
  return getPublishedPosts()
    .map((p) => {
      const haystack = [
        p.title,
        p.subtitle,
        p.tags.join(" "),
        p.meta?.description ?? "",
        p.meta?.focus_keyword ?? "",
        (p.meta?.secondary_keywords ?? []).join(" "),
      ]
        .join(" ")
        .toLowerCase();
      let score = 0;
      for (const t of tokens) {
        if (haystack.includes(t)) score += 1;
        if (p.title.toLowerCase().includes(t)) score += 2;
      }
      return { p, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 40)
    .map((r) => r.p);
}

const EXPLORE_TOPICS = [
  { label: "Jyotish", href: "/jyotish", img: "/heritage/subject-jyotish.webp" },
  { label: "Graha in Bhava", href: "/jyotish/graha-in-bhava", img: "/heritage/hero-graha-bhava.webp" },
  { label: "Numerology", href: "/numerology", img: "/heritage/subject-numerology.webp" },
  { label: "Classical Sources", href: "/classical-sources", img: "/heritage/hero-jyotish.webp" },
  { label: "Sanskrit Glossary", href: "/glossary", img: "/heritage/hero-article-surya.webp" },
];

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const { q = "" } = await searchParams;
  const totalPosts = getPublishedPosts().length;
  const hits = q ? ranked(q) : [];

  const schema: SchemaEntity = {
    "@context": "https://schema.org",
    "@type": "SearchResultsPage",
    "@id": `${URL}#page`,
    url: URL,
    name: q ? `Search results for "${q}"` : "Search — VastuCart Blog",
    isPartOf: BLOG_WEBSITE_REF,
    description: q
      ? `Articles matching "${q}" from the VastuCart Blog.`
      : "Search the VastuCart Blog library.",
  };

  return (
    <>
      <Header />
      <main className="vc-tg-page">
        <section className="vc-tg-hero" aria-label="Find an Article">
          <Image
            src="/heritage/hero-jyotish.webp"
            alt="Search VastuCart Blog articles on Vedic astrology, numerology, Vastu, and traditions"
            fill
            priority
            sizes="100vw"
            className="vc-tg-hero-art"
          />
          <div className="vc-tg-hero-scrim" aria-hidden="true" />
          <div className="vc-tg-hero-in">
            <div className="vc-tg-hero-copy">
              <nav aria-label="Breadcrumb" className="vc-tg-crumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">›</span>
                <span>Search</span>
              </nav>
              <h1 className="vc-tg-title">Search the library</h1>
              <div className="vc-tg-lotus" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2c1.8 3.2 2.5 5.8 2.5 8 0 1.4-.4 2.5-1 3.3 1.4-.6 2.8-1.7 4-3.3.3 2.7-.2 5-1.5 6.8-.9 1.3-2.2 2.2-4 2.7-1.8-.5-3.1-1.4-4-2.7-1.3-1.8-1.8-4.1-1.5-6.8 1.2 1.6 2.6 2.7 4 3.3-.6-.8-1-1.9-1-3.3 0-2.2.7-4.8 2.5-8Z" />
                </svg>
              </div>
              <p className="vc-tg-sub">
                Search {totalPosts} long-form articles across Jyotish, numerology,
                tarot, Vastu, puja, festivals, gemstones, and rudraksha.
              </p>
              <div style={{ marginTop: 20, maxWidth: 540 }}>
                <SearchForm initialQuery={q} />
              </div>
            </div>
          </div>
        </section>

        <div className="vc-tg-body">
          <div className="vc-tg-container">
            {q ? (
              hits.length > 0 ? (
                <>
                  <div className="vc-tg-sec-head" style={{ marginTop: 0 }}>
                    <h2>Search results for &ldquo;{q}&rdquo;</h2>
                  </div>
                  <div className="vc-tg-count-row">
                    <div className="vc-tg-count-pill">
                      <span className="vc-tg-count-ico" aria-hidden="true">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M2 5h8a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H2V5Z" />
                          <path d="M22 5h-8a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h8V5Z" />
                        </svg>
                      </span>
                      <span>
                        <strong>{hits.length} article{hits.length === 1 ? "" : "s"}</strong> found
                      </span>
                    </div>
                  </div>
                  <div className="vc-tg-list">
                    {hits.map((p) => {
                      const cat = getCategory(p.category);
                      const featured = resolveFeaturedImage(p);
                      const isNum = p.category === "numerology";
                      return (
                        <Link
                          key={p.id}
                          href={`/${p.category}/${p.subcategory}/${p.slug}`}
                          className="vc-tg-row"
                        >
                          <div className="vc-tg-row-pic">
                            {featured ? (
                              <Image
                                src={featured.src}
                                alt={featured.alt}
                                fill
                                sizes="(max-width: 639px) 100vw, 148px"
                              />
                            ) : null}
                          </div>
                          <span className={`vc-tg-badge${isNum ? " is-num" : ""}`}>
                            {cat?.label ?? p.category}
                          </span>
                          <div>
                            <span className="vc-tg-row-title">{p.title}</span>
                            {p.subtitle ? (
                              <p className="vc-tg-row-desc">{p.subtitle}</p>
                            ) : null}
                          </div>
                          <span className="vc-tg-row-arr" aria-hidden="true">
                            ›
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="vc-sr-empty">
                  <h2>No articles match &ldquo;{q}&rdquo;</h2>
                  <p>Try a shorter query like &ldquo;Sun&rdquo;, &ldquo;Moon&rdquo;, &ldquo;Lagna&rdquo;, or &ldquo;Life Path&rdquo;.</p>
                  <Link href="/jyotish/complete-guide" className="vc-tg-btn-ox">
                    Browse Complete Jyotish Guide →
                  </Link>
                </div>
              )
            ) : (
              <div className="vc-sr-empty">
                <h2>Enter a search term to find articles</h2>
                <p>Search by planet (Surya, Guru, Shani), house number, Lagna, or Life Path.</p>
                <Link href="/jyotish/complete-guide" className="vc-tg-btn-parch">
                  Explore Complete Jyotish Guide →
                </Link>
              </div>
            )}

            <div className="vc-tg-sec-head">
              <h2>Explore More Topics</h2>
            </div>
            <div className="vc-tg-topics">
              {EXPLORE_TOPICS.map((t) => (
                <Link key={t.href} href={t.href} className="vc-tg-topic">
                  <div className="vc-tg-topic-pic">
                    <Image
                      src={t.img}
                      alt={t.label}
                      fill
                      sizes="(max-width: 639px) 100vw, 240px"
                    />
                  </div>
                  <strong>{t.label}</strong>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
