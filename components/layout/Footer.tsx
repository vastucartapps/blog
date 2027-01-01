import { FooterClient } from "./FooterClient";
import { getPublishedPosts } from "@/lib/content";

export function Footer() {
  return <FooterClient articles={getPublishedPosts().length} />;
}
