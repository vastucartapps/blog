"use client";

import { useEffect, useState } from "react";

export interface TocHeading {
  id: string;
  label: string;
}

interface Props {
  headings: TocHeading[];
}

export function ArticleTocClient({ headings }: Props) {
  const [activeId, setActiveId] = useState<string>("article-top");
  const [pct, setPct] = useState<number>(0);

  useEffect(() => {
    const updateProgress = () => {
      const el = document.getElementById("article-content");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight * 0.6);
      const scrolled = Math.max(0, -rect.top);
      setPct(Math.min(100, Math.round((scrolled / total) * 100)));
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || !headings.length) return;
    const ids = ["article-top", ...headings.map((h) => h.id)];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 },
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [headings]);

  return (
    <aside className="ba-toc-wrap" aria-label="Table of contents">
      <div className="ba-toc">
        <div className="ba-toc-lotus" aria-hidden="true">
          <svg width="26" height="16" viewBox="0 0 84 52" fill="none">
            <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M42 5 C36.5 15 35.5 27 42 39 C48.5 27 47.5 15 42 5 Z" />
              <path d="M42 39 C33.5 31 29.5 21 31.5 11.5 C36.5 16 40 26 42 39 Z" />
              <path d="M42 39 C50.5 31 54.5 21 52.5 11.5 C47.5 16 44 26 42 39 Z" />
              <path d="M42 40.5 C29.5 36.5 20.5 28 16.5 18 C25 19.5 33.5 26 40.5 39" />
              <path d="M42 40.5 C54.5 36.5 63.5 28 67.5 18 C59 19.5 50.5 26 43.5 39" />
            </g>
          </svg>
        </div>
        <h2>On This Page</h2>
        <div className="ba-prog-row">
          <span>Reading Progress</span>
          <strong>{pct}%</strong>
        </div>
        <div className="ba-prog-track" aria-hidden="true">
          <div className="ba-prog-fill" style={{ width: `${pct}%` }} />
        </div>
        <ul className="bl-toc-list">
          <li>
            <a
              className={`bl-toc-link${activeId === "article-top" ? " is-active" : ""}`}
              href="#article-top"
              onClick={() => setActiveId("article-top")}
            >
              In Brief
            </a>
          </li>
          {headings.map((h) => (
            <li key={h.id}>
              <a
                className={`bl-toc-link${activeId === h.id ? " is-active" : ""}`}
                href={`#${h.id}`}
                onClick={() => setActiveId(h.id)}
              >
                {h.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
