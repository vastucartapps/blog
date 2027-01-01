import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SITE_URL } from "@/lib/utils";
import { GLOSSARY_TERMS } from "@/lib/glossary-terms";
import { buildDefinedTermSchemas, buildHubSchemas } from "@/lib/schema";
import {
  buildAlternates,
  buildSocialMetadata,
  metaDescription,
} from "@/lib/seo/social-metadata";
import "@/styles/heritage-glossary.css";

const URL = `${SITE_URL}/glossary`;
const PUBLISHED_AT = "2026-04-20T00:00:00.000Z";

const PAGE_TITLE = "Glossary — VastuCart Blog";
const PAGE_DESCRIPTION = metaDescription(
  "Canonical glossary of Sanskrit terms used across the VastuCart Blog: lagna, graha, bhava, rashi, nakshatra, dasha, yoga, dosha, muhurta, panchanga, and more.",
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

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function GlossaryPage() {
  const hubSchemas = buildHubSchemas({
    url: URL,
    pageType: "CollectionPage",
    name: "Glossary — VastuCart Blog",
    description: PAGE_DESCRIPTION,
    breadcrumb: [{ name: "Glossary", url: "/glossary" }],
    items: GLOSSARY_TERMS.map((t, i) => ({
      name: t.name,
      url: `/glossary#${t.id}`,
      description: t.description,
      position: i + 1,
    })),
    navigation: [
      { name: "Jyotish", url: "/jyotish" },
      { name: "Numerology", url: "/numerology" },
      { name: "Vastu", url: "/vastu" },
      { name: "Classical Sources", url: "/classical-sources" },
    ],
    datePublished: PUBLISHED_AT,
    dateModified: PUBLISHED_AT,
  });

  const definedTerms = buildDefinedTermSchemas(GLOSSARY_TERMS);
  const schemas = [...hubSchemas, ...definedTerms];

  const sorted = [...GLOSSARY_TERMS].sort((a, b) => a.name.localeCompare(b.name));
  const groups = new Map<string, typeof sorted>();
  for (const t of sorted) {
    const ch = t.name.charAt(0).toUpperCase();
    const list = groups.get(ch) ?? [];
    list.push(t);
    groups.set(ch, list);
  }
  const letters = Array.from(groups.keys()).sort();

  return (
    <>
      <Header />
      <main className="vc-gl-page">
        <section className="vc-gl-hero" aria-label="Sanskrit Glossary">
          <Image
            src="/heritage/hero-graha-bhava.webp"
            alt="Sanskrit Glossary manuscripts and antique Vedic chart"
            fill
            priority
            sizes="100vw"
            className="vc-gl-hero-art"
          />
          <div className="vc-gl-hero-scrim" aria-hidden="true" />
          <div className="vc-gl-hero-in">
            <div className="vc-gl-hero-copy">
              <nav aria-label="Breadcrumb" className="vc-gl-crumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">›</span>
                <span>Glossary</span>
              </nav>
              <h1 className="vc-gl-title">Sanskrit terms, defined once</h1>
              <div className="vc-gl-lotus" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2c1.8 3.2 2.5 5.8 2.5 8 0 1.4-.4 2.5-1 3.3 1.4-.6 2.8-1.7 4-3.3.3 2.7-.2 5-1.5 6.8-.9 1.3-2.2 2.2-4 2.7-1.8-.5-3.1-1.4-4-2.7-1.3-1.8-1.8-4.1-1.5-6.8 1.2 1.6 2.6 2.7 4 3.3-.6-.8-1-1.9-1-3.3 0-2.2.7-4.8 2.5-8Z" />
                </svg>
              </div>
              <p className="vc-gl-sub">
                Defines {sorted.length} canonical Sanskrit terms used across the VastuCart Blog —
                click any letter below to jump directly to its entries.
              </p>
            </div>
          </div>
        </section>

        <div className="vc-gl-body">
          <div className="vc-gl-container">
            <nav className="vc-gl-az" aria-label="Alphabetical jump bar">
              {ALPHABET.map((l) =>
                groups.has(l) ? (
                  <a key={l} href={`#gl-${l}`} className="vc-gl-az-btn">
                    {l}
                  </a>
                ) : (
                  <span key={l} className="vc-gl-az-btn is-muted" aria-hidden="true">
                    {l}
                  </span>
                ),
              )}
            </nav>

            {letters.map((l) => (
              <section key={l} id={`gl-${l}`} style={{ scrollMarginTop: 90 }}>
                <span className="vc-gl-letter">{l}</span>
                <div className="vc-gl-grid">
                  {groups.get(l)!.map((t) => (
                    <article key={t.id} id={t.id} className="vc-gl-card">
                      <h2>{t.name}</h2>
                      <p>{t.description}</p>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      {schemas.map((entity, i) => (
        <script
          key={`ld-glossary-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entity) }}
        />
      ))}
    </>
  );
}
