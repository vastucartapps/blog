import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getCategory } from "@/lib/categories";
import { AUTHORS, getAuthor } from "@/lib/authors";
import { getPublishedPosts } from "@/lib/content";
import { resolveFeaturedImage } from "@/lib/post-images";
import { absoluteUrl, SITE_URL } from "@/lib/utils";
import { authorUrl } from "@/lib/internal-links";
import {
  buildPersonSchema,
  buildProfilePageSchema,
} from "@/lib/schema";
import { buildAlternates, buildSocialMetadata, metaDescription } from "@/lib/seo/social-metadata";
import "@/styles/heritage-authors.css";
import "@/styles/heritage-tag.css";

interface Params {
  slug: string;
}

export function generateStaticParams() {
  return Object.keys(AUTHORS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthor(slug);
  if (!author) return {};
  const url = absoluteUrl(authorUrl(slug));
  const title = `${author.name}, ${author.title}`;
  const description = metaDescription(author.bio);
  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(url),
    ...buildSocialMetadata({
      title,
      description,
      url,
      type: "profile",
      imageUrl: author.avatar_url,
    }),
  };
}

export default async function AuthorPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const author = getAuthor(slug);
  if (!author) notFound();

  const posts = getPublishedPosts().filter((p) => p.author_id === slug);

  // Canonical Person + ProfilePage per public/00-shared-contracts.md §2.2.
  // Both use the contract @id strings so sister subdomains can reference
  // them verbatim without redefinition.
  const personSchema = buildPersonSchema(slug);
  const profileSchema = buildProfilePageSchema(slug);
  const schemas = [personSchema, profileSchema].filter(
    (s): s is NonNullable<typeof s> => s !== null
  );

  return (
    <>
      <Header />
      <main className="vc-au-page">
        <section className="vc-au-hero" aria-label={author.name}>
          <Image
            src="/heritage/hero-blog-home.webp"
            alt=""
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
                <Link href="/authors">Authors</Link>
                <span aria-hidden="true">›</span>
                <span>{author.name}</span>
              </nav>
              <h1 className="vc-au-title">{author.name}</h1>
              <p className="vc-au-sub" style={{ marginTop: 14 }}>{author.title}</p>
            </div>
          </div>
        </section>

        <div className="vc-au-body">
          <div className="vc-au-container">
            <div className="vc-au-card">
              <div className="vc-au-logo-ring">
                <Image
                  src="/heritage/vastucart-logo-heritage.svg"
                  alt="VastuCart Heritage Logo"
                  width={112}
                  height={112}
                />
              </div>
              <div className="vc-au-card-body">
                <p className="vc-au-bio">{author.bio}</p>
                <div className="vc-au-meta">
                  <span><strong>{posts.length}</strong> published articles</span>
                  <span><strong>{author.categories.length}</strong> categories</span>
                  <span>Based in <strong>{author.location}</strong></span>
                </div>
              </div>
            </div>

            <div className="vc-au-sec-head" style={{ marginTop: 44 }}>
              <h2>Specialisations</h2>
            </div>
            <div className="vc-au-tags">
              {author.specialization.map((s) => (
                <span key={s} className="vc-au-pill">{s}</span>
              ))}
            </div>

            <div className="vc-au-sec-head" style={{ marginTop: 44 }}>
              <h2>{posts.length} published {posts.length === 1 ? "article" : "articles"}</h2>
            </div>
            <div className="vc-tg-list">
              {posts.map((p) => {
                const img = resolveFeaturedImage(p);
                return (
                  <Link key={p.id} href={`/${p.category}/${p.subcategory}/${p.slug}`} className="vc-tg-row">
                    <div className="vc-tg-row-pic">
                      {img ? <Image src={img.src} alt={img.alt} fill sizes="(max-width: 639px) 100vw, 148px" /> : null}
                    </div>
                    <span className={`vc-tg-badge${p.category === "numerology" ? " is-num" : ""}`}>
                      {getCategory(p.category)?.label ?? p.category}
                    </span>
                    <div>
                      <h3 className="vc-tg-row-title">{p.title}</h3>
                      {p.subtitle ? <p className="vc-tg-row-desc">{p.subtitle}</p> : null}
                    </div>
                    <span className="vc-tg-row-arr" aria-hidden="true">›</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      {schemas.map((entity, i) => (
        <script
          key={`ld-author-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entity) }}
        />
      ))}
    </>
  );
}
