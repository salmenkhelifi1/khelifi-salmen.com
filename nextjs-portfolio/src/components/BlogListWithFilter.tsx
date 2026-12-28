"use client";

import { useState } from "react";
import Link from "next/link";

export type BlogListItem = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: string;
  updated?: string;
};

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

/** All articles on one page, so every article has a plain link. */
export default function BlogListWithFilter({ posts }: { posts: BlogListItem[] }) {
  const [active, setActive] = useState("All");
  const categories = ["All", ...new Set(posts.map((post) => post.category))];
  const visible = active === "All" ? posts : posts.filter((post) => post.category === active);

  return (
    <>
      <div role="group" aria-label="Filter articles" className="k-filters">
        {categories.map((category) => (
          <button key={category} type="button" aria-pressed={active === category} onClick={() => setActive(category)}>
            {category}
          </button>
        ))}
      </div>
      <ul className="k-index" aria-live="polite">
        {visible.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="k-post">
              <span>
                <h2 className="text-h3">{post.title}</h2>
                <span className="k-muted mt-2 block">{post.excerpt}</span>
              </span>
              <span className="k-card-meta">
                {post.readingTime}
                {post.updated && <time className="block" dateTime={post.updated}>{formatDate(post.updated)}</time>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
