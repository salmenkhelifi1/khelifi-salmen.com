import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteUrl } from "@/data/schema";
import { services } from "@/data/services";
import { getIndexablePublishedPosts } from "@/lib/content/blog";

/**
 * lastModified is only given where a real content date is recorded. Search
 * engines stop trusting the field when every page changes on every deploy, so
 * update a date here only when the visible content of that page changes.
 */
const pages: [path: string, updated?: string][] = [
  ["", "2026-12-28"],
  ["/work", "2026-12-28"],
  ...services.map((service): [string, string] => [`/${service.slug}`, "2026-12-28"]),
  ["/pricing", "2026-12-28"],
  ["/about", "2026-12-28"],
  ["/contact", "2026-12-28"],
  ["/resume", "2026-12-28"],
  ["/blog", "2026-12-28"],
  ["/checklist"],
  ["/resources", "2026-12-28"],
  ["/guides/ai-code-security-prompt-pack"],
  ["/guides/ai-coding-setup", "2026-12-28"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, updated?: string) => ({
    url: `${siteUrl}${path}`,
    ...(updated ? { lastModified: updated } : {}),
  });

  return [
    ...pages.map(([path, updated]) => entry(path, updated)),
    ...projects.map((project) => entry(`/projects/${project.slug}`, project.updatedAt)),
    ...getIndexablePublishedPosts()
      .filter(({ slug, frontmatter }) => !frontmatter.canonicalUrl || frontmatter.canonicalUrl === `${siteUrl}/blog/${slug}`)
      .map(({ slug, frontmatter }) => entry(`/blog/${slug}`, frontmatter.updatedAt || frontmatter.publishedAt)),
  ];
}
