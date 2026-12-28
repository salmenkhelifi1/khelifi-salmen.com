"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export type BlogListItem = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  cover?: string;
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
      <div className="k-cards" aria-live="polite">
        {visible.map((post, index) => (
          <article key={post.slug} className="k-card">
            <Link href={`/blog/${post.slug}`} className="k-card-link">
              {post.cover && (
                <span className="k-card-pic">
                  <Image
                    src={post.cover}
                    alt=""
                    fill
                    loading={index === 0 ? "eager" : "lazy"}
                    sizes={index === 0 ? "(max-width: 1280px) 100vw, 80rem" : "(max-width: 700px) 100vw, 40rem"}
                    className="object-cover"
                  />
                </span>
              )}
              <h2 className="text-h3">{post.title}</h2>
              <span className="k-muted mt-2 block">{post.excerpt}</span>
              <span className="k-card-meta">
                {post.category}, {post.readingTime}
                {post.updated && <>, <time dateTime={post.updated}>{formatDate(post.updated)}</time></>}
              </span>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
