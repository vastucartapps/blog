import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getPublishedPosts } from "@/lib/content";
import { resolveFeaturedImage } from "@/lib/post-images";
import { slugifyTag, tagUrl } from "@/lib/internal-links";
import { tagIndex } from "@/lib/site-pages";
import { absoluteUrl, SITE_URL } from "@/lib/utils";
import { BLOG_WEBSITE_REF } from "@/lib/schema/constants";
import {
  buildAlternates,
  buildSocialMetadata,
  metaDescription,
} from "@/lib/seo/social-metadata";
import "@/styles/heritage-tag.css";

interface Params {
  slug: string;
}

const RELATED_TOPICS = [
  { label: "Jyotish", href: "/jyotish", img: "/heritage/subject-jyotish.webp" },
  { label: "Graha in Bhava", href: "/jyotish/graha-in-bhava", img: "/heritage/hero-graha-bhava.webp" },
  { label: "Numerology", href: "/numerology", img: "/heritage/subject-numerology.webp" },
  { label: "Sanskrit Glossary", href: "/glossary", img: "/heritage/hero-article-surya.webp" },
  { label: "Classical Sources", href: "/classical-sources", img: "/heritage/hero-jyotish.webp" },
];

const PLANET_MEDALLIONS: Record<string, string> = {
  surya: "/heritage/planets/surya-sun-medallion.webp",
  chandra: "/heritage/planets/chandra-moon-medallion.webp",
  mangal: "/heritage/planets/mangal-mars-medallion.webp",
  budha: "/heritage/planets/budha-mercury-medallion.webp",
  guru: "/heritage/planets/guru-jupiter-medallion.webp",
  shukra: "/heritage/planets/shukra-venus-medallion.webp",
  shani: "/heritage/planets/shani-saturn-medallion.webp",
  rahu: "/heritage/planets/rahu-north-node-medallion.webp",
  ketu: "/heritage/planets/ketu-south-node-medallion.webp",
};

function medallionForSlug(postSlug: string): string | null {
  const prefix = postSlug.split("-")[0]?.toLowerCase() ?? "";
  return PLANET_MEDALLIONS[prefix] ?? null;
}

export function generateStaticParams() {
  return Array.from(tagIndex().keys()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const info = tagIndex().get(slug);
  if (!info) return {};
  const url = absoluteUrl(tagUrl(info.label));
  const title = `${info.label} — VastuCart Blog`;
  const description = metaDescription(
    `${info.count} long-form articles tagged "${info.label}" on the VastuCart Blog. Vedic astrology, numerology, tarot, vastu, gemstones, rudraksha and puja vidhi.`,
  );
  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(url),
    ...buildSocialMetadata({
      title,
      description,
      url,
      type: "website",
    }),
  };
}

export default async function TagPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const info = tagIndex().get(slug);
  if (!info) notFound();

  const matching = getPublishedPosts().filter((p) =>
    (p.tags ?? []).some((t) => slugifyTag(t) === slug),
  );
  const url = absoluteUrl(tagUrl(info.label));

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    url,
    name: `${info.label} — articles on the VastuCart Blog`,
    isPartOf: BLOG_WEBSITE_REF,
    numberOfItems: matching.length,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: matching.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(`/${p.category}/${p.subcategory}/${p.slug}`),
        name: p.title,
      })),
    },
  };

  return (
    <>
      <Header />
      <main className="vc-tg-page">
        <section className="vc-tg-hero" aria-label={`Articles tagged ${info.label}`}>
          <Image
            src="/heritage/hero-jyotish.webp"
            alt={`Articles tagged ${info.label} — classical Vedic solar disc, open manuscript, and brass armillary sphere`}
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
                <span>Tag</span>
                <span aria-hidden="true">›</span>
                <span>{info.label}</span>
              </nav>
              <h1 className="vc-tg-title">
                <em>{info.label}</em>
              </h1>
              <div className="vc-tg-lotus" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2c1.8 3.2 2.5 5.8 2.5 8 0 1.4-.4 2.5-1 3.3 1.4-.6 2.8-1.7 4-3.3.3 2.7-.2 5-1.5 6.8-.9 1.3-2.2 2.2-4 2.7-1.8-.5-3.1-1.4-4-2.7-1.3-1.8-1.8-4.1-1.5-6.8 1.2 1.6 2.6 2.7 4 3.3-.6-.8-1-1.9-1-3.3 0-2.2.7-4.8 2.5-8Z" />
                </svg>
              </div>
              <p className="vc-tg-sub">
                A curated collection of articles exploring{" "}
                <strong>{info.label}</strong> across Vedic astrology, numerology,
                remedies, and classical Indian traditions.
              </p>
            </div>
          </div>
        </section>

        <div className="vc-tg-body">
          <div className="vc-tg-container">
            <div className="vc-tg-count-row">
              <div className="vc-tg-count-pill">
                <span className="vc-tg-count-ico" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 5h8a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H2V5Z" />
                    <path d="M22 5h-8a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h8V5Z" />
                  </svg>
                </span>
                <span>
                  <strong>
                    {matching.length} article{matching.length === 1 ? "" : "s"}
                  </strong>{" "}
                  tagged <strong>{info.label}</strong> across the journal
                </span>
              </div>
            </div>

            <div className="vc-tg-list">
              {matching.map((p) => {
                const featured = resolveFeaturedImage(p);
                const medallion = medallionForSlug(p.slug);
                const thumbSrc = medallion ?? featured?.src ?? null;
                const thumbAlt = featured?.alt ?? p.title;
                const isNum = p.category === "numerology";
                const catLabel =
                  p.category.charAt(0).toUpperCase() + p.category.slice(1);
                return (
                  <Link
                    key={p.id}
                    href={`/${p.category}/${p.subcategory}/${p.slug}`}
                    className="vc-tg-row"
                  >
                    <div className={`vc-tg-row-pic${medallion ? " is-medallion" : ""}`}>
                      {thumbSrc ? (
                        <Image
                          src={thumbSrc}
                          alt={thumbAlt}
                          fill
                          sizes="(max-width: 639px) 100vw, 148px"
                        />
                      ) : null}
                    </div>
                    <span className={`vc-tg-badge${isNum ? " is-num" : ""}`}>
                      {catLabel}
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

            <div className="vc-tg-sec-head">
              <h2>Explore Related Topics</h2>
            </div>
            <div className="vc-tg-topics">
              {RELATED_TOPICS.map((t) => (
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

            <nav className="vc-tg-foot-nav" aria-label="Collection navigation">
              <Link href="/jyotish" className="vc-tg-btn-parch">
                ← Back to Jyotish
              </Link>
              <Link href="/jyotish/complete-guide" className="vc-tg-btn-ox">
                Read the Complete Jyotish Guide →
              </Link>
            </nav>
          </div>
        </div>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <link rel="canonical" href={url} />
      <meta name="robots" content="index, follow" />
      <meta property="og:site_name" content="VastuCart Blog" />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={`${info.label} — VastuCart Blog`} />
      <meta name="x-blog" content={SITE_URL} />
    </>
  );
}
