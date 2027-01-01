"use client";

import React, { useState } from "react";
import Link from "next/link";
import "@/styles/vc-footer.css";

const LotusDividerMark = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={Math.round(size * 0.62)} viewBox="0 0 84 52" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M42 5 C36.5 15 35.5 27 42 39 C48.5 27 47.5 15 42 5 Z" />
      <path d="M42 13 C40.2 21 40.2 29 42 36" strokeWidth="1.15" opacity="0.6" />
      <path d="M42 39 C33.5 31 29.5 21 31.5 11.5 C36.5 16 40 26 42 39 Z" />
      <path d="M42 39 C50.5 31 54.5 21 52.5 11.5 C47.5 16 44 26 42 39 Z" />
      <path d="M42 40.5 C29.5 36.5 20.5 28 16.5 18 C25 19.5 33.5 26 40.5 39" />
      <path d="M42 40.5 C54.5 36.5 63.5 28 67.5 18 C59 19.5 50.5 26 43.5 39" />
      <path d="M42 42 C25.5 41.5 13 36.5 6.5 28.5 C16.5 27.5 27.5 32 37.5 40.5" />
      <path d="M42 42 C58.5 41.5 71 36.5 77.5 28.5 C67.5 27.5 56.5 32 46.5 40.5" />
      <path d="M25 45.5 C34 47.5 50 47.5 59 45.5" strokeWidth="1.3" opacity="0.7" />
      <circle cx="42" cy="43.5" r="1.4" fill="currentColor" stroke="none" opacity="0.85" />
    </g>
  </svg>
);

const CardBottomFlourish = ({ className }: { className?: string }) => (
  <svg width="70" height="12" viewBox="0 0 80 14" fill="none" aria-hidden="true" className={className}>
    <path d="M3 7 H28 M52 7 H77" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
    <circle cx="28" cy="7" r="1.2" fill="currentColor" opacity="0.6" />
    <circle cx="52" cy="7" r="1.2" fill="currentColor" opacity="0.6" />
    <path d="M32 7 C36 3.5 39 3.5 40 7 C41 3.5 44 3.5 48 7 C44 10.5 41 10.5 40 7 C39 10.5 36 10.5 32 7Z" stroke="currentColor" strokeWidth="1" fill="none" />
    <circle cx="40" cy="7" r="1.1" fill="currentColor" />
  </svg>
);

const OgeeEcoCardFrame = () => (
  <svg className="vc-eco-card-frame" viewBox="0 0 140 112" preserveAspectRatio="none" aria-hidden="true">
    <path
      d="M70 3 C57 3 50 11 39 11 L16 11 C8 11 4 17 4 24 L4 88 C4 95 8 101 16 101 L39 101 C50 101 57 109 70 109 C83 109 90 101 101 101 L124 101 C132 101 136 95 136 88 L136 24 C136 17 132 11 124 11 L101 11 C90 11 83 3 70 3 Z"
      fill="#fdfaf3"
      stroke="#b08d57"
      strokeOpacity="0.48"
      strokeWidth="1.2"
    />
    <path
      d="M70 7 C59 7 52 14.5 41 14.5 L18 14.5 C11.5 14.5 8 19 8 25 L8 87 C8 93 11.5 97.5 18 97.5 L41 97.5 C52 97.5 59 105 70 105 C81 105 88 97.5 99 97.5 L122 97.5 C128.5 97.5 132 93 132 87 L132 25 C132 19 128.5 14.5 122 14.5 L99 14.5 C88 14.5 81 7 70 7 Z"
      fill="none"
      stroke="#d7bd91"
      strokeOpacity="0.55"
      strokeWidth="0.8"
    />
  </svg>
);

const FOOTER_COLS = [
  {
    heading: "Subjects",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M2 6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2V6Z" />
        <path d="M22 6a2 2 0 0 0-2-2h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2V6Z" />
      </svg>
    ),
    links: [
      { label: "Jyotish", href: "/jyotish" },
      { label: "Numerology", href: "/numerology" },
      { label: "Tarot", href: "/tarot" },
      { label: "Vastu", href: "/vastu" },
    ],
  },
  {
    heading: "Traditions",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    links: [
      { label: "Puja & Rituals", href: "/puja" },
      { label: "Festivals", href: "/festivals" },
      { label: "Gemstones", href: "/gemstones" },
      { label: "Rudraksha", href: "/rudraksha" },
    ],
  },
  {
    heading: "Guides",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 3l9 4.5-9 4.5-9-4.5L12 3Z" />
        <path d="M3 12l9 4.5 9-4.5" />
      </svg>
    ),
    links: [
      { label: "Complete Guide", href: "/jyotish/complete-guide" },
      { label: "Graha in Bhava", href: "/jyotish/graha-in-bhava" },
      { label: "Lagna Profiles", href: "/jyotish/lagna-profiles" },
      { label: "Search Articles", href: "/search" },
    ],
  },
  {
    heading: "Editorial",
    icon: <LotusDividerMark size={24} />,
    links: [
      { label: "Editorial Desk", href: "/authors" },
      { label: "Editorial Standards", href: "/editorial-standards" },
      { label: "Classical Sources", href: "/classical-sources" },
      { label: "Sanskrit Glossary", href: "/glossary" },
    ],
  },
];

const ECOSYSTEM_LINKS = [
  { id: "portal", label: "VastuCart.in", sub: "The Main Portal", href: "https://vastucart.in", icon: <LotusDividerMark size={30} /> },
  { id: "stotra", label: "Stotra", sub: "By VastuCart", href: "https://stotra.vastucart.in", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M2 5h8a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H2V5Z" /><path d="M22 5h-8a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h8V5Z" /></svg> },
  { id: "muhurta", label: "Muhurta", sub: "By VastuCart", href: "https://muhurta.vastucart.in", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 9h18" /></svg> },
  { id: "horoscope", label: "Horoscope", sub: "By VastuCart", href: "https://horoscope.vastucart.in", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M18 14.5A7 7 0 0 1 9.5 6a7 7 0 0 1 .4-2.3A8 8 0 1 0 20.3 14.1a7 7 0 0 1-2.3.4Z" /></svg> },
  { id: "store", label: "Store", sub: "By VastuCart", href: "https://store.vastucart.in", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M6 8h12l1.2 12a1.5 1.5 0 0 1-1.5 1.6H6.3A1.5 1.5 0 0 1 4.8 20L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg> },
  { id: "consultations", label: "Consultations", sub: "By VastuCart", href: "https://consultations.vastucart.in", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" /></svg> },
  { id: "kundali", label: "Kundali", sub: "By VastuCart", href: "https://kundali.vastucart.in", icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="1" /><path d="M3 3l18 18M21 3 3 21M12 3l9 9-9 9-9-9 9-9Z" /></svg> },
];

const SOCIALS = [
  { label: "YouTube", href: "https://youtube.com/@vastucart", svg: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.28 5 12 5 12 5s-6.28 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.72 19 12 19 12 19s6.28 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" /></svg> },
  { label: "Instagram", href: "https://instagram.com/vastucart", svg: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg> },
  { label: "Facebook", href: "https://facebook.com/vastucart", svg: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 9h3V5.5h-3c-2.5 0-4 1.5-4 4V12H7.5v3.5H10V22h3.5v-6.5h3l.5-3.5h-3.5V10c0-.6.4-1 1-1Z" /></svg> },
  { label: "Pinterest", href: "https://pinterest.com/vastucart", svg: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.2 2C6.8 2 4 5.8 4 9.1c0 1.9.8 3.6 2.3 4.2.2.1.4 0 .5-.2l.3-1.2c.1-.2 0-.3-.1-.5-.5-.6-.8-1.4-.8-2.3 0-2.9 2.2-5.6 5.8-5.6 3.2 0 4.9 1.9 4.9 4.5 0 3.4-1.5 6.3-3.7 6.3-1.2 0-2.2-1-1.9-2.3.4-1.5 1.1-3.1 1.1-4.2 0-1-.5-1.8-1.6-1.8-1.3 0-2.3 1.3-2.3 3.1 0 1.1.4 1.9.4 1.9l-1.5 6.3c-.4 1.9-.1 4.2 0 4.4 0 .1.2.2.3.1.1-.2 1.8-2.2 2.4-4.2l.8-3.1c.4.8 1.6 1.5 2.9 1.5 3.8 0 6.4-3.5 6.4-8.1C20.2 5.3 16.9 2 12.2 2Z" /></svg> },
  { label: "LinkedIn", href: "https://linkedin.com/company/vastucart", svg: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.9 8.5v10H3.6v-10h3.3ZM5.3 4.3a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8ZM20.4 18.5h-3.3v-5.3c0-1.3-.5-2.1-1.6-2.1-.9 0-1.4.6-1.6 1.2-.1.2-.1.5-.1.8v5.4h-3.3v-10h3.2v1.4h.1c.4-.7 1.3-1.7 3.1-1.7 2.2 0 3.5 1.4 3.5 4.4v5.9Z" /></svg> },
  { label: "X", href: "https://x.com/vastucart", svg: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" /></svg> },
  { label: "Threads", href: "https://threads.net/@vastucart", svg: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12a7 7 0 1 0-2.5 5.4" /><path d="M15 11.5c0-2-1.2-3.5-3.2-3.5-1.7 0-2.9.9-3.2 2.2" /><path d="M15 11.5v1.6c0 1.6.9 2.4 2 2.4 1.2 0 2-1.2 2-3.5" /><path d="M15 13c-.5 1.7-1.9 2.7-3.6 2.7-1.7 0-2.9-.9-2.9-2.3 0-1.5 1.3-2.5 3.4-2.5 1.2 0 2.3.3 3.1.8" /></svg> },
];

/**
 * Canonical VastuCart 2027 Heritage Noir Footer — exact parity with vastucart.in
 * (`common/header-footer/VastuCartFooter.tsx` + unmodified `footer.css`).
 */
export function FooterClient({ articles }: { articles: number }) {
  const [openCol, setOpenCol] = useState<number | null>(null);

  return (
    <footer className="vc-ftr vc-shell-footer" data-theme="heritage">
      {/* Band 1 — Main Heritage Noir Footer */}
      <div className="vc-ftr-main">
        <div
          className="vc-ftr-top-embroidery"
          aria-hidden="true"
          style={{ backgroundImage: "url(/heritage/hf/footer-top-embroidery.webp)" }}
        />
        <img className="vc-ftr-art-left" src="/heritage/hf/footer-left-pillar.webp" alt="" aria-hidden="true" width={176} height={514} loading="lazy" />
        <img className="vc-ftr-art-leaves" src="/heritage/hf/footer-right-leaves.webp" alt="" aria-hidden="true" width={194} height={185} loading="lazy" />
        <img className="vc-ftr-art-pavilion" src="/heritage/hf/footer-right-pavilion.webp" alt="" aria-hidden="true" width={224} height={299} loading="lazy" />
        <img className="vc-ftr-logo-watermark" src="/heritage/hf/vastucart-logo-lineart-gold.svg" alt="" aria-hidden="true" width={310} height={310} loading="lazy" />

        <div className="vc-ftr-main-inner">
          {/* Framed Brand Card — Embossed Light Medallion Crest Seal */}
          <div className="vc-brand-card">
            <a href="https://vastucart.in" className="vc-card-crest-seal" aria-label="VastuCart Main Portal">
              <img src="/heritage/hf/vastucart-medallion-light-192.webp" alt="" width={48} height={48} loading="lazy" />
            </a>

            <div className="vc-card-head">
              <Link href="/" className="vc-card-title">Blog</Link>
              <div className="vc-card-badge-wrap">
                <a href="https://vastucart.in" className="vc-by-badge vc-by-badge--dark" aria-label="Part of VastuCart">
                  <span className="vc-by-left">by</span>
                  <span className="vc-by-right">VastuCart <span className="vc-by-arrow" aria-hidden="true">↗</span></span>
                </a>
              </div>
              <div className="vc-card-tag">The Knowledge Journal</div>
              <div className="vc-card-lotus-sep" aria-hidden="true">
                <LotusDividerMark size={22} />
              </div>
            </div>

            <p className="vc-card-desc">
              {articles} long-form articles on Vedic astrology, Jyotish, numerology, Vastu, gemstones and sacred traditions, prepared from classical sources.
            </p>

            <div className="vc-card-contact">
              <a href="mailto:hi@vastucart.in">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                <span>hi@vastucart.in</span>
              </a>
              <div>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 21s-7-5.2-7-11a7 7 0 1 1 14 0c0 5.8-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>
                <span>India &amp; Global Online</span>
              </div>
            </div>

            <div className="vc-card-bottom">
              <div className="vc-socials" aria-label="Follow VastuCart">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                    {s.svg}
                  </a>
                ))}
              </div>
              <Link href="/jyotish" className="vc-gold-cta">Explore Articles →</Link>
            </div>

            <div className="vc-card-foot-orn" aria-hidden="true">
              <svg width="56" height="10" viewBox="0 0 64 10" fill="none">
                <path d="M2 5H25M39 5H62" stroke="currentColor" strokeWidth="0.9" />
                <path d="M26 5C29 2 31 2 32 5C33 2 35 2 38 5C35 8 33 8 32 5C31 8 29 8 26 5Z" stroke="currentColor" strokeWidth="0.9" />
              </svg>
            </div>
          </div>

          {/* 4 Link Columns (unmodified vastucart.in solid gold circles + single diamonds) */}
          <div className="vc-ftr-cols">
            {FOOTER_COLS.map((col, i) => {
              const isOpen = openCol === i;
              return (
                <div key={col.heading} className={`vc-ftr-col${isOpen ? " is-open" : ""}`}>
                  <button
                    type="button"
                    className="vc-col-head-row"
                    aria-expanded={isOpen}
                    onClick={() => setOpenCol(isOpen ? null : i)}
                  >
                    <div className="vc-col-head-left">
                      <div className="vc-col-icon"><span>{col.icon}</span></div>
                      <h2 className="vc-col-head">{col.heading}</h2>
                    </div>
                    <span className="vc-mob-acc-toggle" aria-hidden="true">+</span>
                  </button>
                  <div className="vc-col-dash" aria-hidden="true"><span /></div>
                  <ul>
                    {col.links.map((l) => (
                      <li key={l.label + l.href}>
                        <Link href={l.href}>{l.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Golden Bar — Lotus Medallion — Golden Bar Seam Divider */}
      <div className="vc-ftr-seam-divider" aria-hidden="true">
        <div className="vc-ftr-seam-inner">
          <span className="vc-ftr-seam-bar" />
          <span className="vc-ftr-seam-gem" />
          <span className="vc-ftr-seam-lotus">
            <LotusDividerMark size={28} />
          </span>
          <span className="vc-ftr-seam-gem" />
          <span className="vc-ftr-seam-bar is-r" />
        </div>
      </div>

      {/* Band 2 — Our Ecosystem Strip (Scalloped ogee-arched cards + mandalas) */}
      <section className="vc-ftr-eco" aria-labelledby="vc-ecosystem-heading">
        <img className="vc-mandala-l" src="/heritage/hf/floral-mandala-left.webp" alt="" aria-hidden="true" width={98} height={158} loading="lazy" style={{ opacity: 0.46 }} />
        <img className="vc-mandala-r" src="/heritage/hf/floral-mandala-right.webp" alt="" aria-hidden="true" width={98} height={158} loading="lazy" style={{ opacity: 0.46 }} />
        <div className="vc-ftr-eco-inner">
          <div className="vc-eco-head-row">
            <span className="vc-rule-l" aria-hidden="true"><span /><span className="vc-diamond" style={{ marginLeft: 4 }} /></span>
            <span style={{ color: "var(--vc-champagne)", display: "inline-flex" }} aria-hidden="true"><LotusDividerMark size={30} /></span>
            <h2 id="vc-ecosystem-heading">Our Ecosystem</h2>
            <span style={{ color: "var(--vc-champagne)", display: "inline-flex" }} aria-hidden="true"><LotusDividerMark size={30} /></span>
            <span className="vc-rule-r" aria-hidden="true"><span className="vc-diamond" style={{ marginRight: 4 }} /><span /></span>
          </div>
          <p className="vc-eco-sub">Explore the complete VastuCart family of spiritual and lifestyle platforms</p>
          <div className="vc-eco-grid">
            {ECOSYSTEM_LINKS.map((eco) => (
              <a
                key={eco.id}
                href={eco.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`vc-eco-card${eco.id === "portal" ? " is-portal" : ""}`}
              >
                <OgeeEcoCardFrame />
                <span className="ico">{eco.icon}</span>
                <span className="nm">{eco.label}</span>
                <span className="sb">{eco.sub}</span>
                <CardBottomFlourish className="fl" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3 — Legal & Copyright Bar */}
      <div className="vc-ftr-legal">
        <div className="vc-ftr-legal-inner">
          <span>
            © 2027 Blog by <a href="https://vastucart.in" className="vc-legal-parent-link">VastuCart</a>. All Rights Reserved.
          </span>
          <span className="vc-legal-orn" aria-hidden="true">
            <span className="vc-rule-l"><span /><span className="vc-diamond" style={{ marginLeft: 4 }} /></span>
            <LotusDividerMark size={28} />
            <span className="vc-rule-r"><span className="vc-diamond" style={{ marginRight: 4 }} /><span /></span>
          </span>
          <nav aria-label="Legal links" className="vc-legal-links">
            <a href="https://blog.vastucart.in/feed.xml">RSS Feed</a>
            <span className="vc-legal-sep" aria-hidden="true" />
            <Link href="/editorial-standards">Editorial Standards</Link>
            <span className="vc-legal-sep" aria-hidden="true" />
            <Link href="/classical-sources">Sources</Link>
            <span className="vc-legal-sep" aria-hidden="true" />
            <Link href="/glossary">Glossary</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
