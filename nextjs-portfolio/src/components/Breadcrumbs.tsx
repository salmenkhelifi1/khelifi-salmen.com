import Link from "next/link";
import { breadcrumbJsonLd, siteUrl } from "@/data/schema";

/** Visible breadcrumb plus its structured data, so the two never disagree. */
export default function Breadcrumbs({
  name,
  path,
  parent,
  jsonLd = true,
}: {
  name: string;
  path: string;
  parent?: { name: string; path: string };
  /** False on pages whose own structured data already holds the breadcrumb. */
  jsonLd?: boolean;
}) {
  const items = [{ name: "Home", path: "/" }, ...(parent ? [parent] : []), { name, path }];
  return (
    <nav aria-label="Breadcrumb" className="k-crumbs">
      {jsonLd && <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd(items.map((item) => ({ name: item.name, url: `${siteUrl}${item.path === "/" ? "" : item.path}` })))),
        }}
      />}
      <ol>
        {items.map((item, index) => (
          <li key={item.path}>
            {index < items.length - 1 ? <Link href={item.path}>{item.name}</Link> : <span aria-current="page">{item.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
