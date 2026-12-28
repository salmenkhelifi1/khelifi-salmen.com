import type { Metadata } from "next";
import { siteUrl, socialImage, twitterImage } from "@/data/schema";

const RSS = { "application/rss+xml": "/feed.xml" };

/**
 * Metadata for one page. A page-level `openGraph` or `alternates` replaces the
 * layout's object, so site name, locale and the RSS link are repeated here.
 */
export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  canonical?: string;
  image?: { url: string; alt?: string; width?: number; height?: number };
  article?: { publishedTime?: string; modifiedTime?: string; authors?: string[] };
  index?: boolean;
}): Metadata {
  const { title, description, path } = input;
  const url = input.canonical ?? `${siteUrl}${path}`;
  const shared = { title, description, url, siteName: "Salmen Khelifi", locale: "en_US", images: [input.image ?? socialImage] };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: input.canonical ?? path, types: RSS },
    openGraph: input.article ? { ...shared, type: "article", ...input.article } : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [input.image ?? twitterImage] },
    ...(input.index === undefined ? {} : { robots: { index: input.index, follow: true } }),
  };
}

const TITLE_MIN = 50;
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

function normalize(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function truncateAtWord(value: string, max: number, min: number) {
  if (value.length <= max) return value;
  const boundary = value.lastIndexOf(" ", max);
  return value.slice(0, boundary >= min ? boundary : max).trim();
}

export function createSeoTitle(primary: string, ...context: string[]) {
  const parts = [...new Set([primary, ...context].map(normalize).filter(Boolean))];
  let title = truncateAtWord(parts.shift() || "", TITLE_MAX, TITLE_MIN);

  // Append context parts only when they fit whole, and skip the ones that do
  // not. Slicing a part to fit is what produced titles like
  // "FoundPeers | Salmen Khelifi | An" — the project tagline cut to one word.
  // A title short of TITLE_MIN reads better than one ending in a fragment.
  while (title.length < TITLE_MIN && parts.length) {
    const candidate = `${title} | ${parts.shift()}`;
    if (candidate.length <= TITLE_MAX) {
      title = candidate;
    }
  }

  return title;
}

function finishSentence(value: string) {
  return /[.!?]$/.test(value) ? value : `${value}.`;
}

// Descriptions get quoted verbatim by AI answer engines, so a cut has to land
// on a clause boundary and read as a finished thought, not a dangling fragment.
function truncateAtClause(value: string, max: number) {
  if (value.length <= max) return finishSentence(value);
  const punctuation = Math.max(
    value.lastIndexOf(".", max - 1),
    value.lastIndexOf("!", max - 1),
    value.lastIndexOf("?", max - 1),
    value.lastIndexOf(",", max - 1),
    value.lastIndexOf(";", max - 1),
    value.lastIndexOf(":", max - 1),
  );
  if (punctuation > 0) {
    const ending = value[punctuation];
    return /[.!?]/.test(ending)
      ? value.slice(0, punctuation + 1).trim()
      : `${value.slice(0, punctuation).trim()}.`;
  }
  return finishSentence(truncateAtWord(value, max - 1, 1));
}

export function createSeoDescription(content: string) {
  return truncateAtClause(normalize(content), DESCRIPTION_MAX);
}
