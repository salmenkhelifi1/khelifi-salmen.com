import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ClosingBand from "@/components/ClosingBand";
import SectionContainer from "@/components/SectionContainer";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getProject, type Project } from "@/data/projects";
import { articleJsonLd, siteUrl } from "@/data/schema";
import { getService, type Service } from "@/data/services";
import { getIndexablePublishedPosts, getPostBySlug, getPublishedPosts, type BlogPost } from "@/lib/content/blog";
import { createSeoDescription, createSeoTitle, pageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

/** Service page an article leads to. First match wins. */
const topics: [RegExp, string][] = [
  [/\b(flutter|react native|mobile|app developer|ios|android)\b/i, "mobile-app-developer"],
  [/\b(woocommerce|e-?commerce|store|checkout)\b/i, "ecommerce-developer"],
  [/\b(automation|automate|workflow)\b/i, "ai-automation-developer"],
  [/\b(apis?|payments?|backend|stripe|webhooks?)\b/i, "api-integration-developer"],
];

function serviceForPost(post: BlogPost): Service {
  const text = `${post.slug.replace(/-/g, " ")} ${post.frontmatter.category} ${post.frontmatter.tags.join(" ")}`;
  return getService(topics.find(([pattern]) => pattern.test(text))?.[1] ?? "saas-developer");
}

/** Up to three other articles: same service first, then the newest. */
function relatedArticles(post: BlogPost, service: Service): BlogPost[] {
  const others = getIndexablePublishedPosts().filter((other) => other.slug !== post.slug);
  const same = others.filter((other) => serviceForPost(other).slug === service.slug);
  return [...same, ...others.filter((other) => !same.includes(other))].slice(0, 3);
}

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

function firstArticleParagraph(content: string) {
  return content
    .replace(/```[\s\S]*?```/g, "")
    .split(/\n\s*\n/)
    .map((part) =>
      part
        .replace(/^#{1,6}\s+.*$/gm, "")
        .replace(/^>\s?/gm, "")
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/<[^>]+>/g, " ")
        .replace(/[*_`]/g, " ")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .find((part) => part.length >= 80) || "";
}

export async function generateStaticParams() {
  const posts = getPublishedPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return {};
  }

  const title = createSeoTitle(
    post.frontmatter.seoTitle || post.frontmatter.title,
    post.frontmatter.category,
    "Salmen Khelifi",
  );
  const descriptionSource = [
    post.frontmatter.seoDescription,
    post.frontmatter.excerpt,
  ].find(
    (value) => value && value !== post.frontmatter.title && value.length >= 80,
  )
    || firstArticleParagraph(post.content)
    || `An article by Salmen Khelifi about ${post.frontmatter.title}.`;
  const description = createSeoDescription(descriptionSource);
  const { publishedAt, updatedAt, author, canonicalUrl, coverAlt, indexable } = post.frontmatter;
  return pageMetadata({
    title,
    description,
    path: `/blog/${post.slug}`,
    canonical: canonicalUrl || `${siteUrl}/blog/${post.slug}`,
    image: { url: `${siteUrl}/og/blog/${post.slug}`, alt: coverAlt ?? post.frontmatter.title, width: 1200, height: 630 },
    article: { publishedTime: publishedAt, modifiedTime: updatedAt || publishedAt, authors: [author] },
    index: indexable,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  let MDXContent: React.ComponentType;
  try {
    const mdxModule = await import(`../../../../content/blog/${slug}.mdx`);
    MDXContent = mdxModule.default;
  } catch {
    notFound();
  }

  const jsonLd = articleJsonLd(post);
  const relatedProjects = post.frontmatter.relatedCaseStudies
    .map(getProject)
    .filter((project): project is Project => Boolean(project));
  const service = serviceForPost(post);
  const related = relatedArticles(post, service);
  const { title, excerpt, cover, coverAlt, author, publishedAt, updatedAt } = post.frontmatter;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <main id="main-content" className="k-main">
        <SectionContainer>
          <article className="k-article">
            <Breadcrumbs name={title} path={`/blog/${slug}`} parent={{ name: "Blog", path: "/blog" }} jsonLd={false} />
            <header>
              <h1 className="k-h1 k-h1-page">{title}</h1>
              <p className="k-lead">{excerpt}</p>
              <p className="k-byline">
                By <Link className="k-inline" href="/about">{author}</Link>
                {publishedAt && <>, published <time dateTime={publishedAt}>{formatDate(publishedAt)}</time></>}
                {updatedAt && updatedAt !== publishedAt && <>, updated <time dateTime={updatedAt}>{formatDate(updatedAt)}</time></>}
                . {post.readingTime.text}.
              </p>
            </header>
            {cover && (
              <div className="k-shot k-article-cover">
                <Image src={cover} alt={coverAlt || title} fill priority sizes="(max-width: 900px) 100vw, 52rem" className="object-cover" />
              </div>
            )}
            <div className="blog-article-content k-article-body">
              <MDXContent />
            </div>
          </article>

          <div className="k-article">
            <section className="k-section" aria-labelledby="article-service-heading">
              <h2 id="article-service-heading" className="k-h2">Need this done for you?</h2>
              <p className="k-lead">{service.description}</p>
              <div className="k-actions">
                <Link href={`/${service.slug}`} className="cta-button cta-secondary">
                  {service.name} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </section>

            <section className="k-section" aria-labelledby="related-heading">
              <h2 id="related-heading" className="k-h2 mb-6">Read next</h2>
              <ul className="k-links">
                {related.map((other) => (
                  <li key={other.slug}>
                    <Link href={`/blog/${other.slug}`}>{other.frontmatter.title} <ArrowRight aria-hidden="true" /></Link>
                  </li>
                ))}
                {relatedProjects.map((project) => (
                  <li key={project.slug}>
                    <Link href={`/projects/${project.slug}`}>Case study: {project.title} <ArrowRight aria-hidden="true" /></Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </SectionContainer>
      </main>
      <ClosingBand placement="blog_post" />
      <SiteFooter />
    </>
  );
}
