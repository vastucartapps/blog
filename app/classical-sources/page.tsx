import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SITE_URL } from "@/lib/utils";
import {
  buildAboutPageSchema,
  buildBookSchemas,
  CLASSICAL_BOOKS,
  buildHubSchemas,
} from "@/lib/schema";
import {
  buildAlternates,
  buildSocialMetadata,
  metaDescription,
} from "@/lib/seo/social-metadata";
import "@/styles/heritage-sources.css";

const URL = `${SITE_URL}/classical-sources`;
const PUBLISHED_AT = "2026-04-20T00:00:00.000Z";

const PAGE_TITLE = "Classical Sources — VastuCart Blog";
const PAGE_DESCRIPTION = metaDescription(
  "The classical texts and traditions that underpin every article on VastuCart Blog. Brihat Parashara Hora Shastra, Jaimini Sutras, Saravali, Manasara, Mayamatam, Rider Waite, and the numerology lineage.",
);

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: buildAlternates(URL),
  ...buildSocialMetadata({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: URL,
    type: "article",
  }),
};

interface SourceEntry {
  title: string;
  author?: string;
  sanskrit?: string;
  summary: string;
  domain: string;
}

const SOURCES: SourceEntry[] = [
  { title: "Brihat Parashara Hora Shastra", author: "Maharshi Parashara", sanskrit: "बृहत् पाराशर होरा शास्त्र", summary: "The foundational Parashari treatise. Houses, planets, yogas, dashas, and remedial principles. We cite BPHS chapters whenever a classical yoga or graha effect is invoked.", domain: "Jyotish" },
  { title: "Jaimini Sutras", author: "Maharshi Jaimini", summary: "The Jaimini system of chara dashas, arudha lagnas, and karaka-based analysis. Used for specialised timing techniques alongside the Parashari framework.", domain: "Jyotish" },
  { title: "Saravali", author: "Kalyan Varma", sanskrit: "सारावली", summary: "Tenth-century compendium on nativity analysis. Strong reference for planetary conjunctions, yogas, and marriage timing.", domain: "Jyotish" },
  { title: "Phaladeepika", author: "Mantreswara", sanskrit: "फलदीपिका", summary: "Classical predictive manual covering longevity, profession, and special nakshatra combinations. Cited in dasha prediction articles.", domain: "Jyotish" },
  { title: "Brihat Jataka", author: "Varahamihira", sanskrit: "बृहत् जातक", summary: "Sixth-century natal astrology. Definitive reference for planetary dignity, house meanings, and early yoga formulations.", domain: "Jyotish" },
  { title: "Brihat Samhita", author: "Varahamihira", sanskrit: "बृहत् संहिता", summary: "Encyclopaedic treatise on omens, planetary influences on society, muhurta selection, and civic architecture. Bridges Jyotish and Vastu content.", domain: "Jyotish and Vastu" },
  { title: "Manasara", sanskrit: "मानसार", summary: "Ancient Sanskrit manual on architecture and sculpture. Primary source for direction, room placement, and temple geometry in Vastu articles.", domain: "Vastu" },
  { title: "Mayamatam", summary: "South Indian Vastu and Shilpa classic. Used alongside Manasara for Vastu Purusha Mandala and site selection guidance.", domain: "Vastu" },
  { title: "Vishwakarma Prakash", summary: "Vastu text attributed to Vishwakarma. Informs entrance placement, brahmasthana rules, and residential Vastu articles.", domain: "Vastu" },
  { title: "Rider Waite Tarot", author: "A. E. Waite and Pamela Colman Smith, 1910", summary: "The canonical Western tarot imagery. Our Major and Minor Arcana articles describe the Rider Waite iconography, upright and reversed readings.", domain: "Tarot" },
  { title: "Pythagorean Numerology", summary: "The A=1..Z=26 reduction system. We use Pythagorean calculations for Life Path, Destiny, and Expression numbers.", domain: "Numerology" },
  { title: "Chaldean Numerology", summary: "The older Chaldean letter-value table. Applied when a post covers name numerology corrections and vibration analysis.", domain: "Numerology" },
  { title: "Nirnaya Sindhu", author: "Kamalakara Bhatta", sanskrit: "निर्णय सिन्धु", summary: "Seventeenth-century authority on vrata, tithi, muhurta, and ritual timing. Drives our festival date resolution and ekadashi articles.", domain: "Festivals and Puja" },
  { title: "Dharma Sindhu", author: "Kashinath Upadhyay", summary: "Companion text to Nirnaya Sindhu. Consulted for puja procedure, auspicious timing, and samskara sequences.", domain: "Festivals and Puja" },
  { title: "Garuda Purana", sanskrit: "गरुड़ पुराण", summary: "Puranic source for Rudraksha lineage, mukhi classification, and Shiva worship principles. Referenced alongside the Rudraksha Jabala Upanishad.", domain: "Rudraksha" },
  { title: "Rudraksha Jabala Upanishad", summary: "Primary Upanishadic text on the origin and classification of Rudraksha. Authoritative for mukhi significance.", domain: "Rudraksha" },
  { title: "Ratna Pariksha", summary: "Classical gemmology treatises within the Garuda Purana and Agni Purana traditions. Inform quality, carat, and wearing guidance for jyotish gemstones.", domain: "Gemstones" },
];

const DOMAINS = Array.from(new Set(SOURCES.map((s) => s.domain)));

export default function ClassicalSourcesPage() {
  const aboutSchemas = buildAboutPageSchema({
    slug: "classical-sources",
    name: "Classical Sources — VastuCart Blog",
    description:
      "The classical texts VastuCart Blog draws from across Jyotish, Vastu, numerology, tarot, festivals, rudraksha, and gemstones.",
    breadcrumb: [{ name: "Classical Sources", url: "/classical-sources" }],
    datePublished: PUBLISHED_AT,
    dateModified: PUBLISHED_AT,
  });

  const bookSchemas = buildBookSchemas(CLASSICAL_BOOKS, URL);

  const hubSchemas = buildHubSchemas({
    url: URL,
    pageType: "CollectionPage",
    name: "Classical Sources — VastuCart Blog",
    description:
      "Every article on VastuCart Blog is grounded in a named classical source. This page lists the Sanskrit and English texts that underpin our content.",
    breadcrumb: [{ name: "Classical Sources", url: "/classical-sources" }],
    items: CLASSICAL_BOOKS.map((b, i) => ({
      name: b.name,
      url: `/classical-sources#${b.id}`,
      description: b.description,
      position: i + 1,
    })),
    navigation: [
      { name: "Editorial Standards", url: "/editorial-standards" },
      { name: "Authors", url: "/authors" },
      { name: "Glossary", url: "/glossary" },
    ],
    datePublished: PUBLISHED_AT,
    dateModified: PUBLISHED_AT,
  });

  const schemas = [...aboutSchemas, ...hubSchemas, ...bookSchemas];

  return (
    <>
      <Header />
      <main className="vc-cs-page">
        <section className="vc-cs-hero" aria-label="Classical Sources">
          <Image
            src="/heritage/hero-jyotish.webp"
            alt="Classical Sanskrit treatises, palm-leaf manuscripts, brass diya, and lotus"
            fill
            priority
            sizes="100vw"
            className="vc-cs-hero-art"
          />
          <div className="vc-cs-hero-scrim" aria-hidden="true" />
          <div className="vc-cs-hero-in">
            <div className="vc-cs-hero-copy">
              <nav aria-label="Breadcrumb" className="vc-cs-crumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">›</span>
                <span>Classical Sources</span>
              </nav>
              <h1 className="vc-cs-title">The texts we stand on</h1>
              <div className="vc-cs-lotus" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2c1.8 3.2 2.5 5.8 2.5 8 0 1.4-.4 2.5-1 3.3 1.4-.6 2.8-1.7 4-3.3.3 2.7-.2 5-1.5 6.8-.9 1.3-2.2 2.2-4 2.7-1.8-.5-3.1-1.4-4-2.7-1.3-1.8-1.8-4.1-1.5-6.8 1.2 1.6 2.6 2.7 4 3.3-.6-.8-1-1.9-1-3.3 0-2.2.7-4.8 2.5-8Z" />
                </svg>
              </div>
              <p className="vc-cs-sub">
                Every article on VastuCart Blog is grounded in a named classical source.
                Browse them by domain to verify the lineage of any interpretation we publish.
              </p>
            </div>
          </div>
        </section>

        <div className="vc-cs-body">
          <div className="vc-cs-container">
            {DOMAINS.map((domain) => (
              <section key={domain}>
                <div className="vc-cs-sec-head">
                  <h2>{domain}</h2>
                </div>
                <div className="vc-cs-grid">
                  {SOURCES.filter((s) => s.domain === domain).map((s) => (
                    <article
                      key={s.title}
                      id={s.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, "")}
                      className="vc-cs-card"
                    >
                      <h3>
                        {s.title}
                        {s.sanskrit ? <span className="vc-cs-sa">{s.sanskrit}</span> : null}
                      </h3>
                      {s.author ? <p className="vc-cs-author">{s.author}</p> : null}
                      <p className="vc-cs-sum">{s.summary}</p>
                    </article>
                  ))}
                </div>
              </section>
            ))}

            <div className="vc-cs-banner">
              <div>
                <h3>Our Approach to Sources</h3>
                <ul>
                  <li>✦ We rely on authentic and widely accepted classical treatises.</li>
                  <li>✦ We cross-check multiple primary sources wherever traditions vary.</li>
                  <li>✦ We present traditional knowledge clearly, practically, and non-sectarianly.</li>
                </ul>
              </div>
              <Link href="/editorial-standards" className="vc-cs-btn">
                Read Editorial Standards ›
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      {schemas.map((entity, i) => (
        <script
          key={`ld-cls-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entity) }}
        />
      ))}
    </>
  );
}
