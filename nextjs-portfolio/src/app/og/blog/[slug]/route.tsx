import { ImageResponse } from "next/og";
import { getPostBySlug, getPublishedPosts } from "@/lib/content/blog";

// Share images for articles. The covers are square, which social previews crop
// badly, so each article gets a 1200x630 card made at build time.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedPosts().map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return new Response("Not found", { status: 404 });
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(150deg, #2b56e8, #14245e)",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: 72,
          width: "100%",
        }}
      >
        <div style={{ display: "flex", fontSize: 68, fontWeight: 800, letterSpacing: -2.5, lineHeight: 1.1 }}>{post.frontmatter.title}</div>
        <div style={{ display: "flex", fontSize: 30, justifyContent: "space-between", opacity: 0.85 }}>
          <span>Salmen Khelifi</span>
          <span>khelifi-salmen.com</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
