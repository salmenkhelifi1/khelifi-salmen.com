"use client";

import { useState } from "react";
import Image from "next/image";
import { ProjectCardLink } from "@/components/TrackedCta";

export type WorkItem = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  image?: string;
  status?: string;
  statusLabel?: string;
};

/** Filterable project cards. Gets only the fields it shows, not the case studies. */
export default function WorkGrid({ items, categories }: { items: WorkItem[]; categories: string[] }) {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? items : items.filter((item) => item.category === active);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="k-filters">
        {["All", ...categories].map((category) => (
          <button key={category} type="button" aria-pressed={active === category} onClick={() => setActive(category)}>
            {category}
          </button>
        ))}
      </div>
      <div className="k-cards" aria-live="polite">
        {visible.map((item, index) => (
          <article key={item.slug} className="k-card">
            <ProjectCardLink
              projectSlug={item.slug}
              projectName={item.title}
              destination={`/projects/${item.slug}`}
              placement="work"
              captureId={`project-card-${item.slug}`}
            >
              {item.image && (
                <span className="k-card-pic">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    loading={index === 0 ? "eager" : "lazy"}
                    sizes={index === 0 ? "(max-width: 1280px) 100vw, 80rem" : "(max-width: 700px) 100vw, 40rem"}
                    className="object-cover object-top"
                  />
                </span>
              )}
              <span className="k-card-head">
                <h2 className="text-h3">{item.title}</h2>
                {item.statusLabel && <span className="k-row-status" data-status={item.status}>{item.statusLabel}</span>}
              </span>
              <span className="k-muted block">{item.tagline}</span>
            </ProjectCardLink>
          </article>
        ))}
      </div>
    </>
  );
}
