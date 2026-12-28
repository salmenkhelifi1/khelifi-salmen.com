import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const siteUrl = "https://www.khelifi-salmen.com";
const authorProfileUrl = `${siteUrl}/resume`;
const appDir = path.join(process.cwd(), ".next", "server", "app");
const machineFiles = ["/llms.txt", "/llms-full.txt", "/services.md", "/pricing.md"];
const errors = [];

function decode(value = "") {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'")
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

function read(file) {
  return fs.readFileSync(path.join(process.cwd(), file), "utf8");
}

function meta(html, attribute, value) {
  return decode(
    html.match(
      new RegExp(`<meta ${attribute}="${value}" content="([^"]*)"`, "i"),
    )?.[1],
  );
}

function hasRobotsDirective(html, directive) {
  return meta(html, "name", "robots")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .includes(directive);
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasNetlifyHeader(config, pathname, name, value) {
  const rule = config.match(
    new RegExp(
      `\\[\\[headers\\]\\]\\s*for\\s*=\\s*"${escapeRegExp(pathname)}"([\\s\\S]*?)(?=\\[\\[headers\\]\\]|$)`,
    ),
  );

  return Boolean(
    rule &&
      new RegExp(
        `^\\s*${escapeRegExp(name)}\\s*=\\s*"${escapeRegExp(value)}"\\s*$`,
        "m",
      ).test(rule[1]),
  );
}

function hasType(value, type) {
  if (Array.isArray(value)) return value.some((item) => hasType(item, type));
  return value && typeof value === "object" && value["@type"] === type;
}

function findType(value, type) {
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = findType(item, type);
      if (found) return found;
    }
    return null;
  }
  if (!value || typeof value !== "object") return null;
  if (value["@type"] === type) return value;
  for (const item of Object.values(value)) {
    const found = findType(item, type);
    if (found) return found;
  }
  return null;
}

function hasKey(value, key) {
  if (Array.isArray(value)) return value.some((item) => hasKey(item, key));
  if (!value || typeof value !== "object") return false;
  return key in value || Object.values(value).some((item) => hasKey(item, key));
}

const serviceSlugs = [...read("src/data/services.ts").matchAll(/^    slug: "([^"]+)",$/gm)].map((match) => match[1]);
const projectSlugs = [...read("src/data/projects.ts").matchAll(/^\s+slug: "([^"]+)",$/gm)]
  .map((match) => match[1]);

const publishedBlogPosts = fs
  .readdirSync(path.join(process.cwd(), "content", "blog"))
  .filter((file) => file.endsWith(".mdx") && !file.startsWith("_"))
  .map((file) => {
    const { data } = matter(read(path.join("content", "blog", file)));
    return {
      slug: file.replace(/\.mdx$/, ""),
      status: data.status,
      indexable: data.indexable !== false,
      canonicalUrl: data.canonicalUrl,
    };
  })
  .filter((post) => post.status === "published");

const indexableBlogPosts = publishedBlogPosts.filter((post) => post.indexable);
const noindexBlogPosts = publishedBlogPosts.filter((post) => !post.indexable);

const routes = [
  { route: "/", file: "index.html", jsonLd: "Person" },
  { route: "/work", file: "work.html", jsonLd: "CollectionPage", breadcrumb: true },
  { route: "/resume", file: "resume.html" },
  { route: "/blog", file: "blog.html", jsonLd: "CollectionPage", breadcrumb: true },
  { route: "/about", file: "about.html", jsonLd: "AboutPage", breadcrumb: true },
  { route: "/pricing", file: "pricing.html", jsonLd: "FAQPage", breadcrumb: true },
  { route: "/contact", file: "contact.html", breadcrumb: true },
  { route: "/checklist", file: "checklist.html" },
  { route: "/resources", file: "resources.html" },
  { route: "/guides/ai-code-security-prompt-pack", file: "guides/ai-code-security-prompt-pack.html" },
  { route: "/guides/ai-coding-setup", file: "guides/ai-coding-setup.html" },
  ...serviceSlugs.flatMap((slug) => [
    { route: `/${slug}`, file: `${slug}.html`, jsonLd: "Service", breadcrumb: true },
  ]),
  { route: "/404", file: "_not-found.html", indexable: false },
  ...projectSlugs.map((slug) => ({
    route: `/projects/${slug}`,
    file: `projects/${slug}.html`,
    jsonLd: "CreativeWork",
    breadcrumb: true,
  })),
  ...publishedBlogPosts.map(({ slug, indexable, canonicalUrl }) => ({
    route: `/blog/${slug}`,
    file: `blog/${slug}.html`,
    jsonLd: "BlogPosting",
    breadcrumb: true,
    indexable,
    canonical: canonicalUrl || `${siteUrl}/blog/${slug}`,
    sitemap: indexable && (!canonicalUrl || canonicalUrl === `${siteUrl}/blog/${slug}`),
  })),
];

const titles = new Map();
const inboundLinks = new Map();
const descriptions = new Map();

for (const page of routes) {
  const file = path.join(appDir, page.file);
  if (!fs.existsSync(file)) {
    errors.push(`${page.route}: generated HTML missing`);
    continue;
  }

  const html = fs.readFileSync(file, "utf8");
  const title = decode(html.match(/<title>(.*?)<\/title>/i)?.[1]);
  const description = meta(html, "name", "description");
  const canonical = decode(html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1]);
  const expectedUrl = page.canonical || `${siteUrl}${page.route === "/" ? "" : page.route}`;

  if (page.indexable === false && !hasRobotsDirective(html, "noindex")) {
    errors.push(`${page.route}: noindex robots directive missing`);
  }
  if (page.indexable !== false && hasRobotsDirective(html, "noindex")) {
    errors.push(`${page.route}: unexpectedly marked noindex`);
  }
  if (page.route === "/" && hasRobotsDirective(html, "index")) {
    errors.push("/: root layout still emits an explicit index robots directive");
  }

  // Homepage title is the canonical positioning line (63 chars), allowed up to 65.
  // Title length only matters for pages meant to appear in search, so it is not
  // enforced on noindex pages. Indexed minimum is 40: shorter clear titles beat
  // titles padded with filler to reach a character count.
  const maxTitle = page.route === "/" ? 65 : 60;
  if (page.indexable !== false && (title.length < 40 || title.length > maxTitle)) {
    errors.push(`${page.route}: title length ${title.length}, expected 40-${maxTitle}`);
  }
  // A complete source-backed description can be shorter than a conventional
  // snippet target; do not pad it with an unrelated fragment to reach 80.
  if (description.length < 40 || description.length > 160) {
    errors.push(`${page.route}: description length ${description.length}, expected 40-160`);
  }
  if (!/[.!?]$/.test(description)) {
    errors.push(`${page.route}: description does not end as a complete sentence`);
  }
  if (canonical !== expectedUrl) {
    errors.push(`${page.route}: canonical is ${canonical || "missing"}`);
  }
  if (meta(html, "property", "og:title") !== title) {
    errors.push(`${page.route}: og:title missing or differs from title`);
  }
  if (meta(html, "property", "og:description") !== description) {
    errors.push(`${page.route}: og:description missing or differs from description`);
  }
  if (meta(html, "property", "og:url") !== expectedUrl) {
    errors.push(`${page.route}: og:url missing or non-canonical`);
  }
  if (!meta(html, "property", "og:image").startsWith(siteUrl)) {
    errors.push(`${page.route}: absolute www og:image missing`);
  }
  if (meta(html, "name", "twitter:card") !== "summary_large_image") {
    errors.push(`${page.route}: twitter:card missing`);
  }
  if (meta(html, "name", "twitter:title") !== title) {
    errors.push(`${page.route}: twitter:title missing or differs from title`);
  }
  if (!meta(html, "name", "twitter:image").startsWith(siteUrl)) {
    errors.push(`${page.route}: absolute www twitter:image missing`);
  }

  if (!meta(html, "property", "og:type") || !meta(html, "property", "og:site_name")) {
    errors.push(`${page.route}: og:type or og:site_name missing`);
  }
  if (page.indexable !== false && !/<link rel="alternate" type="application\/rss\+xml"/i.test(html)) {
    errors.push(`${page.route}: RSS link missing`);
  }
  const h1Count = [...html.matchAll(/<h1\b/gi)].length;
  if (h1Count !== 1) errors.push(`${page.route}: ${h1Count} h1 elements, expected 1`);
  if (/<h[1-6][^>]*>/.test(html)) {
    const levels = [...html.matchAll(/<h([1-6])\b/gi)].map((match) => Number(match[1]));
    const skip = levels.findIndex((level, index) => index > 0 && level > levels[index - 1] + 1);
    if (skip > 0) errors.push(`${page.route}: heading level jumps from h${levels[skip - 1]} to h${levels[skip]}`);
  }
  // Links: same-page anchors must exist, and count links between pages.
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => decode(match[1])));
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi)) {
    if (href.startsWith("#") && href.length > 1 && !ids.has(decode(href.slice(1)))) {
      errors.push(`${page.route}: link to missing anchor ${href}`);
    }
    if (href.startsWith("/")) {
      const target = href.split(/[?#]/)[0] || "/";
      if (target !== page.route) inboundLinks.set(target, (inboundLinks.get(target) ?? new Set()).add(page.route));
    }
  }

  for (const image of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\salt="[^"]*"/i.test(image[0])) {
      errors.push(`${page.route}: img without alt attribute`);
    }
  }

  const jsonLd = [...html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi,
  )].map((match) => {
    try {
      return JSON.parse(match[1]);
    } catch {
      errors.push(`${page.route}: invalid JSON-LD`);
      return null;
    }
  });

  if (page.jsonLd && !jsonLd.some((value) => hasType(value, page.jsonLd))) {
    errors.push(`${page.route}: ${page.jsonLd} JSON-LD missing`);
  }
  if (page.breadcrumb && !jsonLd.some((value) => hasType(value, "BreadcrumbList"))) {
    errors.push(`${page.route}: BreadcrumbList JSON-LD missing`);
  }
  if (jsonLd.some((value) => JSON.stringify(value).includes("https://khelifi-salmen.com"))) {
    errors.push(`${page.route}: JSON-LD contains non-www host`);
  }
  if (page.route === "/" && jsonLd.some((value) => hasKey(value, "telephone"))) {
    errors.push("/: JSON-LD still exposes telephone");
  }
  if (page.route === "/") {
    const person = jsonLd.map((value) => findType(value, "Person")).find(Boolean);
    if (person?.url !== authorProfileUrl) {
      errors.push("/: Person JSON-LD must point to the author profile");
    }
  }
  if (page.route === "/resume") {
    const profile = jsonLd.map((value) => findType(value, "ProfilePage")).find(Boolean);
    if (profile?.mainEntity?.["@id"] !== `${siteUrl}/#person`) {
      errors.push("/resume: ProfilePage must reference the global Person");
    }
  }
  if (page.route.startsWith("/blog/")) {
    const article = jsonLd.map((value) => findType(value, "BlogPosting")).find(Boolean);
    if (article?.author?.url !== authorProfileUrl || article?.publisher?.url !== authorProfileUrl) {
      errors.push(`${page.route}: BlogPosting author and publisher must point to the author profile`);
    }
  }

  titles.set(title, [...(titles.get(title) || []), page.route]);
  descriptions.set(description, [...(descriptions.get(description) || []), page.route]);
}

// Every page we want in search needs a plain link from another page.
for (const page of routes) {
  if (page.indexable !== false && page.sitemap !== false && page.route !== "/" && !inboundLinks.has(page.route)) {
    errors.push(`${page.route}: no internal link points here`);
  }
}
const knownRoutes = new Set(routes.map((page) => page.route));
const publicFile = (target) => fs.existsSync(path.join(process.cwd(), "public", target));
for (const [target, sources] of inboundLinks) {
  if (!knownRoutes.has(target) && !publicFile(target)) {
    errors.push(`broken internal link ${target} on ${[...sources].slice(0, 3).join(", ")}`);
  }
}

for (const [title, matchingRoutes] of titles) {
  if (matchingRoutes.length > 1) {
    errors.push(`duplicate title "${title}" on ${matchingRoutes.join(", ")}`);
  }
}

for (const [, matchingRoutes] of descriptions) {
  if (matchingRoutes.length > 1) {
    errors.push(`duplicate description on ${matchingRoutes.join(", ")}`);
  }
}

const sitemap = read(".next/server/app/sitemap.xml.body");
const robots = read(".next/server/app/robots.txt.body");
const netlify = read("../netlify.toml");
const nextConfig = read("next.config.ts");

if (!/\[\[plugins\]\]\s*package\s*=\s*"@netlify\/plugin-nextjs"/.test(netlify)) {
  errors.push("netlify.toml must enable @netlify/plugin-nextjs for Next.js routing");
}
if (sitemap.includes("https://khelifi-salmen.com")) {
  errors.push("sitemap contains non-www host");
}
for (const page of routes.filter(
  ({ route, indexable, sitemap }) =>
    route !== "/404" && indexable !== false && sitemap !== false,
)) {
  const expectedUrl = `${siteUrl}${page.route === "/" ? "" : page.route}`;
  if (!sitemap.includes(`<loc>${expectedUrl}</loc>`)) {
    errors.push(`sitemap missing ${page.route}`);
  }
}
for (const page of routes.filter(
  (page) => page.sitemap === false && page.route.startsWith("/blog/"),
)) {
  const localUrl = `${siteUrl}${page.route}`;
  if (sitemap.includes(`<loc>${localUrl}</loc>`)) {
    errors.push(`sitemap includes non-canonical blog post ${page.route}`);
  }
}
for (const route of machineFiles) {
  if (sitemap.includes(`<loc>${siteUrl}${route}</loc>`)) {
    errors.push(`sitemap includes non-indexable machine file ${route}`);
  }
}
for (const { slug } of noindexBlogPosts) {
  if (sitemap.includes(`<loc>${siteUrl}/blog/${slug}</loc>`)) {
    errors.push(`sitemap includes noindex blog post /blog/${slug}`);
  }
}
if (!robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`)) {
  errors.push("robots.txt has the wrong sitemap URL");
}
if (!/User-Agent: OAI-SearchBot/i.test(robots)) {
  errors.push("robots.txt does not explicitly allow OAI-SearchBot");
}
if (/source\s*:\s*["']\/project-grammarai["']/.test(nextConfig)) {
  errors.push("next.config.ts still redirects /project-grammarai");
}
for (const [name, value] of [
  ["X-Content-Type-Options", "nosniff"],
  ["Referrer-Policy", "strict-origin-when-cross-origin"],
  ["X-Frame-Options", "SAMEORIGIN"],
]) {
  if (!hasNetlifyHeader(netlify, "/*", name, value)) {
    errors.push(`netlify.toml missing ${name} on all routes`);
  }
}
for (const pathname of machineFiles) {
  // Served either as a static file from public/ or by a force-static route
  // handler (e.g. src/app/llms.txt/route.ts), whose build output is <name>.body.
  const builtBody = path.join(appDir, `${pathname.slice(1)}.body`);
  if (
    !fs.existsSync(path.join(process.cwd(), "public", pathname.slice(1))) &&
    !(fs.existsSync(builtBody) && fs.statSync(builtBody).size > 0)
  ) {
    errors.push(`${pathname}: neither public source nor built route output`);
  }
  if (robots.includes(`Disallow: ${pathname}`)) {
    errors.push(`${pathname}: robots.txt blocks crawler access`);
  }
  if (!hasNetlifyHeader(netlify, pathname, "X-Robots-Tag", "noindex")) {
    errors.push(`netlify.toml missing X-Robots-Tag noindex for ${pathname}`);
  }
}
for (const imageRoute of ["opengraph-image", "twitter-image"]) {
  const body = path.join(appDir, `${imageRoute}.body`);
  if (!fs.existsSync(body) || fs.statSync(body).size === 0) {
    errors.push(`/${imageRoute} did not render`);
  }
}

if (errors.length) {
  console.error(`SEO audit failed with ${errors.length} issue(s):`);
  for (const error of errors.slice(0, 40)) console.error(`- ${error}`);
  if (errors.length > 40) console.error(`- ...and ${errors.length - 40} more`);
  process.exit(1);
}

console.log(
  `SEO audit passed: ${routes.length} HTML routes, ${projectSlugs.length} projects, ${indexableBlogPosts.length} indexable and ${noindexBlogPosts.length} noindex blog posts, 2 social image routes.`,
);
