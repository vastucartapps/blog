import type { ArticlePost } from "../types";
import { getCategory, getSubcategory } from "../categories";
import {
  BLOG_ENTITY_REF,
  BLOG_WEBSITE_REF,
  personId,
  type SchemaEntity,
} from "./constants";
import { buildBlogPostingSchemas } from "./blogPosting";
import { buildBreadcrumbListSchema } from "./breadcrumbList";
import { buildFAQPageSchema } from "./faqPage";
import { buildHowToSchemas } from "./howTo";
import { buildDefinedTermSchemas, type DefinedTermEntry } from "./definedTerm";
import { buildImageObjectSchemas, type ImageManifestEntry } from "./imageObject";
import { withPage } from "../site-pages";
import { buildSpeakableSchema } from "./speakableSpec";
import { shortAnswerOf, speakableSelectorsFor } from "../short-answer";
import { buildRecipeSchema } from "./recipe";
import { buildEventSchema } from "./event";
import { buildGemstoneCourseSchema } from "./course";
import {
  buildConsultationServiceSchemas,
  CONSULTATION_SERVICE_REF,
} from "./service";
import { buildPersonSchema } from "./person";
import { buildReviewerOrgSchema } from "./reviewer";
import { SITE_URL } from "../utils";

// ─────────────────────────────────────────────────────────────────
// buildPostSchema(post) — the single entry point used by the post
// route. Returns a flat, deduped array of JSON-LD entities, each
// with its own @id. The route emits one <script> tag per entity.
//
// Key design:
//   • Organization is referenced by @id only (contract §5.2).
//     The canonical Organization is emitted by vastucart.in.
//   • WebSite + Blog are referenced by @id. Their canonical
//     declaration lives on the blog home page (app/page.tsx).
//   • Person is referenced by @id. The canonical Person declaration
//     lives on /authors/{slug}. We still emit a Person on post pages
//     so the article can be independently indexed with author context.
//   • WebPage wraps the Article and carries cross-ref properties
//     (isPartOf, about, breadcrumb) — Article itself only carries
//     article-legal fields.
//   • Service is referenced by @id, declared on its own route.
//     On post pages we only emit the @id pointer, never the full
//     Service (prevents duplicate emission).
//   • FAQ/HowTo/Recipe/Event/Course all gate on real data and
//     return null when their source block is absent or thin.
// ─────────────────────────────────────────────────────────────────

interface SchemaPostExtras {
  defined_terms?: DefinedTermEntry[];
  image_manifest?: ImageManifestEntry[];
}

export function buildPostSchema(post: ArticlePost): SchemaEntity[] {
  const entities: SchemaEntity[] = [];
  const extras = post as ArticlePost & SchemaPostExtras;

  const { webPage, blogPosting, url, pageId, articleId } =
    buildBlogPostingSchemas(post);

  entities.push(webPage);
  entities.push(blogPosting);

  // Breadcrumb — always relative to the base URL, not the #webpage fragment
  const cat = getCategory(post.category);
  const sub = getSubcategory(post.category, post.subcategory);
  const breadcrumb = buildBreadcrumbListSchema(
    [
      { name: cat?.label ?? post.category, url: `/${post.category}` },
      {
        name: sub?.label ?? post.subcategory,
        url: `/${post.category}/${post.subcategory}`,
      },
      { name: post.title, url: `/${post.category}/${post.subcategory}/${post.slug}` },
    ],
    url
  );
  if (breadcrumb) entities.push(breadcrumb);

  // FAQ
  const faqBlock = post.content.find((b) => b.type === "faq");
  if (faqBlock && faqBlock.type === "faq") {
    const faq = buildFAQPageSchema(faqBlock.items, url);
    if (faq) entities.push(faq);
  }

  // Person — the author of this post. The ProfilePage for that author lives
  // on the author's own page, not on every article they wrote.
  const person = buildPersonSchema(post.author_id);
  if (person) entities.push(person);

  // Reviewer Organization — emit when post declares a reviewer_id
  if (post.reviewer_id) {
    const reviewerOrg = buildReviewerOrgSchema(post.reviewer_id);
    if (reviewerOrg) entities.push(reviewerOrg);
  }

  // Defined terms (Sanskrit glossary)
  entities.push(...buildDefinedTermSchemas(extras.defined_terms));

  // HowTo × N
  entities.push(...buildHowToSchemas(post.content, url));

  // Consultation service — emit full definition once per post (with
  // WebPage wrapper). The @id is stable so duplicate @id dedupe
  // collapses siblings if ever duplicated elsewhere.
  entities.push(...buildConsultationServiceSchemas());
  // Reference the service from the post WebPage to wire the cross-ref.
  const webPageWithService = {
    ...webPage,
    mentions: [
      ...(Array.isArray((webPage as SchemaEntity).mentions)
        ? ((webPage as SchemaEntity).mentions as SchemaEntity[])
        : []),
      CONSULTATION_SERVICE_REF,
    ],
  };
  const webPageIdx = entities.findIndex((e) => e["@id"] === pageId);
  if (webPageIdx >= 0) entities[webPageIdx] = webPageWithService;

  // SpeakableSpecification
  entities.push(buildSpeakableSchema(url, speakableSelectorsFor(post)));

  // The short answer as a thing in the graph, not only as text on the page. `text` is exactly the opening
  // sentences the reader sees and `cssSelector` points at the element holding them, so an extractor can
  // check one against the other. The reader-facing heading is whatever the article wrote; the name here is
  // the one machines index under.
  const answer = shortAnswerOf(post);
  if (answer) {
    entities.push({
      "@context": "https://schema.org",
      "@type": "WebPageElement",
      "@id": `${url}#tldr`,
      name: "TL;DR",
      alternateName: answer.label,
      text: answer.text,
      cssSelector: "#tldr",
      isPartOf: { "@id": pageId },
    } as SchemaEntity);
  }

  // Images × N
  entities.push(...buildImageObjectSchemas(post.slug, extras.image_manifest));

  // Related-posts ItemList
  const relatedBlock = post.content.find((b) => b.type === "related-posts");
  const related = relatedBlock?.type === "related-posts" ? withPage(relatedBlock.posts) : [];
  if (related.length > 0) {
    entities.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${url}#related`,
      numberOfItems: related.length,
      itemListElement: related.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.title,
        url: p.href.startsWith("http") ? p.href : `${SITE_URL}${p.href}`,
      })),
    });
  }

  // No Dataset: the dasha table is page content, not a downloadable data set.
  // The previous node's DataDownload pointed at the article's own HTML page.

  // Recipe — puja-vidhi posts
  const recipe = buildRecipeSchema(
    post,
    { "@id": personId(post.author_id) },
    url
  );
  if (recipe) entities.push(recipe);

  // Event — festival posts
  const event = buildEventSchema(post, url, url);
  if (event) entities.push(event);

  // Course — gemstone wearing ritual
  const course = buildGemstoneCourseSchema(post, url, url);
  if (course) entities.push(course);

  // Dedupe by @id
  const seen = new Set<string>();
  return entities.filter((e) => {
    const id = (e["@id"] ?? `${e["@type"]}`) as string;
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

export { BLOG_WEBSITE_REF, BLOG_ENTITY_REF };
