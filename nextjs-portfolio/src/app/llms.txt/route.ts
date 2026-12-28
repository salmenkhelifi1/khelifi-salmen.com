import fs from "fs";
import path from "path";
import { homeWork } from "@/data/homepage";
import { getProject } from "@/data/projects";
import { siteUrl } from "@/data/schema";
import { services } from "@/data/services";
import { getFeedPosts } from "@/lib/content/feed";

export const dynamic = "force-static";

// Hand-written intro lives in content/llms/llms-base.txt. Everything else is
// generated from the site data at build time so it never goes stale.
export function GET() {
  const base = fs
    .readFileSync(path.join(process.cwd(), "content", "llms", "llms-base.txt"), "utf8")
    .trimEnd();

  const posts = getFeedPosts()
    .map(
      ({ frontmatter: f, slug }) =>
        `- [${f.title}](${siteUrl}/blog/${slug}): ${f.seoDescription || f.excerpt}`,
    )
    .join("\n");

  const work = homeWork
    .map((slug) => getProject(slug))
    .filter((project) => project !== undefined)
    .map((project) => `- [${project.title}](${siteUrl}/projects/${project.slug}): ${project.tagline}`)
    .join("\n");

  const body = `${base}

## Services

${services.map((service) => `- [${service.name}](${siteUrl}/${service.slug}): ${service.description}`).join("\n")}

## Main pages

- [Work](${siteUrl}/work): All projects, with status and my part in each.
- [Pricing](${siteUrl}/pricing): How projects are priced and what changes the price.
- [About](${siteUrl}/about): Experience, way of working and client reviews.
- [Résumé](${siteUrl}/resume): Professional experience and skills.
- [Contact](${siteUrl}/contact): Contact form, email and booking link.
- [Everything in one text file](${siteUrl}/llms-full.txt)

## Selected projects

${work}

## Blog

RSS feed: ${siteUrl}/feed.xml

${posts}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
