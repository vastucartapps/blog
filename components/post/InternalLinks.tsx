"use client";

import Link from "next/link";
import type { InternalLinksData } from "@/lib/types";

interface Props {
  eyebrow?: string;
  heading?: string;
  data: InternalLinksData;
}

function ToolGlyph({ label }: { label: string }) {
  const s = label.toLowerCase();
  if (s.includes("kundali") || s.includes("chart")) {
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 3l18 18M21 3 3 21M12 3l9 9-9 9-9-9 9-9Z" /></svg>;
  }
  if (s.includes("gem") || s.includes("emerald") || s.includes("ruby") || s.includes("panna")) {
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M6 3h12l4 6-10 12L2 9l4-6Z" /><path d="M2 9h20M12 21 8 9l4-6 4 6-4 12Z" /></svg>;
  }
  if (s.includes("muhurta") || s.includes("date") || s.includes("calendar")) {
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 9h18" /></svg>;
  }
  if (s.includes("today") || s.includes("rashi") || s.includes("moon") || s.includes("horoscope")) {
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M18 14.5A7 7 0 0 1 9.5 6a7 7 0 0 1 .4-2.3A8 8 0 1 0 20.3 14.1a7 7 0 0 1-2.3.4Z" /></svg>;
  }
  if (s.includes("child") || s.includes("name") || s.includes("santan")) {
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M12 3c2 3.5 3 6.5 3 9 0 1.6-.5 2.8-1.2 3.7 1.6-.7 3.2-1.9 4.5-3.7.3 3-.2 5.6-1.7 7.6-1 1.4-2.5 2.4-4.6 3-2.1-.6-3.6-1.6-4.6-3-1.5-2-2-4.6-1.7-7.6 1.3 1.8 2.9 3 4.5 3.7-.7-.9-1.2-2.1-1.2-3.7 0-2.5 1-5.5 3-9Z" /></svg>;
  }
  if (s.includes("consult") || s.includes("personal") || s.includes("jyotishi")) {
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" /></svg>;
  }
  if (s.includes("navagraha") || s.includes("hub") || s.includes("deity")) {
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><circle cx="12" cy="12" r="3" /><circle cx="5" cy="5" r="1.5" /><circle cx="19" cy="5" r="1.5" /><circle cx="5" cy="19" r="1.5" /><circle cx="19" cy="19" r="1.5" /><circle cx="12" cy="4" r="1.5" /><circle cx="12" cy="20" r="1.5" /></svg>;
  }
  if (s.includes("saraswati") || s.includes("study") || s.includes("education")) {
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M2 5h8a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H2V5Z" /><path d="M22 5h-8a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h8V5Z" /></svg>;
  }
  if (s.includes("stotram") || s.includes("stotra") || s.includes("mantra")) {
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M12 3v18M5 8h14M7 14h10M9 18h6" /></svg>;
  }
  if (s.includes("store") || s.includes("shop") || s.includes("source")) {
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M6 8h12l1.2 12a1.5 1.5 0 0 1-1.5 1.6H6.3A1.5 1.5 0 0 1 4.8 20L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>;
  }
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" /></svg>;
}

export function InternalLinks({ eyebrow = "VastuCart Tools Network", heading, data }: Props) {
  return (
    <section aria-label={heading || data.title || "Related Tools"}>
      {eyebrow ? <div className="ba-sec-eyebrow"><span>{eyebrow}</span></div> : null}
      {(heading || data.title) ? <h2 className="ba-card-h2">{heading || data.title}</h2> : null}
      {data.intro ? <p className="ba-prose-body" style={{ marginBottom: 16 }}>{data.intro}</p> : null}
      <div className="ba-tools-grid">
        {data.tools.map((l, i) => {
          const isExt = /^https?:\/\//.test(l.url);
          const content = (
            <>
              <span className="ba-tool-ico" aria-hidden="true">
                <ToolGlyph label={l.label} />
              </span>
              <div className="ba-tool-body">
                <strong>{l.label}</strong>
                {l.sub ? <span>{l.sub}</span> : null}
              </div>
              <span className="ba-tool-arr" aria-hidden="true">→</span>
            </>
          );
          return isExt ? (
            <a key={`${l.url}-${i}`} href={l.url} className="ba-tool-card" target="_blank" rel="noopener noreferrer">
              {content}
            </a>
          ) : (
            <Link key={`${l.url}-${i}`} href={l.url} className="ba-tool-card">
              {content}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
