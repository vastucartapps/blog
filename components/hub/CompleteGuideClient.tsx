"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export interface GuidePostItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  imageSrc: string | null;
  imageAlt: string;
  readingTimeMinutes: number;
  planetId?: string;
  planetLabel?: string;
  houseNumber?: number;
  lagnaLabel?: string;
}

export interface GuideSubcategorySection {
  slug: string;
  label: string;
  description: string;
  href: string;
  posts: GuidePostItem[];
}

export interface AdSlotItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  href: string;
  ctaLabel: string;
  kicker: string;
  badge: string;
  dark?: boolean;
}

interface Props {
  categorySlug: string;
  categoryLabel: string;
  sections: GuideSubcategorySection[];
}

const PLANET_ORDER = [
  "surya",
  "chandra",
  "mangal",
  "budha",
  "guru",
  "shukra",
  "shani",
  "rahu",
  "ketu",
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

function ordinalHouse(n?: number) {
  if (!n) return "";
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return `${n}${s[(v - 20) % 10] || s[v] || s[0]} House`;
}

export function CompleteGuideClient({
  categorySlug,
  categoryLabel,
  sections,
}: Props) {
  const [activePlanet, setActivePlanet] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [visibleMap, setVisibleMap] = useState<Record<string, number>>({});
  const [activeSection, setActiveSection] = useState<string>(
    sections[0]?.slug ?? "",
  );
  const [adSlots, setAdSlots] = useState<AdSlotItem[]>([]);

  // Fail-silent live ads.vastucart.in loader (renders NOTHING when empty or unreachable)
  useEffect(() => {
    const endpoint = process.env.NEXT_PUBLIC_ADS_API_URL;
    if (!endpoint) return;
    let cancelled = false;
    fetch(`${endpoint}?placement=blog_complete_guide&category=${encodeURIComponent(categorySlug)}`, {
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (cancelled || !payload || !Array.isArray(payload.items)) return;
        setAdSlots(payload.items.slice(0, 2));
      })
      .catch(() => {
        // Fail silently — zero broken UI or empty slots
      });
    return () => {
      cancelled = true;
    };
  }, [categorySlug]);

  // ScrollSpy for "On this page" left rail
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || !sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id.replace(/^sec-/, ""));
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 },
    );
    sections.forEach((sec) => {
      const el = document.getElementById(`sec-${sec.slug}`);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [sections]);

  // Primary filterable section (first section that has planet metadata or > 8 posts)
  const primarySection = useMemo(
    () =>
      sections.find((s) => s.posts.some((p) => Boolean(p.planetId))) ?? null,
    [sections],
  );

  const planetCounts = useMemo(() => {
    const counts = new Map<string, { label: string; count: number }>();
    if (!primarySection) return [];
    for (const p of primarySection.posts) {
      if (!p.planetId) continue;
      const cur = counts.get(p.planetId);
      counts.set(p.planetId, {
        label: p.planetLabel || p.planetId,
        count: (cur?.count ?? 0) + 1,
      });
    }
    return PLANET_ORDER.filter((id) => counts.has(id)).map((id) => ({
      id,
      ...counts.get(id)!,
    }));
  }, [primarySection]);

  const handlePlanetClick = (planetId: string, scroll?: boolean) => {
    setActivePlanet((prev) =>
      prev === planetId && planetId !== "all" ? "all" : planetId,
    );
    if (scroll && primarySection) {
      document
        .getElementById(`sec-${primarySection.slug}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="vc-cg-body">
      <div className="vc-cg-container">
        {/* Mobile / Tablet Collapsible "On this page" */}
        <details className="vc-cg-mob-rail">
          <summary>
            <span>On this page</span>
            <span aria-hidden="true">⌄</span>
          </summary>
          <div className="vc-cg-mob-rail-body">
            <ul className="vc-cg-rail-nav">
              {sections.map((sec) => (
                <li key={sec.slug}>
                  <a
                    className={`vc-cg-rail-link${activeSection === sec.slug ? " is-active" : ""}`}
                    href={`#sec-${sec.slug}`}
                  >
                    <span>{sec.label}</span>
                    <span className="vc-cg-rail-cnt">({sec.posts.length})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </details>

        <div className="vc-cg-shell">
          {/* Desktop Sticky Left Rail */}
          <aside className="vc-cg-rail" aria-label="On this page">
            <div className="vc-cg-rail-card">
              <div className="vc-cg-rail-title">
                <span>On this page</span>
              </div>
              <ul className="vc-cg-rail-nav">
                {sections.map((sec) => (
                  <li key={sec.slug}>
                    <a
                      className={`vc-cg-rail-link${activeSection === sec.slug ? " is-active" : ""}`}
                      href={`#sec-${sec.slug}`}
                    >
                      <span>{sec.label}</span>
                      <span className="vc-cg-rail-cnt">({sec.posts.length})</span>
                    </a>
                  </li>
                ))}
              </ul>

              {planetCounts.length > 0 && (
                <div className="vc-cg-rail-sub">
                  <span className="vc-cg-rail-sub-lbl">Filter by Graha</span>
                  <div className="vc-cg-quick-chips">
                    {planetCounts.map((pl) => (
                      <button
                        key={pl.id}
                        type="button"
                        data-planet={pl.id}
                        className={`vc-cg-quick-chip${activePlanet === pl.id ? " is-active" : ""}`}
                        onClick={() => handlePlanetClick(pl.id, true)}
                      >
                        {pl.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Fail-silent ads.vastucart.in slots — invisible when empty */}
            {adSlots.length > 0 && (
              <div className="vc-cg-ad-stack" aria-label="Recommended from VastuCart">
                {adSlots.map((ad) => (
                  <a
                    key={ad.id}
                    href={ad.href}
                    className={`vc-cg-ad-card${ad.dark ? " is-dark" : ""}`}
                    data-vc-ad-slot={ad.id}
                  >
                    <span className="vc-cg-ad-kicker">
                      <span>{ad.kicker}</span>
                      <span>{ad.badge}</span>
                    </span>
                    <div className="vc-cg-ad-thumb">
                      <Image
                        src={ad.imageSrc}
                        alt={ad.title}
                        fill
                        sizes="220px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <h3 className="vc-cg-ad-title">{ad.title}</h3>
                    <p className="vc-cg-ad-desc">{ad.description}</p>
                    <span className="vc-cg-ad-cta">{ad.ctaLabel} ›</span>
                  </a>
                ))}
              </div>
            )}
          </aside>

          {/* Right Content Column */}
          <div style={{ minWidth: 0 }}>
            {sections.map((sec, idx) => {
              const isFilterable = primarySection?.slug === sec.slug;
              const q = isFilterable ? query.trim().toLowerCase() : "";
              const filtered = sec.posts.filter((p) => {
                if (isFilterable && activePlanet !== "all" && p.planetId !== activePlanet) {
                  return false;
                }
                if (!q) return true;
                return `${p.title} ${p.subtitle} ${p.planetLabel ?? ""} ${p.lagnaLabel ?? ""} ${ordinalHouse(p.houseNumber)}`
                  .toLowerCase()
                  .includes(q);
              });
              const defaultLimit = sec.posts.length > 10 ? 8 : sec.posts.length;
              const limit = visibleMap[sec.slug] ?? defaultLimit;
              const slice = filtered.slice(0, limit);
              const remaining = filtered.length - slice.length;

              return (
                <section
                  key={sec.slug}
                  id={`sec-${sec.slug}`}
                  style={{ marginBottom: idx < sections.length - 1 ? 44 : 0, scrollMarginTop: 96 }}
                >
                  <div className="vc-bh-sec-plate">
                    <div className="vc-cg-sec-head">
                      <h2>
                        <Link href={sec.href}>
                          {sec.label}{" "}
                          <span className="cnt">({sec.posts.length})</span>
                        </Link>
                      </h2>
                    </div>
                    <p className="vc-cg-sec-lead">{sec.description}</p>
                  </div>

                  {isFilterable && (
                    <div className="vc-cg-toolbar">
                      <div className="vc-cg-toolbar-top">
                        <div className="vc-cg-input-wrap">
                          <input
                            type="search"
                            className="vc-cg-input"
                            value={query}
                            onChange={(e) => {
                              setQuery(e.target.value);
                              setVisibleMap((prev) => ({ ...prev, [sec.slug]: 8 }));
                            }}
                            placeholder="Search planet, house, or Lagna..."
                            aria-label={`Search ${sec.label} articles`}
                          />
                        </div>
                        <span className="vc-cg-meta">
                          Showing {slice.length} of {filtered.length} article
                          {filtered.length === 1 ? "" : "s"}
                        </span>
                      </div>

                      {planetCounts.length > 0 && (
                        <div className="vc-cg-pills" role="tablist" aria-label="Filter by planet">
                          <button
                            type="button"
                            className={`vc-cg-pill-btn${activePlanet === "all" ? " is-active" : ""}`}
                            onClick={() => handlePlanetClick("all")}
                          >
                            All ({sec.posts.length})
                          </button>
                          {planetCounts.map((pl) => (
                            <button
                              key={pl.id}
                              type="button"
                              data-planet={pl.id}
                              className={`vc-cg-pill-btn${activePlanet === pl.id ? " is-active" : ""}`}
                              onClick={() => handlePlanetClick(pl.id)}
                            >
                              {pl.label} ({pl.count})
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="vc-cg-ledger">
                    {slice.length === 0 ? (
                      <div style={{ padding: "32px 12px", textAlign: "center", color: "#65554b" }}>
                        No matching articles found. Try clearing your search or choosing All.
                      </div>
                    ) : (
                      filtered.map((p, i) => {
                        const metaParts = [
                          p.planetLabel,
                          ordinalHouse(p.houseNumber),
                          p.lagnaLabel,
                          `${p.readingTimeMinutes} min read`,
                        ].filter(Boolean);

                        const thumbSrc =
                          (p.planetId && PLANET_MEDALLIONS[p.planetId]) ||
                          p.imageSrc;
                        const isMedallion = Boolean(
                          p.planetId && PLANET_MEDALLIONS[p.planetId],
                        );
                        return (
                          <Link key={p.id} href={p.href} className="vc-cg-row" hidden={i >= limit}>
                            <div
                              className={`vc-cg-row-pic${isMedallion ? " is-medallion" : ""}`}
                            >
                              {thumbSrc && (
                                <Image
                                  src={thumbSrc}
                                  alt={p.imageAlt}
                                  fill
                                  sizes="(max-width: 639px) 100vw, 112px"
                                />
                              )}
                            </div>
                            <div className="vc-cg-row-body">
                              <span className="vc-cg-row-title">{p.title}</span>
                              {p.subtitle && <p className="vc-cg-row-desc">{p.subtitle}</p>}
                              <div className="vc-cg-row-meta">
                                {metaParts.map((m) => (
                                  <span key={m}>{m}</span>
                                ))}
                              </div>
                            </div>
                            <span className="vc-cg-row-arr" aria-hidden="true">
                              ›
                            </span>
                          </Link>
                        );
                      })
                    )}
                  </div>

                  {remaining > 0 && (
                    <div className="vc-cg-more-row">
                      <span className="vc-cg-meta">
                        Showing {slice.length} of {filtered.length} articles
                      </span>
                      <button
                        type="button"
                        className="vc-cg-btn-parch"
                        onClick={() =>
                          setVisibleMap((prev) => ({
                            ...prev,
                            [sec.slug]: limit + 12,
                          }))
                        }
                      >
                        Show {Math.min(remaining, 12)} more articles ⌄
                      </button>
                    </div>
                  )}
                </section>
              );
            })}

            {/* Safe Mobile/Tablet Recommendation Strip (below content, fail-silent) */}
            {adSlots.length > 0 && (
              <section className="vc-cg-ad-mob-strip" aria-label="Recommended from VastuCart">
                <div className="vc-cg-ad-mob-grid">
                  {adSlots.map((ad) => (
                    <a
                      key={`mob-${ad.id}`}
                      href={ad.href}
                      className={`vc-cg-ad-card${ad.dark ? " is-dark" : ""}`}
                    >
                      <span className="vc-cg-ad-kicker">
                        <span>{ad.kicker}</span>
                        <span>{ad.badge}</span>
                      </span>
                      <h3 className="vc-cg-ad-title">{ad.title}</h3>
                      <p className="vc-cg-ad-desc">{ad.description}</p>
                      <span className="vc-cg-ad-cta">{ad.ctaLabel} ›</span>
                    </a>
                  ))}
                </div>
              </section>
            )}

            <nav className="vc-cg-foot-nav" aria-label="Guide navigation">
              <Link href={`/${categorySlug}`} className="vc-cg-btn-parch">
                ← Back to {categoryLabel}
              </Link>
              <span className="vc-cg-foot-sep" aria-hidden="true" />
              <Link href="/#topical-index" className="vc-cg-foot-link">
                Explore Other Topics →
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
