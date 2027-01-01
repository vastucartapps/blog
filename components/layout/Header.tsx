import { HeaderClient } from "./HeaderClient";
import { CATEGORIES } from "@/lib/categories";
import { getPublishedPosts } from "@/lib/content";

/** Counts the articles on the server, so the bar is right after every new article. */
export function Header() {
  return (
    <HeaderClient
      articles={getPublishedPosts().length}
      categories={CATEGORIES.length}
      subcategories={CATEGORIES.reduce((n, c) => n + c.subcategories.length, 0)}
    />
  );
}
