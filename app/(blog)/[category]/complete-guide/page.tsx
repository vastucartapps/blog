import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  CompleteGuideClient,
  type GuideSubcategorySection,
} from "@/components/hub/CompleteGuideClient";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { getPostsByCategory } from "@/lib/content";
import { resolveFeaturedImage } from "@/lib/post-images";
import { SITE_URL } from "@/lib/utils";
import { buildPillarSchemas } from "@/lib/schema";
import {
  buildAlternates,
  buildSocialMetadata,
  metaDescription,
} from "@/lib/seo/social-metadata";
import "@/styles/heritage-complete-guide.css";

interface Params {
  category: string;
}

const PLANET_LABELS: Record<string, string> = {
  surya: "Surya",
  chandra: "Chandra",
  mangal: "Mangal",
  budha: "Budha",
  guru: "Guru",
  shukra: "Shukra",
  shani: "Shani",
  rahu: "Rahu",
  ketu: "Ketu",
};

const LAGNA_LABELS: Record<string, string> = {
  mesha: "Mesha Lagna",
  vrishabha: "Vrishabha Lagna",
  mithuna: "Mithuna Lagna",
  karka: "Karka Lagna",
  simha: "Simha Lagna",
  kanya: "Kanya Lagna",
  tula: "Tula Lagna",
  vrishchika: "Vrishchika Lagna",
  dhanu: "Dhanu Lagna",
  makara: "Makara Lagna",
  kumbha: "Kumbha Lagna",
  meena: "Meena Lagna",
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
  const url = `${SITE_URL}/${cat.slug}/complete-guide`;
  const title = `${cat.label} Complete Guide — VastuCart Blog`;
  const description = metaDescription(
    `The complete ${cat.label.toLowerCase()} guide: every article in the VastuCart Blog ${cat.label.toLowerCase()} cluster, organised by topic.`,
  );
  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(url),
    ...buildSocialMetadata({
      title,
      description,
      url,
      type: "article",
    }),
  };
}

export default async function CategoryPillarPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();

  const posts = getPostsByCategory(cat.slug);
  const authorSlug = "vastucart-editorial";
  const now = new Date().toISOString();

  const descriptionCount =
    cat.description.split(/\s+/).filter(Boolean).length +
    cat.subcategories
      .map((s) => s.description.split(/\s+/).filter(Boolean).length)
      .reduce((a, b) => a + b, 0);
  const wordCount = descriptionCount + posts.length * 12;

  const parts = posts.map((p) => ({
    name: p.title,
    url: `/${p.category}/${p.subcategory}/${p.slug}`,
    description: p.meta?.description ?? p.subtitle,
    level: "Intermediate" as const,
  }));

  const schemas = buildPillarSchemas({
    category: cat.slug,
    categoryLabel: cat.label,
    name: `${cat.label} Complete Guide`,
    headline: `${cat.label} Complete Guide, ${cat.label_hindi}`,
    description: `The complete ${cat.label.toLowerCase()} guide from VastuCart Blog: every article organised by topic with links to the deeper cluster.`,
    wordCount,
    authorSlug,
    datePublished: now,
    dateModified: now,
    parts,
    breadcrumb: [
      { name: cat.label, url: `/${cat.slug}` },
      { name: "Complete Guide", url: `/${cat.slug}/complete-guide` },
    ],
  });

  const sections: GuideSubcategorySection[] = cat.subcategories
    .map((sub) => {
      const subPosts = posts.filter((p) => p.subcategory === sub.slug);
      return {
        slug: sub.slug,
        label: sub.label,
        description: sub.description,
        href: `/${cat.slug}/${sub.slug}`,
        posts: subPosts.map((p) => {
          const featured = resolveFeaturedImage(p);
          const planetKey = p.planet_id?.toLowerCase() || undefined;
          const lagnaKey = p.lagna_id?.toLowerCase() || undefined;
          return {
            id: p.id,
            title: p.title,
            subtitle: p.subtitle ?? "",
            href: `/${p.category}/${p.subcategory}/${p.slug}`,
            imageSrc: featured?.src ?? null,
            imageAlt: featured?.alt ?? p.title,
            readingTimeMinutes: p.reading_time_minutes ?? 10,
            planetId: planetKey,
            planetLabel: planetKey ? (PLANET_LABELS[planetKey] ?? planetKey) : undefined,
            houseNumber: p.house_number ?? undefined,
            lagnaLabel: lagnaKey ? (LAGNA_LABELS[lagnaKey] ?? lagnaKey) : undefined,
          };
        }),
      };
    })
    .filter((s) => s.posts.length > 0);

  return (
    <>
      <Header />
      <main className="vc-cg-page">
        <section className="vc-cg-hero" aria-label={`${cat.label} Complete Guide`}>
          <Image
            src="/heritage/hero-jyotish.webp"
            alt={`${cat.label} Complete Guide — classical Vedic armillary sphere, sacred texts, and zodiac disc`}
            fill
            priority
            sizes="100vw"
            className="vc-cg-hero-art"
          />
          <div className="vc-cg-hero-scrim" aria-hidden="true" />
          <div className="vc-cg-hero-in">
            <div className="vc-cg-hero-copy">
              <nav aria-label="Breadcrumb" className="vc-cg-crumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">›</span>
                <Link href={`/${cat.slug}`}>{cat.label}</Link>
                <span aria-hidden="true">›</span>
                <span className="cur">Complete Guide</span>
              </nav>

              <h1 className="vc-cg-title">
                {cat.label}
                {cat.label_hindi ? (
                  <>
                    <span className="vc-cg-slash" aria-hidden="true">/</span>
                    <span className="vc-cg-hi">{cat.label_hindi}</span>
                  </>
                ) : null}
                <span className="sr-only"> Complete Guide</span>
              </h1>

              <div className="vc-cg-lotus-line" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2c1.8 3.2 2.5 5.8 2.5 8 0 1.4-.4 2.5-1 3.3 1.4-.6 2.8-1.7 4-3.3.3 2.7-.2 5-1.5 6.8-.9 1.3-2.2 2.2-4 2.7-1.8-.5-3.1-1.4-4-2.7-1.3-1.8-1.8-4.1-1.5-6.8 1.2 1.6 2.6 2.7 4 3.3-.6-.8-1-1.9-1-3.3 0-2.2.7-4.8 2.5-8Z" />
                </svg>
              </div>

              <div className="vc-cg-kicker" aria-hidden="true">The Complete Guide</div>
              <p className="vc-cg-sub">{cat.description}</p>

              <div className="vc-cg-pill">
                <span className="vc-cg-pill-ico" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 5h8a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H2V5Z" />
                    <path d="M22 5h-8a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h8V5Z" />
                  </svg>
                </span>
                <span>
                  <strong>{posts.length} articles</strong> across {cat.subcategories.length} subcategories
                </span>
              </div>
            </div>
          </div>
        </section>

        <div className="vc-cg-arch" aria-hidden="true" />

        <CompleteGuideClient
          categorySlug={cat.slug}
          categoryLabel={cat.label}
          sections={sections}
        />
      </main>
      <Footer />
      {schemas.map((entity, i) => (
        <script
          key={`ld-pillar-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entity) }}
        />
      ))}
    </>
  );
}
