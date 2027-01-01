import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SITE_URL } from "@/lib/utils";
import { buildAboutPageSchema, buildHubSchemas } from "@/lib/schema";
import {
  buildAlternates,
  buildSocialMetadata,
  metaDescription,
} from "@/lib/seo/social-metadata";
import "@/styles/heritage-editorial-standards.css";

const URL = `${SITE_URL}/editorial-standards`;
const PUBLISHED_AT = "2026-04-20T00:00:00.000Z";

const PAGE_TITLE = "Editorial Standards — VastuCart Blog";
const PAGE_DESCRIPTION = metaDescription(
  "How articles on VastuCart Blog are researched, written, reviewed, sourced, corrected, and updated. Our practitioner-reviewed process for Vedic astrology, Vastu, numerology, tarot, puja, and gemstone content.",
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

export default function EditorialStandardsPage() {
  const aboutSchemas = buildAboutPageSchema({
    slug: "editorial-standards",
    name: "Editorial Standards — VastuCart Blog",
    description:
      "How articles on VastuCart Blog are researched, written, reviewed, sourced, corrected, and updated.",
    breadcrumb: [{ name: "Editorial Standards", url: "/editorial-standards" }],
    datePublished: PUBLISHED_AT,
    dateModified: PUBLISHED_AT,
  });

  const hubSchemas = buildHubSchemas({
    url: URL,
    pageType: "AboutPage",
    name: "Editorial Standards — VastuCart Blog",
    description:
      "Editorial process, sourcing, review gates, corrections policy, editorial independence, and contact channels.",
    breadcrumb: [{ name: "Editorial Standards", url: "/editorial-standards" }],
    items: [
      { name: "Authorship", url: "/editorial-standards#authorship", position: 1 },
      { name: "Research and sourcing", url: "/editorial-standards#sourcing", position: 2 },
      { name: "Review before publish", url: "/editorial-standards#review", position: 3 },
      { name: "Corrections policy", url: "/editorial-standards#corrections", position: 4 },
      { name: "Editorial independence", url: "/editorial-standards#independence", position: 5 },
      { name: "Disclaimers", url: "/editorial-standards#disclaimers", position: 6 },
      { name: "Contact", url: "/editorial-standards#contact", position: 7 },
    ],
    navigation: [
      { name: "Authors", url: "/authors" },
      { name: "Classical Sources", url: "/classical-sources" },
      { name: "Glossary", url: "/glossary" },
    ],
    faq: [
      {
        q: "How are articles on VastuCart Blog researched?",
        a: "We cite classical texts first: Brihat Parashara Hora Shastra, Jaimini Sutras, Saravali, Phaladeepika, and Brihat Samhita for Jyotish; Manasara, Mayamatam, and Vishwakarma Prakash for Vastu; Rider Waite tradition for tarot; Pythagorean and Chaldean systems for numerology; Nirnaya Sindhu and Dharma Sindhu for festival timing; Garuda Purana and Rudraksha Jabala Upanishad for Rudraksha.",
      },
      {
        q: "Who writes and reviews articles?",
        a: "Every article is written by the VastuCart Editorial desk under one byline. Jyotish articles are additionally reviewed by the VastuCart Jyotish Review Panel.",
      },
      {
        q: "What happens when a reader flags an error?",
        a: "We investigate within seven days. If confirmed, we correct the article, update the dateModified field, and note the correction clearly. Email hi@vastucart.in.",
      },
      {
        q: "Does VastuCart Blog accept sponsored content?",
        a: "No. We do not accept paid placements or sponsored content in editorial articles.",
      },
      {
        q: "Do astrology articles replace professional advice?",
        a: "No. Articles on this blog do not substitute for medical, legal, psychological, or financial advice.",
      },
    ],
    datePublished: PUBLISHED_AT,
    dateModified: PUBLISHED_AT,
  });

  const schemas = [...aboutSchemas, ...hubSchemas];

  return (
    <>
      <Header />
      <main className="vc-es-page">
        <section className="vc-es-hero" aria-label="Our Editorial Standards">
          <Image
            src="/heritage/hero-blog-home.webp"
            alt="Antique Vedic manuscripts, brass diya, and lotus blossoms"
            fill
            priority
            sizes="100vw"
            className="vc-es-hero-art"
          />
          <div className="vc-es-hero-scrim" aria-hidden="true" />
          <div className="vc-es-hero-in">
            <div className="vc-es-hero-copy">
              <nav aria-label="Breadcrumb" className="vc-es-crumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">›</span>
                <span>Editorial Standards</span>
              </nav>
              <h1 className="vc-es-title">How we research, write, and review</h1>
              <div className="vc-es-lotus" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2c1.8 3.2 2.5 5.8 2.5 8 0 1.4-.4 2.5-1 3.3 1.4-.6 2.8-1.7 4-3.3.3 2.7-.2 5-1.5 6.8-.9 1.3-2.2 2.2-4 2.7-1.8-.5-3.1-1.4-4-2.7-1.3-1.8-1.8-4.1-1.5-6.8 1.2 1.6 2.6 2.7 4 3.3-.6-.8-1-1.9-1-3.3 0-2.2.7-4.8 2.5-8Z" />
                </svg>
              </div>
              <p className="vc-es-sub">
                VastuCart Blog publishes long-form articles on Vedic astrology, Vastu Shastra,
                numerology, tarot, puja vidhi, festivals, gemstones, and rudraksha. Every article
                follows the process below before it reaches a reader.
              </p>
            </div>
          </div>
        </section>

        <div className="vc-es-body">
          <div className="vc-es-container">
            <div className="vc-es-list">
              <article id="authorship" className="vc-es-row">
                <div className="vc-es-head"><span className="vc-es-num">01</span><h2>Authorship</h2></div>
                <p>Every article on this blog is published under a single byline: the <Link href="/authors/vastucart-editorial">VastuCart Editorial Desk</Link>. The desk researches, writes, and edits long-form content on Vedic astrology, numerology, Vastu Shastra, tarot, puja vidhi, festivals, gemstones, and rudraksha. Jyotish articles, that is every Graha placement, Dasha analysis, Lagna profile, Nakshatra reading, and remedial article, are additionally reviewed by the VastuCart Jyotish Review Panel, an in-house collective of senior practitioners that verifies traditional accuracy, terminology, and remedial soundness before publication. We do not surface individual contributor names because our content reflects the desk and its review panel, not a single practitioner.</p>
              </article>

              <article id="sourcing" className="vc-es-row">
                <div className="vc-es-head"><span className="vc-es-num">02</span><h2>Research &amp; Sourcing</h2></div>
                <p>We cite classical texts first: Brihat Parashara Hora Shastra, Jaimini Sutras, Saravali, Phaladeepika, Brihat Samhita, and the Manasagari. Vastu content references Manasara, Mayamatam, and Vishwakarma Prakash. Tarot content references the Rider Waite tradition and Pamela Colman Smith&apos;s 1910 deck as the primary source. Numerology follows the Pythagorean and Chaldean systems. The full reading list lives on our <Link href="/classical-sources">classical sources</Link> page.</p>
              </article>

              <article id="review" className="vc-es-row">
                <div className="vc-es-head"><span className="vc-es-num">03</span><h2>Review Before Publish</h2></div>
                <div>
                  <p>Every article goes through four gates. Nothing is published until it has passed all of them.</p>
                  <div className="vc-es-steps">
                    <div className="vc-es-step"><strong>Factual Review</strong><span>Checked against the primary source.</span></div>
                    <div className="vc-es-step"><strong>Sanskrit Spelling</strong><span>Every Sanskrit term is checked.</span></div>
                    <div className="vc-es-step"><strong>Link Check</strong><span>Every link leads to a real page.</span></div>
                    <div className="vc-es-step"><strong>Search Details</strong><span>What search engines read about the page is checked.</span></div>
                  </div>
                </div>
              </article>

              <article id="corrections" className="vc-es-row">
                <div className="vc-es-head"><span className="vc-es-num">04</span><h2>Corrections Policy</h2></div>
                <p>When a reader flags an error, we investigate within seven days. If confirmed, we correct the article, change its updated date, and note the correction at the end of the article. We do not silently edit substantive claims. Email corrections to <a href="mailto:hi@vastucart.in">hi@vastucart.in</a>.</p>
              </article>

              <article id="independence" className="vc-es-row">
                <div className="vc-es-head"><span className="vc-es-num">05</span><h2>Editorial Independence</h2></div>
                <p>Our recommendations on gemstones, rudraksha, puja samagri, and consultations are editorial judgements based on classical prescription. Where we link to the VastuCart store, the reader sees the path we would recommend to a consulting client. <strong>We do not accept paid placements or sponsored content in editorial articles.</strong></p>
              </article>

              <article id="disclaimers" className="vc-es-row">
                <div className="vc-es-head"><span className="vc-es-num">06</span><h2>Disclaimers</h2></div>
                <p>Astrology, numerology, and Vastu are classical knowledge systems that inform personal reflection. Articles on this blog do not substitute for medical, legal, psychological, or financial advice. For personal guidance, book a consultation through the VastuCart panel.</p>
              </article>

              <article id="contact" className="vc-es-row">
                <div className="vc-es-head"><span className="vc-es-num">07</span><h2>Contact</h2></div>
                <div>
                  <p>Editorial queries go to the first address, business queries to the second.</p>
                  <div className="vc-es-emails">
                    <a href="mailto:hi@vastucart.in" className="vc-es-pill">hi@vastucart.in</a>
                    <a href="mailto:business@vastucart.in" className="vc-es-pill">business@vastucart.in</a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      {schemas.map((entity, i) => (
        <script
          key={`ld-edit-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entity) }}
        />
      ))}
    </>
  );
}
