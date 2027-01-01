"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function SearchForm({ initialQuery }: { initialQuery: string }) {
  const router = useRouter();
  const [q, setQ] = useState(initialQuery);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = q.trim();
    if (!trimmed) return;
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <form
      onSubmit={onSubmit}
      role="search"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        maxWidth: 540,
        background: "var(--card-cream)",
        padding: "5px 5px 5px 18px",
        borderRadius: 999,
        border: "1.25px solid #b08d57",
        boxShadow: "0 8px 20px rgba(44, 22, 16, 0.08)",
      }}
    >
      <input
        name="q"
        type="search"
        placeholder="Search by planet, house, lagna, life path..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Search articles"
        style={{
          flex: 1,
          minWidth: 0,
          background: "transparent",
          border: "none",
          outline: "none",
          padding: "9px 4px",
          color: "#2c1618",
          fontSize: 15,
        }}
      />
      <button
        type="submit"
        style={{
          height: 40,
          padding: "0 22px",
          borderRadius: 999,
          border: "1px solid #c99e57",
          background: "linear-gradient(180deg, #6d1820 0%, #4e0f13 100%)",
          color: "#fdf5e4",
          fontFamily: "var(--font-display, 'Cormorant Garamond', Georgia, serif)",
          fontSize: 15,
          fontWeight: 700,
          cursor: "pointer",
          whiteSpace: "nowrap",
        }}
      >
        Search
      </button>
    </form>
  );
}
