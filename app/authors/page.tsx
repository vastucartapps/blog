import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AUTHORS } from "@/lib/authors";
import { getPublishedPosts } from "@/lib/content";
import { SITE_URL } from "@/lib/utils";
import { buildHubSchemas, buildAllPersonSchemas } from "@/lib/schema";
import {
  buildAlternates,
  buildSocialMetadata,
  metaDescription,
} from "@/lib/seo/social-metadata";
import "@/styles/heritage-authors.css";

const URL = `${SITE_URL}/authors`;
const PAGE_TITLE = "Authors — VastuCart Blog";
const PAGE_DESCRIPTION = metaDescription(
  "VastuCart Editorial is the in-house desk that researches, writes, and edits every article on VastuCart Blog. Jyotish content is additionally reviewed by the VastuCart Jyotish Review Panel.",
);

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: buildAlternates(URL),
  ...buildSocialMetadata({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: URL,
    type: "website",
  }),
};

export default function AuthorsIndexPage() {
  const posts = getPublishedPosts();
  const countByAuthor = posts.reduce<Record<string, number>>((acc, p) => {
    acc[p.author_id] = (acc[p.author_id] ?? 0) + 1;
    return acc;
  }, {});
  const authorList = Object.values(AUTHORS);

  const hubSchemas = buildHubSchemas({
    url: URL,
    pageType: "CollectionPage",
    name: "Authors — VastuCart Blog",
    description: PAGE_DESCRIPTION,
    breadcrumb: [{ name: "Authors", url: "/authors" }],
    items: authorList.map((a, i) => ({
      name: a.name,
      url: `/authors/${a.id}`,
      description: a.bio,
      position: i + 1,
    })),
    navigation: [
      { name: "Editorial Standards", url: "/editorial-standards" },
      { name: "Classical Sources", url: "/classical-sources" },
      { name: "Glossary", url: "/glossary" },
    ],
    faq: [
      {
        q: "Who writes the articles on VastuCart Blog?",
        a: "Every article on VastuCart Blog is published under a single byline: VastuCart Editorial. We are an in-house desk that researches, writes, and edits long-form content on Vedic astrology, numerology, Vastu, tarot, puja vidhi, festivals, gemstones, and rudraksha.",
      },
      {
        q: "Who reviews Jyotish articles before publication?",
        a: "Every Jyotish article is reviewed by the VastuCart Jyotish Review Panel, an in-house collective of senior Vedic astrology practitioners.",
      },
      {
        q: "How is accuracy ensured?",
        a: "Every article passes four editorial gates: factual review against primary classical sources, Sanskrit spelling check, internal-link validation, and JSON-LD schema validation.",
      },
      {
        q: "Can I contact the editorial desk?",
        a: "Editorial queries go to hi@vastucart.in. Business queries go to business@vastucart.in.",
      },
    ],
    datePublished: "2026-04-20T00:00:00.000Z",
    dateModified: new Date().toISOString(),
  });

  const schemas = [...hubSchemas, ...buildAllPersonSchemas()];

  return (
    <>
      <Header />
      <main className="vc-au-page">
        <section className="vc-au-hero" aria-label="Meet the Editorial Desk">
          <Image
            src="/heritage/hero-blog-home.webp"
            alt="VastuCart Editorial Desk heritage terrace with antique manuscripts, brass diya, and lotus"
            fill
            priority
            sizes="100vw"
            className="vc-au-hero-art"
          />
          <div className="vc-au-hero-scrim" aria-hidden="true" />
          <div className="vc-au-hero-in">
            <div className="vc-au-hero-copy">
              <nav aria-label="Breadcrumb" className="vc-au-crumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">›</span>
                <span>Authors</span>
              </nav>
              <h1 className="vc-au-title">Who writes the VastuCart Blog</h1>
              <div className="vc-au-lotus" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2c1.8 3.2 2.5 5.8 2.5 8 0 1.4-.4 2.5-1 3.3 1.4-.6 2.8-1.7 4-3.3.3 2.7-.2 5-1.5 6.8-.9 1.3-2.2 2.2-4 2.7-1.8-.5-3.1-1.4-4-2.7-1.3-1.8-1.8-4.1-1.5-6.8 1.2 1.6 2.6 2.7 4 3.3-.6-.8-1-1.9-1-3.3 0-2.2.7-4.8 2.5-8Z" />
                </svg>
              </div>
              <p className="vc-au-sub">
                Researched, educational articles on Vedic astrology and related traditions,
                prepared and reviewed by the VastuCart Editorial Desk.
              </p>
            </div>
          </div>
        </section>

        <div className="vc-au-body">
          <div className="vc-au-container">
            <div className="vc-au-sec-head">
              <h2>Our Author</h2>
            </div>

            {authorList.map((author) => {
              const count = countByAuthor[author.id] ?? posts.length;
              return (
                <article key={author.id} className="vc-au-card" style={{ marginBottom: 24 }}>
                  <div className="vc-au-logo-ring">
                    <Image
                      src="/heritage/vastucart-logo-heritage.svg"
                      alt="VastuCart Heritage Logo"
                      width={112}
                      height={112}
                    />
                  </div>
                  <div className="vc-au-card-body">
                    <h3 className="vc-au-name">
                      <Link href={`/authors/${author.id}`} style={{ color: "inherit", textDecoration: "none" }}>
                        {author.name}
                      </Link>
                    </h3>
                    <span className="vc-au-pill">{author.title || "Editorial Desk"}</span>
                    <p className="vc-au-bio">{author.bio}</p>
                    <div className="vc-au-meta">
                      <span>Base Location: <strong>{author.location || "India"}</strong></span>
                      <span><strong>{count}</strong> published articles</span>
                      <a href="mailto:hi@vastucart.in" className="vc-au-email">
                        hi@vastucart.in
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}

            <div className="vc-au-sec-head" style={{ marginTop: 44 }}>
              <h2>How our articles are prepared</h2>
            </div>
            <div className="vc-au-prep">
              <div className="vc-au-prep-row">
                <span className="vc-au-ico" aria-hidden="true">✎</span>
                <h3 className="vc-au-prep-q">Who writes the articles?</h3>
                <p className="vc-au-prep-a">Articles are written by the VastuCart Editorial Desk in a clear, practical, educational style.</p>
              </div>
              <div className="vc-au-prep-row">
                <span className="vc-au-ico" aria-hidden="true">◈</span>
                <h3 className="vc-au-prep-q">Who reviews them?</h3>
                <p className="vc-au-prep-a">Each Jyotish article is reviewed independently by the VastuCart Jyotish Review Panel before publication.</p>
              </div>
              <div className="vc-au-prep-row">
                <span className="vc-au-ico" aria-hidden="true">✓</span>
                <h3 className="vc-au-prep-q">How is accuracy checked?</h3>
                <p className="vc-au-prep-a">Every article is cross-checked against named classical treatises, Sanskrit spelling, internal links, and JSON-LD schema.</p>
              </div>
              <div className="vc-au-prep-row">
                <span className="vc-au-ico" aria-hidden="true">✉</span>
                <h3 className="vc-au-prep-q">How can readers suggest updates?</h3>
                <p className="vc-au-prep-a">Write directly to <a href="mailto:hi@vastucart.in" style={{ color: "#4e0f13", fontWeight: 700 }}>hi@vastucart.in</a> for corrections or classical source requests.</p>
              </div>
            </div>

            <div className="vc-au-sec-head" style={{ marginTop: 48 }}>
              <h2>Explore Our Editorial Resources</h2>
            </div>
            <div className="vc-au-res-grid">
              <Link href="/editorial-standards" className="vc-au-res-card">
                <div className="vc-au-res-pic">
                  <span className="vc-au-res-emblem is-logo" aria-hidden="true">
                    <Image src="/heritage/vastucart-logo-heritage.svg" alt="" width={56} height={56} />
                  </span>
                  <Image src="/heritage/hero-blog-home.webp" alt="Editorial Standards" fill sizes="(max-width: 1023px) 100vw, 400px" style={{ objectFit: "cover", objectPosition: "right center" }} />
                </div>
                <div className="vc-au-res-body">
                  <h3>Editorial Standards</h3>
                  <p>Our seven publishing commitments covering research, attribution, and responsible guidance.</p>
                </div>
              </Link>
              <Link href="/classical-sources" className="vc-au-res-card">
                <div className="vc-au-res-pic">
                  <span className="vc-au-res-emblem" aria-hidden="true">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></svg>
                  </span>
                  <Image src="/heritage/hero-jyotish.webp" alt="Classical Sources" fill sizes="(max-width: 1023px) 100vw, 400px" style={{ objectFit: "cover", objectPosition: "right center" }} />
                </div>
                <div className="vc-au-res-body">
                  <h3>Classical Sources</h3>
                  <p>The canonical Jyotish treatises and traditional Sanskrit reference works we follow.</p>
                </div>
              </Link>
              <Link href="/glossary" className="vc-au-res-card">
                <div className="vc-au-res-pic">
                  <span className="vc-au-res-emblem" aria-hidden="true" style={{ fontSize: 30, fontWeight: 700 }}>अ</span>
                  <Image src="/heritage/hero-graha-bhava.webp" alt="Sanskrit Glossary" fill sizes="(max-width: 1023px) 100vw, 400px" style={{ objectFit: "cover", objectPosition: "right center" }} />
                </div>
                <div className="vc-au-res-body">
                  <h3>Sanskrit Glossary</h3>
                  <p>Plain-English definitions of core Jyotish, Vastu, and ritual terms with anchor links.</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      {schemas.map((entity, i) => (
        <script
          key={`ld-authors-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entity) }}
        />
      ))}
    </>
  );
}
