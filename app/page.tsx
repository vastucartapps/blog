import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  getPublishedPosts,
  countPostsByCategory,
  countPostsBySubcategory,
} from "@/lib/content";
import { CATEGORIES } from "@/lib/categories";
import { resolveFeaturedImage } from "@/lib/post-images";
import {
  buildWebsiteSchema,
  buildBlogEntitySchema,
  buildOrganizationStub,
  buildAllPersonSchemas,
} from "@/lib/schema";
import "@/styles/heritage-blog.css";

export const revalidate = 3600;

const SUBJECT_IMAGE: Record<string, string> = {
  jyotish: "/heritage/subject-jyotish.webp",
  numerology: "/heritage/subject-numerology.webp",
  tarot: "/heritage/subject-tarot.webp",
  vastu: "/heritage/subject-vastu.webp",
  puja: "/heritage/subject-puja.webp",
  festivals: "/heritage/subject-festivals.webp",
  gemstones: "/heritage/subject-gemstones.webp",
  rudraksha: "/heritage/subject-rudraksha.webp",
};

export default function HomePage() {
  const posts = getPublishedPosts();
  const counts = countPostsByCategory();
  const subcategoryCounts: Record<string, Record<string, number>> = {};
  for (const c of CATEGORIES) {
    subcategoryCounts[c.id] = countPostsBySubcategory(c.slug);
  }
  const totalSubs = CATEGORIES.reduce((acc, c) => acc + c.subcategories.length, 0);

  const featured = posts[0];
  const recent = posts.slice(1, 4);

  const schemas = [
    buildOrganizationStub(),
    buildWebsiteSchema(),
    buildBlogEntitySchema(),
    ...buildAllPersonSchemas(),
  ];

  return (
    <>
      <Header />
      <main className="bl-main">
        {/* 1. HERO */}
        <section className="bl-hero" aria-label="VastuCart Blog Hero">
          <Image
            src="/heritage/hero-blog-home.webp"
            alt="Sunlit carved Vedic temple arch with brass armillary sphere, diya, sacred books, and pink lotus"
            fill
            priority
            sizes="100vw"
            className="bl-hero-art"
          />
          <div className="bl-hero-scrim" aria-hidden="true" />
          <div className="bl-hero-in">
            <div className="bl-hero-copy">
              <div className="bl-hero-eye">The Knowledge Journal</div>
              <h1>Ancient Jyotish wisdom, for the modern seeker.</h1>
              <p className="bl-hero-sub">
                In-depth articles on astrology, numerology, Vastu, and the timeless practices that guide a balanced life.
              </p>
              <div className="bl-hero-acts">
                <Link href="/jyotish" className="bl-btn-ox">
                  <span>Explore Articles</span>
                  <span className="bl-btn-arrow" aria-hidden="true">›</span>
                </Link>
                <a href="https://kundali.vastucart.in" className="bl-btn-parch">
                  <span>Free Birth Chart</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="bl-hero-arch" aria-hidden="true" />

        {/* 2. EMBROIDERED ROYAL STAT RIBBON */}
        <div className="bl-stats-wrap">
          <div className="bl-stats-shell">
            <span className="bl-stat-dia l" aria-hidden="true" />
            <div className="bl-stats" role="region" aria-label="Knowledge journal statistics">
              <div className="bl-stat">
                <span className="bl-stat-ico" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85">
                    <path d="M2 5h8a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H2V5Z" />
                    <path d="M22 5h-8a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h8V5Z" />
                  </svg>
                </span>
                <div><strong>{posts.length}</strong><span className="lbl">Articles</span></div>
              </div>
              <div className="bl-stat">
                <span className="bl-stat-ico" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85">
                    <path d="M12 3l9 4.5-9 4.5-9-4.5L12 3Z" />
                    <path d="M3 12l9 4.5 9-4.5" />
                    <path d="M3 16.5L12 21l9-4.5" />
                  </svg>
                </span>
                <div><strong>{CATEGORIES.length}</strong><span className="lbl">Categories</span></div>
              </div>
              <div className="bl-stat">
                <span className="bl-stat-ico" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85">
                    <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
                    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" />
                    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
                    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
                  </svg>
                </span>
                <div><strong>{totalSubs}</strong><span className="lbl">Subcategories</span></div>
              </div>
            </div>
            <span className="bl-stat-dia r" aria-hidden="true" />
          </div>
        </div>

        {/* 3. EXPLORE BY SUBJECT (4x2 Painted Cards) */}
        <section className="bl-sec" aria-labelledby="subjects-h">
          <div className="bl-container">
            <div className="bl-sec-head"><h2 id="subjects-h">Explore by Subject</h2></div>
            <div className="bl-subjects-grid">
              {CATEGORIES.slice(0, 8).map((c) => {
                const cnt = counts[c.id] ?? 0;
                return (
                  <Link key={c.id} href={`/${c.slug}`} className="bl-subject-card">
                    <div className="bl-subject-pic" style={{ position: "relative" }}>
                      <Image
                        src={SUBJECT_IMAGE[c.slug] ?? "/heritage/subject-jyotish.webp"}
                        alt={`${c.label} — ${c.label_hindi}`}
                        fill
                        sizes="(max-width: 639px) 50vw, 280px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <h3>{c.label}</h3>
                    <p>{c.label_hindi}</p>
                    <span className="bl-subject-count">
                      {cnt > 0 ? `${cnt} Article${cnt === 1 ? "" : "s"}` : "Coming Soon"}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. RECENTLY PUBLISHED */}
        {featured ? (
          <section className="bl-sec" style={{ paddingTop: 12 }} aria-labelledby="recent-h">
            <div className="bl-container">
              <div className="bl-sec-head"><h2 id="recent-h">Recently Published</h2></div>
              {(() => {
                const featImg = resolveFeaturedImage(featured);
                return (
                  <Link
                    href={`/${featured.category}/${featured.subcategory}/${featured.slug}`}
                    className="bl-feat-card"
                  >
                    <div className="bl-feat-img" style={{ position: "relative" }}>
                      {featImg ? (
                        <Image src={featImg.src} alt={featImg.alt} fill sizes="(max-width: 1023px) 100vw, 600px" />
                      ) : null}
                    </div>
                    <div className="bl-feat-body">
                      <span className="bl-kicker">{featured.category} · {featured.subcategory}</span>
                      <h3>{featured.title}</h3>
                      <p>{featured.subtitle}</p>
                      <span className="bl-read-link">Read Article ›</span>
                    </div>
                  </Link>
                );
              })()}

              <div className="bl-art-grid-3">
                {recent.map((p) => {
                  const img = resolveFeaturedImage(p);
                  return (
                    <Link key={p.id} href={`/${p.category}/${p.subcategory}/${p.slug}`} className="bl-art-card">
                      <div className="bl-art-pic" style={{ position: "relative" }}>
                        {img ? <Image src={img.src} alt={img.alt} fill sizes="(max-width: 639px) 100vw, 400px" /> : null}
                      </div>
                      <div className="bl-art-body">
                        <span className="bl-kicker">{p.category}</span>
                        <h3>{p.title}</h3>
                        <p>{p.subtitle}</p>
                        <div className="bl-art-meta">
                          <span>{p.reading_time_minutes ?? 10} min read</span>
                          <span className="bl-read-link">Read ›</span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              <div style={{ textAlign: "center", marginTop: 34 }}>
                <a href="#topical-index" className="bl-btn-parch">
                  <span>Browse the Complete Knowledge Index</span>
                  <span className="bl-btn-arrow" aria-hidden="true">›</span>
                </a>
              </div>
            </div>
          </section>
        ) : null}

        {/* 5. COMPLETE TOPICAL INDEX */}
        <section id="topical-index" className="bl-sec" aria-labelledby="index-h">
          <div className="bl-container">
            <div className="bl-sec-head"><h2 id="index-h">Complete Knowledge Index</h2></div>
            <p className="bl-sec-sub">Direct pathways to every subject guide, subcategory archive, and editorial reference across the VastuCart Blog.</p>
            <div className="bl-index-grid">
              {CATEGORIES.map((c) => {
                const subCounts = subcategoryCounts[c.id] ?? {};
                const totalCat = counts[c.id] ?? 0;
                return (
                  <div key={c.id} className="bl-index-card">
                    <div className="bl-index-head">
                      <span className="bl-idx-ico" aria-hidden="true">✦</span>
                      <Link href={`/${c.slug}`}>{c.label}</Link>
                      <span className="bl-idx-pill">{totalCat > 0 ? totalCat : `${c.subcategories.length} Topics`}</span>
                    </div>
                    <ul className="bl-index-list">
                      {c.subcategories.slice(0, 4).map((s) => (
                        <li key={s.slug}>
                          <Link href={`/${c.slug}/${s.slug}`}>
                            <span>{s.label}</span>
                            <em>{subCounts[s.slug] ? subCounts[s.slug] : "Soon"}</em>
                          </Link>
                        </li>
                      ))}
                      {totalCat > 0 ? (
                        <li>
                          <Link href={`/${c.slug}/complete-guide`}>
                            <span>Complete {c.label} Guide</span>
                            <em>→</em>
                          </Link>
                        </li>
                      ) : null}
                    </ul>
                  </div>
                );
              })}
              <div className="bl-index-card">
                <div className="bl-index-head">
                  <span className="bl-idx-ico" aria-hidden="true">◈</span>
                  <Link href="/authors">Editorial Desk</Link>
                  <span className="bl-idx-pill">Trusted</span>
                </div>
                <ul className="bl-index-list">
                  <li><Link href="/authors"><span>Authors &amp; Review</span><em>→</em></Link></li>
                  <li><Link href="/editorial-standards"><span>Editorial Standards</span><em>→</em></Link></li>
                  <li><Link href="/classical-sources"><span>Classical Sources</span><em>→</em></Link></li>
                  <li><Link href="/glossary"><span>Sanskrit Glossary</span><em>→</em></Link></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      {schemas.map((entity, i) => (
        <script
          key={`ld-home-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entity) }}
        />
      ))}
    </>
  );
}
