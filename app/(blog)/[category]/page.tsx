import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { getPostsByCategory, countPostsBySubcategory } from "@/lib/content";
import { resolveFeaturedImage } from "@/lib/post-images";
import { absoluteUrl, SITE_URL } from "@/lib/utils";
import { buildHubSchemas } from "@/lib/schema";
import {
  buildAlternates,
  buildSocialMetadata,
  metaDescription,
} from "@/lib/seo/social-metadata";
import { getCategoryFAQs } from "@/lib/category-faqs";
import { getCategoryConceptSlugs } from "@/lib/category-concepts";
import "@/styles/heritage-blog.css";
import "@/styles/heritage-tag.css";

interface Params {
  category: string;
}

const CAT_HERO: Record<string, string> = {
  jyotish: "/heritage/hero-jyotish.webp",
  numerology: "/heritage/hero-blog-home.webp",
  tarot: "/heritage/hero-article-surya.webp",
  vastu: "/heritage/hero-graha-bhava.webp",
};

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return {};
  const url = absoluteUrl(`/${cat.slug}`);
  const title = `${cat.label}, ${cat.label_hindi} — VastuCart Blog`;
  const description = metaDescription(cat.description);
  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(url),
    ...buildSocialMetadata({ title, description, url, type: "website" }),
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();
  const posts = getPostsByCategory(cat.slug);
  const subCounts = countPostsBySubcategory(cat.slug);
  const faqs = getCategoryFAQs(cat.slug);
  const now = new Date().toISOString();

  const schemas = buildHubSchemas({
    url: `${SITE_URL}/${cat.slug}`,
    pageType: "CollectionPage",
    name: `${cat.label}, ${cat.label_hindi} Articles`,
    description: cat.description,
    breadcrumb: [{ name: cat.label, url: `/${cat.slug}` }],
    items: posts.map((p, i) => ({
      name: p.title,
      url: `/${p.category}/${p.subcategory}/${p.slug}`,
      description: p.meta?.description,
      position: i + 1,
    })),
    navigation: [
      { name: `${cat.label} Complete Guide`, url: `/${cat.slug}/complete-guide` },
      ...cat.subcategories.map((s) => ({ name: s.label, url: `/${cat.slug}/${s.slug}` })),
    ],
    faq: faqs,
    conceptSlugs: getCategoryConceptSlugs(cat.slug),
    authorSlug: "vastucart-editorial",
    datePublished: now,
    dateModified: now,
  });

  const featured = posts[0];
  const recent = posts.slice(1, 13);

  return (
    <>
      <Header />
      <main className="bl-main">
        <section className="bl-hero" aria-label={`${cat.label} category`}>
          <Image
            src={CAT_HERO[cat.slug] ?? "/heritage/hero-jyotish.webp"}
            alt={`${cat.label} — ${cat.label_hindi}`}
            fill
            priority
            sizes="100vw"
            className="bl-hero-art"
          />
          <div className="bl-hero-scrim" aria-hidden="true" />
          <div className="bl-hero-in">
            <div className="bl-hero-copy">
              <nav className="bl-crumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span className="sep" aria-hidden="true">›</span>
                <span className="cur">{cat.label}</span>
              </nav>
              <h1>
                {cat.label}
                {cat.label_hindi ? <span className="bl-hero-hi">{cat.label_hindi}</span> : null}
              </h1>
              <p className="bl-hero-sub">{cat.description}</p>
              <div className="bl-hero-acts">
                <span className="bl-hero-pill" style={{ marginTop: 0 }}>
                  {posts.length} Article{posts.length === 1 ? "" : "s"}
                </span>
                {posts.length > 0 ? (
                  <Link href={`/${cat.slug}/complete-guide`} className="bl-btn-ox">
                    <span>Complete {cat.label} Guide</span>
                    <span className="bl-btn-arrow" aria-hidden="true">›</span>
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        <div className="bl-hero-arch" aria-hidden="true" />

        <section className="bl-sec" style={{ paddingTop: 26 }}>
          <div className="bl-container">
            <div className="bl-sec-head">
              <h2>Explore {cat.label} Subcategories</h2>
            </div>
            <div className="bl-index-grid">
              {cat.subcategories.map((s) => (
                <Link
                  key={s.slug}
                  href={`/${cat.slug}/${s.slug}`}
                  className="bl-index-card"
                  style={{ textDecoration: "none", display: "block" }}
                >
                  <div className="bl-index-head" style={{ borderBottom: 0, marginBottom: 4, paddingBottom: 0 }}>
                    <span className="bl-idx-ico" aria-hidden="true">✦</span>
                    <span style={{ flex: 1, fontFamily: "var(--vc-font-serif)", fontSize: 21, fontWeight: 700, color: "#4e0f13" }}>
                      {s.label}
                    </span>
                    <span className="bl-idx-pill">{subCounts[s.slug] ?? 0}</span>
                  </div>
                  <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.5, color: "#4d3d36" }}>
                    {s.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {featured ? (
          <section className="bl-sec" style={{ paddingTop: 12 }}>
            <div className="bl-container">
              <div className="bl-sec-head"><h2>Featured Article</h2></div>
              {(() => {
                const img = resolveFeaturedImage(featured);
                return (
                  <Link href={`/${featured.category}/${featured.subcategory}/${featured.slug}`} className="bl-feat-card">
                    <div className="bl-feat-img" style={{ position: "relative" }}>
                      {img ? <Image src={img.src} alt={img.alt} fill sizes="(max-width: 1023px) 100vw, 600px" /> : null}
                    </div>
                    <div className="bl-feat-body">
                      <span className="bl-kicker">{cat.label} · {featured.subcategory}</span>
                      <h3>{featured.title}</h3>
                      <p>{featured.subtitle}</p>
                      <span className="bl-read-link">Read Article ›</span>
                    </div>
                  </Link>
                );
              })()}
            </div>
          </section>
        ) : null}

        {recent.length > 0 ? (
          <section className="bl-sec" style={{ paddingTop: 12 }}>
            <div className="bl-container">
              <div className="bl-sec-head"><h2>Latest {cat.label} Guides</h2></div>
              <div className="vc-tg-list">
                {recent.map((p) => {
                  const img = resolveFeaturedImage(p);
                  return (
                    <Link key={p.id} href={`/${p.category}/${p.subcategory}/${p.slug}`} className="vc-tg-row">
                      <div className="vc-tg-row-pic">
                        {img ? <Image src={img.src} alt={img.alt} fill sizes="(max-width: 639px) 100vw, 148px" /> : null}
                      </div>
                      <span className={`vc-tg-badge${p.category === "numerology" ? " is-num" : ""}`}>
                        {cat.label}
                      </span>
                      <div>
                        <span className="vc-tg-row-title">{p.title}</span>
                        {p.subtitle ? <p className="vc-tg-row-desc">{p.subtitle}</p> : null}
                      </div>
                      <span className="vc-tg-row-arr" aria-hidden="true">›</span>
                    </Link>
                  );
                })}
              </div>
              {posts.length > 13 ? (
                <div style={{ textAlign: "center", marginTop: 32 }}>
                  <Link href={`/${cat.slug}/complete-guide`} className="bl-btn-ox">
                    <span>View all {posts.length} {cat.label} articles</span>
                    <span className="bl-btn-arrow" aria-hidden="true">›</span>
                  </Link>
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        {faqs.length > 0 ? (
          <section id="faq" className="bl-sec" style={{ paddingTop: 12, paddingBottom: 60 }}>
            <div className="bl-container">
              <div className="bl-sec-head"><h2>{cat.label}, Answered</h2></div>
              <div className="bl-faq-list">
                {faqs.map((item, idx) => (
                  <details key={idx} className="bl-faq-item" open={idx === 0}>
                    <summary className="bl-faq-q" style={{ listStyle: "none" }}>
                      <span>{idx + 1}. {item.q}</span>
                      <span className="bl-faq-chev" aria-hidden="true">⌄</span>
                    </summary>
                    <div className="bl-faq-a">{item.a}</div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
      {schemas.map((entity, i) => (
        <script
          key={`ld-cat-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entity) }}
        />
      ))}
    </>
  );
}
