// Reads the internal addresses out of one built page, feed or sitemap.
// Used by scripts/check-built-links.ts.

export interface FoundLink {
  /** Path on this site, without query or fragment. */
  address: string;
  kind: "link" | "picture" | "data";
}

const OWN_SITE = /^https?:\/\/blog\.vastucart\.in(?=[/?#]|$)/i;

function decode(value: string): string {
  return value.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
}

/** The path on this site, or null when the address is on another site. */
export function ownPath(raw: string): string | null {
  let value = decode(raw.trim()).replace(OWN_SITE, "");
  if (value === "" && OWN_SITE.test(raw.trim())) value = "/";
  if (!value.startsWith("/") || value.startsWith("//")) return null;
  const [beforeQuery, query = ""] = value.split("#")[0].split("?");
  // The picture optimiser wraps the real file in its own address.
  if (beforeQuery === "/_next/image") {
    const inner = new URLSearchParams(query).get("url");
    return inner ? ownPath(inner) : null;
  }
  const clean = beforeQuery.length > 1 ? beforeQuery.replace(/\/$/, "") : beforeQuery;
  try {
    return decodeURIComponent(clean) || "/";
  } catch {
    return clean || "/";
  }
}

export function extractInternalPaths(text: string): FoundLink[] {
  const found = new Map<string, FoundLink>();
  const add = (raw: string | undefined, kind: FoundLink["kind"]) => {
    const address = raw ? ownPath(raw) : null;
    if (address) found.set(`${kind} ${address}`, { address, kind });
  };

  // Structured data is read on its own: an "@id" is a name, not a link.
  const markup = text.replace(
    /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    (_, json: string) => {
      const walk = (node: unknown, key: string): void => {
        if (Array.isArray(node)) node.forEach((n) => walk(n, key));
        else if (node && typeof node === "object") {
          for (const [k, v] of Object.entries(node)) walk(v, k);
        } else if (typeof node === "string" && key !== "@id" && !node.includes("{")) {
          if (OWN_SITE.test(node)) add(node, "data");
        }
      };
      walk(JSON.parse(json), "");
      return "";
    },
  ).replace(/<script\b(?![^>]*\bsrc=)[^>]*>[\s\S]*?<\/script>/g, "");

  for (const [, tag, attrs] of markup.matchAll(/<([a-z][a-z0-9:]*)\b([^>]*)>/gi)) {
    for (const [, name, value] of attrs.matchAll(/([a-z:-]+)="([^"]*)"/gi)) {
      const attr = name.toLowerCase();
      if (attr === "href") add(value, tag.toLowerCase() === "image" ? "picture" : "link");
      else if (attr === "src" || attr === "poster" || attr === "url") add(value, "picture");
      else if (attr === "srcset" || attr === "imagesrcset") {
        value.split(/,\s+/).forEach((part) => add(part.trim().split(/\s+/)[0], "picture"));
      } else if (attr === "content" && OWN_SITE.test(value)) add(value, "picture");
    }
  }

  // Feeds and sitemaps carry addresses as text, not as attributes.
  if (!/<html/i.test(markup)) {
    for (const [address] of markup.matchAll(/https?:\/\/blog\.vastucart\.in[^\s<>"')\\\]]*/g)) {
      add(address.replace(/[.,;:]+$/, ""), "data");
    }
  }
  return [...found.values()];
}
