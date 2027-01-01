"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import "@/styles/vc-tokens.css";
import "@/styles/vc-header.css";

const NAV_LINKS = [
  { label: "Jyotish", href: "/jyotish" },
  { label: "Numerology", href: "/numerology" },
  { label: "Tarot", href: "/tarot" },
  { label: "Vastu", href: "/vastu" },
  { label: "Puja", href: "/puja" },
  { label: "Festivals", href: "/festivals" },
  { label: "Gemstones", href: "/gemstones" },
  { label: "Authors", href: "/authors" },
];

const LotusSvg = ({ w = 30 }: { w?: number }) => (
  <svg width={w} height={Math.round(w * 0.62)} viewBox="0 0 84 52" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M42 5 C36.5 15 35.5 27 42 39 C48.5 27 47.5 15 42 5 Z" />
      <path d="M42 39 C33.5 31 29.5 21 31.5 11.5 C36.5 16 40 26 42 39 Z" />
      <path d="M42 39 C50.5 31 54.5 21 52.5 11.5 C47.5 16 44 26 42 39 Z" />
      <path d="M42 40.5 C29.5 36.5 20.5 28 16.5 18 C25 19.5 33.5 26 40.5 39" />
      <path d="M42 40.5 C54.5 36.5 63.5 28 67.5 18 C59 19.5 50.5 26 43.5 39" />
      <path d="M25 45.5 C34 47.5 50 47.5 59 45.5" strokeWidth="1.35" opacity="0.72" />
    </g>
  </svg>
);

export function HeaderClient({ articles, categories, subcategories }: { articles: number; categories: number; subcategories: number }) {
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");

  function submitSearch(e: FormEvent) {
    e.preventDefault();
    const trimmed = q.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    setDrawerOpen(false);
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <header className="vc-hdr">
      <div className="vc-hdr-top">
        <img className="vc-corner-l" src="/heritage/hf/header-corner-floral-left.webp" alt="" aria-hidden="true" width={92} height={72} />
        <img className="vc-corner-r" src="/heritage/hf/header-corner-floral-right.webp" alt="" aria-hidden="true" width={92} height={72} />
        <div className="vc-hdr-top-inner">
          <Link href="/" className="vc-notice">
            <span>{articles} Articles · {categories} Categories · {subcategories} Subcategories</span>
          </Link>
          <div className="vc-top-utils">
            <Link href="/editorial-standards">Editorial Standards</Link>
            <span className="vc-top-sep" />
            <Link href="/classical-sources">Classical Sources</Link>
            <span className="vc-top-sep" />
            <Link href="/glossary">Glossary</Link>
          </div>
        </div>
      </div>

      <div className="vc-hdr-main">
        <img className="vc-mandala-l" src="/heritage/hf/floral-mandala-left.webp" alt="" aria-hidden="true" width={98} height={158} />
        <img className="vc-mandala-r" src="/heritage/hf/floral-mandala-right.webp" alt="" aria-hidden="true" width={98} height={158} />
        <div className="vc-hdr-main-inner">
          <div className="vc-brand-wrap">
            <button
              className="vc-circle-btn"
              type="button"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
            <Link href="/" className="vc-brand">
              <img src="/heritage/vastucart-logo-heritage.svg" alt="VastuCart Blog Heritage Emblem" width={52} height={52} />
              <span className="vc-brand-name">Blog</span>
            </Link>
            <span className="vc-brand-div" />
            <span className="vc-brand-tag">The Knowledge Journal</span>
          </div>

          <form className="vc-search" role="search" onSubmit={submitSearch}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" style={{ color: "var(--vc-rosewood)", flexShrink: 0 }}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search planets, houses, lagna, vastu..." aria-label="Search blog articles" />
          </form>

          <div className="vc-actions">
            <button
              className="vc-circle-btn"
              type="button"
              aria-label="Search"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((v) => !v)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><circle cx="11" cy="11" r="7.5" /><path d="m20.5 20.5-4.35-4.35" /></svg>
            </button>
            <a href="https://kundali.vastucart.in" className="vc-cta-btn"><span>Free Birth Chart →</span></a>
          </div>
        </div>
      </div>

      <div className={`vc-mob-search${searchOpen ? " is-open" : ""}`} role="search">
        <form className="vc-mob-search-box" onSubmit={submitSearch}>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search planets, houses, lagna..." aria-label="Search articles" />
        </form>
      </div>

      <nav className="vc-hdr-nav" aria-label="Blog primary navigation">
        <div className="vc-hdr-nav-inner">
          <Link href="/" className="vc-home-tile" aria-label="Blog Home" style={{ color: "var(--vc-espresso)" }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="#201817"><path d="M12 3.2 3.2 10.6c-.4.3-.2 1 .4 1H5v8.2c0 .6.4 1 1 1h4.2v-5.5h3.6v5.5H18c.6 0 1-.4 1-1v-8.2h1.4c.6 0 .8-.7.4-1L12 3.2z" /></svg>
          </Link>
          <ul className="vc-nav-list">
            {NAV_LINKS.map((item, idx) => (
              <li key={item.href} style={{ display: "contents" }}>
                <Link className="vc-nav-link" href={item.href}>{item.label}</Link>
                {idx < NAV_LINKS.length - 1 ? <span className="vc-nav-sep" aria-hidden="true" /> : null}
              </li>
            ))}
          </ul>
        </div>
        <div className="vc-nav-flourish" aria-hidden="true">
          <span className="vc-rule-l"><span /><span className="vc-diamond" style={{ marginLeft: 4 }} /></span>
          <span style={{ color: "var(--vc-antique-gold)", background: "var(--vc-espresso)", padding: "1px 7px", borderRadius: 999, display: "inline-flex" }}>
            <LotusSvg w={30} />
          </span>
          <span className="vc-rule-r"><span className="vc-diamond" style={{ marginRight: 4 }} /><span /></span>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`vc-mob-drawer${drawerOpen ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Mobile navigation">
        <div className="vc-mob-backdrop" onClick={() => setDrawerOpen(false)} />
        <aside className="vc-mob-panel">
          <div className="vc-mob-dh">
            <strong>VastuCart Blog</strong>
            <button type="button" className="vc-mob-close" onClick={() => setDrawerOpen(false)} aria-label="Close menu">×</button>
          </div>
          <nav className="vc-mob-dnav">
            <ul>
              <li><Link href="/" onClick={() => setDrawerOpen(false)}>Home</Link></li>
              {NAV_LINKS.map((item) => (
                <li key={`m-${item.href}`}>
                  <Link href={item.href} onClick={() => setDrawerOpen(false)}>{item.label}</Link>
                </li>
              ))}
              <li><Link href="/editorial-standards" onClick={() => setDrawerOpen(false)}>Editorial Standards</Link></li>
              <li><Link href="/classical-sources" onClick={() => setDrawerOpen(false)}>Classical Sources</Link></li>
              <li><Link href="/glossary" onClick={() => setDrawerOpen(false)}>Sanskrit Glossary</Link></li>
            </ul>
            <a href="https://kundali.vastucart.in" className="vc-mob-dcta">Free Birth Chart →</a>
          </nav>
          <div className="vc-mob-dfoot"><a href="mailto:hi@vastucart.in">hi@vastucart.in</a></div>
        </aside>
      </div>
    </header>
  );
}
