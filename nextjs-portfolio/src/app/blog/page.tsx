import BlogListWithFilter from "@/components/BlogListWithFilter";
import Breadcrumbs from "@/components/Breadcrumbs";
import ClosingBand from "@/components/ClosingBand";
import SectionContainer from "@/components/SectionContainer";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { collectionJsonLd } from "@/data/schema";
import { getIndexablePublishedPosts } from "@/lib/content/blog";
import { pageMetadata } from "@/lib/seo";

const title = "App & Web Development Guides | Salmen Khelifi";
const description =
  "Plain guides on hiring an app developer, choosing Flutter or React Native, website costs, online stores and safe AI code, written from real projects.";

export const metadata = pageMetadata({ title, description, path: "/blog" });

export default function BlogIndexPage() {
  const posts = getIndexablePublishedPosts()
    .map(({ frontmatter, readingTime, slug }) => ({
    slug,
    title: frontmatter.title,
    excerpt: frontmatter.excerpt,
    category: frontmatter.category,
    readingTime: readingTime.text,
    updated: frontmatter.updatedAt ?? frontmatter.publishedAt,
  }))
    .sort((a, b) => (b.updated ?? "").localeCompare(a.updated ?? ""));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionJsonLd({ name: title, description, path: "/blog", items: posts.map((post) => ({ name: post.title, path: `/blog/${post.slug}` })) })),
        }}
      />
      <SiteHeader />
      <main id="main-content" className="k-main">
        <SectionContainer>
          <Breadcrumbs name="Blog" path="/blog" />
          <h1 className="k-h1 k-h1-page mt-4 max-w-4xl">Guides for people who need an app or a website built.</h1>
          <p className="k-lead">What to ask, what it depends on and what usually goes wrong, based on projects I have worked on.</p>
          <BlogListWithFilter posts={posts} />
        </SectionContainer>
      </main>
      <ClosingBand placement="blog" />
      <SiteFooter />
    </>
  );
}
