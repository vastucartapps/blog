import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BlockRenderer } from "@/components/post/BlockRenderer";
import { ArticleTocClient } from "@/components/post/ArticleTocClient";
import { SidebarAdsWidget } from "@/components/post/SidebarAdsWidget";
import { getCategory, getSubcategory } from "@/lib/categories";
import { getPostBySlug, getPublishedPosts } from "@/lib/content";
import { resolveFeaturedImage } from "@/lib/post-images";
import { absoluteUrl } from "@/lib/utils";
import { buildPostSchema } from "@/lib/schema-builder";
import { slugifyTag } from "@/lib/internal-links";
import {
  buildAlternates,
  buildSocialMetadata,
  metaDescription,
} from "@/lib/seo/social-metadata";
import "@/styles/heritage-blog.css";
import "@/styles/heritage-article.css";

interface Params {
  category: string;
  subcategory: string;
  slug: string;
}

const REVIEW_PANEL = "VastuCart Jyotish Review Panel";

export function generateStaticParams() {
  return getPublishedPosts().map((p) => ({
    category: p.category,
    subcategory: p.subcategory,
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const url = absoluteUrl(`/${post.category}/${post.subcategory}/${post.slug}`);
  const description = metaDescription(post.meta.description);
  const socialDescription = metaDescription(
    post.meta.og_description ?? post.meta.description,
  );
  return {
    title: { absolute: post.meta.title },
    description,
    keywords: post.meta.keywords,
    alternates: {
      ...buildAlternates(url),
      types: {
        "application/rss+xml": `${absoluteUrl("/feed.xml")}`,
        "application/feed+json": `${absoluteUrl("/feed.json")}`,
      },
    },
    ...buildSocialMetadata({
      title: post.meta.og_title ?? post.meta.title,
      description: socialDescription,
      url,
      type: "article",
      imageUrl: post.meta.og_image,
      article: {
        publishedTime: post.published_at,
        modifiedTime: post.updated_at,
        authors: [absoluteUrl(`/authors/${post.author_id}`)],
        section: post.category,
        tags: post.tags,
      },
    }),
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const cat = getCategory(post.category);
  const sub = getSubcategory(post.category, post.subcategory);
  if (!cat || !sub) notFound();

  const schemas = buildPostSchema(post);
  const seenIds = new Set<string>();
  const dedupedSchemas = schemas.filter((s) => {
    const id = (s["@id"] ?? `${s["@type"]}:${s.name ?? ""}`) as string;
    if (seenIds.has(id)) return false;
    seenIds.add(id);
    return true;
  });

  const featured = resolveFeaturedImage(post);
  const heroManifest = post.image_manifest?.[0];
  const featuredHeroSrc = heroManifest?.filename
    ? `/posts/${post.slug}/${heroManifest.filename}`
    : featured?.src ?? null;

  const related = getPublishedPosts()
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 4);

  const headings = post.content
    .map((b, idx) => {
      const rec = b as { heading?: string; question?: string; type?: string };
      const label = rec.heading || rec.question;
      return label && rec.type !== "divider" ? { id: `sec-${idx}`, label } : null;
    })
    .filter(Boolean) as { id: string; label: string }[];

  const updatedLabel = post.updated_at
    ? new Date(post.updated_at).toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric",
      })
    : "2026";

  return (
    <>
      <Header />
      <main className="bl-main">
        <article>
          {/* 1. Deep Oxblood Regal Article Hero */}
          <section className="ba-hero" aria-label={post.title}>
            <Image
              src="/heritage/hero-article-surya.webp"
              alt={post.title}
              fill
              priority
              sizes="100vw"
              className="ba-hero-art"
            />
            <div className="ba-hero-scrim" aria-hidden="true" />
            <div className="ba-hero-in">
              <div className="ba-hero-copy">
                <nav aria-label="Breadcrumb" className="bl-crumb">
                  <Link href="/">Home</Link>
                  <span className="sep" aria-hidden="true">›</span>
                  <Link href={`/${cat.slug}`}>{cat.label}</Link>
                  <span className="sep" aria-hidden="true">›</span>
                  <Link href={`/${cat.slug}/${sub.slug}`}>{sub.label}</Link>
                  <span className="sep" aria-hidden="true">›</span>
                  <span className="cur">{post.title}</span>
                </nav>
                <span className="ba-cat-pill">{cat.label}</span>
                <h1 dangerouslySetInnerHTML={{ __html: post.hero?.title_html ?? post.title }} />
                <div className="ba-hero-orn" aria-hidden="true" />
                <p className="ba-hero-sub">{post.subtitle || post.hero?.description}</p>
                <div className="ba-meta-strip">
                  <div className="ba-meta-item">
                    <span>{post.reading_time_minutes ?? 12} min read</span>
                  </div>
                  {post.category === "jyotish" ? (
                    <div className="ba-meta-item">
                      <div>
                        <span className="s">Reviewed by</span>
                        <strong>{REVIEW_PANEL}</strong>
                      </div>
                    </div>
                  ) : null}
                  <div className="ba-meta-item">
                    <div>
                      <span className="s">By</span>
                      <strong>VastuCart Editorial</strong>
                    </div>
                  </div>
                  <div className="ba-meta-item">
                    <div>
                      <span className="s">Updated</span>
                      <strong>{updatedLabel}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="bl-hero-arch" aria-hidden="true" />

          {/* 2. Tag Strip */}
          {post.tags && post.tags.length > 0 ? (
            <nav className="ba-tags-bar" aria-label="Article tags">
              {post.tags.slice(0, 6).map((t) => (
                <Link key={t} href={`/tag/${slugifyTag(t)}`} className="ba-tag-pill">
                  {t}
                </Link>
              ))}
            </nav>
          ) : null}

          {/* 3. 3-Column Heritage Reading Shell */}
          <div className="ba-shell">
            {/* Left Rail — Live ScrollSpy Table of Contents */}
            <ArticleTocClient headings={headings.slice(0, 14)} />

            {/* Center Article Column — every block lives in its own solid parchment card */}
            <div id="article-content" className="ba-article">
              <div id="article-top" className="ba-in-brief">
                <div className="ba-in-brief-lbl"><span>In Brief</span></div>
                <p>{post.hero?.description || post.subtitle}</p>
              </div>

              {featuredHeroSrc ? (
                <figure className="ba-figure" style={{ marginTop: 0 }}>
                  <Image
                    src={featuredHeroSrc}
                    alt={heroManifest?.alt ?? post.title}
                    width={1200}
                    height={630}
                    style={{ width: "100%", height: "auto", borderRadius: 10 }}
                  />
                  {heroManifest?.caption ? (
                    <figcaption>{heroManifest.caption}</figcaption>
                  ) : null}
                </figure>
              ) : null}

              <BlockRenderer
                blocks={post.content}
                category={post.category}
                subcategory={post.subcategory}
                slug={post.slug}
                author_id={post.author_id}
                planet_id={(post as { planet_id?: string }).planet_id}
                ruling_planet={(post as { ruling_planet?: string }).ruling_planet}
                number={(post as { number?: number }).number}
                lagna_id={(post as { lagna_id?: string }).lagna_id}
              />

              <div className="ba-author-card">
                <div className="ba-author-mono">
                  <Image
                    src="/heritage/vastucart-logo-heritage.svg"
                    alt="VastuCart Heritage Logo"
                    width={52}
                    height={52}
                  />
                </div>
                <div>
                  <span className="bl-kicker" style={{ marginBottom: 2 }}>
                    Written &amp; Fact-Checked By
                  </span>
                  <h3>VastuCart Editorial</h3>
                  <p>
                    Researched from primary classical Sanskrit treatises
                    {post.category === "jyotish" ? (
                      <> and reviewed by the <strong>{REVIEW_PANEL}</strong></>
                    ) : null}
                    .
                  </p>
                </div>
              </div>
            </div>

            {/* Right Rail */}
            <aside className="ba-rail" aria-label="Article highlights">
              <div className="ba-rail-card">
                <div className="ba-rail-head"><h3>At a Glance</h3></div>
                <div className="ba-glance-list">
                  <div className="ba-glance-item">
                    <span className="ba-glance-ico" aria-hidden="true">✦</span>
                    <div><strong>Category</strong><span>{cat.label} · {sub.label}</span></div>
                  </div>
                  <div className="ba-glance-item">
                    <span className="ba-glance-ico" aria-hidden="true">◷</span>
                    <div><strong>Read Time</strong><span>{post.reading_time_minutes ?? 12} minutes</span></div>
                  </div>
                  <div className="ba-glance-item">
                    <span className="ba-glance-ico" aria-hidden="true">✓</span>
                    <div><strong>{post.category === "jyotish" ? "Reviewed by" : "Written by"}</strong><span>{post.category === "jyotish" ? REVIEW_PANEL : "VastuCart Editorial"}</span></div>
                  </div>
                </div>
              </div>

              <SidebarAdsWidget category={post.category} />

              {related.length > 0 ? (
                <div className="ba-rail-card">
                  <div className="ba-rail-head"><h3>Related Articles</h3></div>
                  <div className="ba-rail-stack">
                    {related.map((r) => {
                      const rImg = resolveFeaturedImage(r);
                      return (
                        <Link
                          key={r.id}
                          href={`/${r.category}/${r.subcategory}/${r.slug}`}
                          className="ba-rail-post"
                        >
                          <div className="ba-rail-post-pic">
                            <Image
                              src={rImg ? rImg.src : "/heritage/hero-article-surya.webp"}
                              alt={rImg ? rImg.alt : r.title}
                              fill
                              sizes="(max-width: 1023px) 100vw, 280px"
                            />
                          </div>
                          <div className="ba-rail-post-body">
                            <span className="ba-rail-post-cat">
                              {r.category.charAt(0).toUpperCase() + r.category.slice(1)}
                            </span>
                            <strong>{r.title}</strong>
                            <span className="ba-rail-post-meta">Read Guide →</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </aside>
          </div>

          <div className="ba-foot-nav">
            <Link href={`/${cat.slug}/${sub.slug}`} className="bl-btn-parch">
              <span className="bl-btn-arrow-l" aria-hidden="true">←</span>
              <span>Back to {sub.label}</span>
            </Link>
            <Link href={`/${cat.slug}/complete-guide`} className="bl-btn-ox">
              <span>Read the Complete {cat.label} Guide</span>
              <span className="bl-btn-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      </main>
      <Footer />
      {dedupedSchemas.map((entity, i) => (
        <script
          key={`ld-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entity) }}
        />
      ))}
    </>
  );
}
