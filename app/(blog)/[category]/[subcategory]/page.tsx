import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CATEGORIES, getCategory, getSubcategory } from "@/lib/categories";
import { getPostsBySubcategory } from "@/lib/content";
import { resolveFeaturedImage } from "@/lib/post-images";
import { absoluteUrl, SITE_URL } from "@/lib/utils";
import { buildHubSchemas } from "@/lib/schema";
import { getSubcategoryConceptSlugs } from "@/lib/category-concepts";
import {
  buildAlternates,
  buildSocialMetadata,
  metaDescription,
} from "@/lib/seo/social-metadata";
import "@/styles/heritage-blog.css";
import "@/styles/heritage-tag.css";

interface Params {
  category: string;
  subcategory: string;
}

export function generateStaticParams() {
  return CATEGORIES.flatMap((c) =>
    c.subcategories.map((s) => ({ category: c.slug, subcategory: s.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category, subcategory } = await params;
  const cat = getCategory(category);
  const sub = getSubcategory(category, subcategory);
  if (!cat || !sub) return {};
  const url = absoluteUrl(`/${cat.slug}/${sub.slug}`);
  const title = `${sub.label}, ${cat.label} — VastuCart Blog`;
  const description = metaDescription(sub.description);
  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(url),
    ...buildSocialMetadata({ title, description, url, type: "website" }),
  };
}

export default async function SubcategoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { category, subcategory } = await params;
  const cat = getCategory(category);
  const sub = getSubcategory(category, subcategory);
  if (!cat || !sub) notFound();
  const posts = getPostsBySubcategory(cat.slug, sub.slug);
  const now = new Date().toISOString();

  const schemas = buildHubSchemas({
    url: `${SITE_URL}/${cat.slug}/${sub.slug}`,
    pageType: "CollectionPage",
    name: `${sub.label}, ${cat.label} Articles`,
    description: sub.description,
    breadcrumb: [
      { name: cat.label, url: `/${cat.slug}` },
      { name: sub.label, url: `/${cat.slug}/${sub.slug}` },
    ],
    items: posts.map((p, i) => ({
      name: p.title,
      url: `/${p.category}/${p.subcategory}/${p.slug}`,
      description: p.meta?.description,
      position: i + 1,
    })),
    navigation: cat.subcategories.map((s) => ({
      name: s.label,
      url: `/${cat.slug}/${s.slug}`,
    })),
    conceptSlugs: getSubcategoryConceptSlugs(cat.slug, sub.slug),
    authorSlug: "vastucart-editorial",
    datePublished: now,
    dateModified: now,
  });

  return (
    <>
      <Header />
      <main className="bl-main">
        <section className="bl-hero" aria-label={sub.label}>
          <Image
            src="/heritage/hero-graha-bhava.webp"
            alt={`${sub.label} — ${cat.label}`}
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
                <Link href={`/${cat.slug}`}>{cat.label}</Link>
                <span className="sep" aria-hidden="true">›</span>
                <span className="cur">{sub.label}</span>
              </nav>
              <h1>
                {sub.label}
                {sub.label_hindi ? <span className="bl-hero-hi">{sub.label_hindi}</span> : null}
              </h1>
              <p className="bl-hero-sub">{sub.description}</p>
              <span className="bl-hero-pill">
                {posts.length} Article{posts.length === 1 ? "" : "s"}
              </span>
            </div>
          </div>
        </section>

        <div className="bl-hero-arch" aria-hidden="true" />

        <section className="bl-sec" style={{ paddingTop: 26, paddingBottom: 60 }}>
          <div className="bl-container">
            <div className="bl-sec-head">
              <h2>All Articles in {sub.label}</h2>
            </div>
            {posts.length === 0 ? (
              <div style={{ padding: "36px 20px", textAlign: "center", borderRadius: 16, background: "linear-gradient(180deg, var(--card-cream) 0%, var(--card-parchment) 100%)", border: "1px solid rgba(176,141,87,0.5)" }}>
                <p style={{ margin: "0 0 16px", color: "#4d3d36" }}>
                  Articles for <strong>{sub.label}</strong> are being prepared by the VastuCart Editorial Desk.
                </p>
                <Link href={`/${cat.slug}`} className="bl-btn-parch">
                  <span>Back to {cat.label}</span>
                </Link>
              </div>
            ) : (
              <div className="vc-tg-list">
                {posts.map((p) => {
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
            )}

            <div style={{ textAlign: "center", marginTop: 36 }}>
              <Link href={`/${cat.slug}/complete-guide`} className="bl-btn-ox">
                <span>Read the Complete {cat.label} Guide</span>
                <span className="bl-btn-arrow" aria-hidden="true">›</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      {schemas.map((entity, i) => (
        <script
          key={`ld-sub-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entity) }}
        />
      ))}
    </>
  );
}
