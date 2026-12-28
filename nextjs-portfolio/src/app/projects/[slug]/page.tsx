import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Code2,
  Cpu,
  createLucideIcon,
  Database,
  ExternalLink,
  Layers,
  MessageSquare,
  Server,
  ShieldCheck,
  Smartphone,
  Zap,
} from "lucide-react";
import { getProject, projects, type Project } from "@/data/projects";
import { projectJsonLd, siteUrl } from "@/data/schema";
import Breadcrumbs from "@/components/Breadcrumbs";
import ClosingBand from "@/components/ClosingBand";
import ProjectToc, { type TocSection } from "@/components/ProjectToc";
import SectionContainer from "@/components/SectionContainer";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SyncLeadCaseStudy from "@/components/SyncLeadCaseStudy";
import { statusLabel } from "@/components/WorkIndex";
import { getCaseStudyNarrative } from "@/lib/content/case-study-narratives";
import { getIndexablePublishedPosts } from "@/lib/content/blog";
import type { CaseStudyPlacement } from "@/lib/content/schemas";
import { createSeoDescription, createSeoTitle, pageMetadata } from "@/lib/seo";

type Params = { slug: string };

const GithubIcon = createLucideIcon("Github", [
  [
    "path",
    {
      key: "github-path",
      d: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22",
    },
  ],
]);

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project Not Found" };
  return pageMetadata({
    title: createSeoTitle(`${project.title}: ${project.category}`, "Salmen Khelifi", project.tagline),
    description: createSeoDescription(project.tagline),
    path: `/projects/${project.slug}`,
    image: project.heroImage
      ? { url: `${siteUrl}${project.heroImage}`, alt: `${project.title}, project cover` }
      : undefined,
  });
}

function ProjectLinks({ project }: { project: Project }) {
  const { github, live, liveLabel } = project.links;
  if (!github && !live) return null;
  return (
    <div className="k-actions">
      {live && (
        <a href={live} target="_blank" rel="noreferrer" className="cta-button cta-primary">
          {liveLabel || "Visit the site"} <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
      {github && (
        <a href={github} target="_blank" rel="noreferrer" className="cta-button cta-secondary">
          <GithubIcon className="h-4 w-4" aria-hidden="true" /> Source code
        </a>
      )}
    </div>
  );
}

type ArchitectureComponent = {
  name: string;
  tech: string;
  role: string;
  icon: React.ReactNode;
};

function getFactualArchitecture(project: Project): ArchitectureComponent[] {
  if (project.slug === "luxenail") {
    return [
      {
        name: "Client Booking Experience",
        tech: "Next.js 16, React 19, Tailwind CSS 4, next-intl",
        role: "Branded storefront, catalog, service details, and responsive booking request flow",
        icon: <Smartphone className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Booking & Availability API",
        tech: "Express 5, TypeScript",
        role: "Server-side booking, availability, catalog, and business-management services",
        icon: <Server className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Scheduling Data Layer",
        tech: "PostgreSQL, Prisma ORM",
        role: "Bookings, services, locations, staff schedules, resources, settings, and translations",
        icon: <Database className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Protected Operations",
        tech: "JWT, bcrypt, httpOnly cookies, CSRF",
        role: "Role hierarchy and capability policies for customer and staff application boundaries",
        icon: <ShieldCheck className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Async Processing",
        tech: "Redis, BullMQ",
        role: "Notification, review, SMS, media, and import worker paths outside the request cycle",
        icon: <Cpu className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "White-label Content",
        tech: "Runtime site settings, ImageKit, optional R2",
        role: "Client-specific brand, catalog, media, localization, feature flags, and SEO boundaries",
        icon: <Layers className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
    ];
  }

  // Luxe Spa Booking specific factual components
  if (project.slug === "luxe-spa") {
    return [
      {
        name: "Public Booking Interface",
        tech: "Next.js 16 (App Router), Tailwind CSS 4, next-intl, TanStack React Query",
        role: "Client-facing white-label booking funnel & service selector",
        icon: <Smartphone className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Admin & Staff Dashboard",
        tech: "Radix UI, TanStack Query",
        role: "Agenda management, staff inbox & service configuration",
        icon: <Layers className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "API & Access Control",
        tech: "Express 5 (TypeScript), JWT, CSRF protection, Zod",
        role: "Strict RBAC (Owner > Manager > Receptionist > Technician > Customer)",
        icon: <ShieldCheck className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Data & ORM Layer",
        tech: "PostgreSQL, Prisma ORM",
        role: "Client-specific business settings, appointment logs, and customer CRM",
        icon: <Database className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Near-real-time Inbox",
        tech: "TanStack Query polling (5-10 s)",
        role: "Staff inbox that refreshes every few seconds, backed by an inbox service",
        icon: <Zap className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Async Queue Workers",
        tech: "Redis, BullMQ Queue Workers",
        role: "Notification, review, SMS, media and import jobs outside the main request path",
        icon: <Cpu className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Provider Integration Paths",
        tech: "Email, SMS and push provider boundaries",
        role: "Implemented integration paths; delivery through each provider is not verified in production",
        icon: <MessageSquare className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
    ];
  }

  // Anlingo factual components
  if (project.slug === "anlingo") {
    return [
      {
        name: "Web Editor & Marketing Site",
        tech: "Next.js 15/16 App Router, TailwindCSS, React",
        role: "Public landing funnel & interactive writing workspace",
        icon: <Smartphone className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Express API Services",
        tech: "Express (TypeScript), Redis, Zod Contracts",
        role: "Grammar, translation, rewrite, dictation & usage API routes",
        icon: <Server className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Flutter Companion App (in development)",
        tech: "Flutter, Riverpod, GoRouter, Dio",
        role: "Cross-platform mobile client with Sentry & Firebase Auth",
        icon: <Smartphone className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Database & Authentication",
        tech: "Firebase Auth, Firestore (primary), optional PostgreSQL archive",
        role: "User identity, writing history & plan entitlement storage",
        icon: <Database className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Protected Admin System",
        tech: "Next.js Admin, 2FA Security",
        role: "Analytics, user administration, support & security operations",
        icon: <ShieldCheck className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Guarded AI Provider Pool",
        tech: "Gemini, OpenRouter, NVIDIA, DeepSeek",
        role: "Multi-provider AI routing with rate limiting & kill switches",
        icon: <Cpu className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
    ];
  }

  // ChakTech factual components
  if (project.slug === "chaktech") {
    return [
      {
        name: "Customer Storefront",
        tech: "Next.js 16, React 19, FR/AR RTL i18n",
        role: "Tunisia-first e-commerce experience with a separate theme for each store",
        icon: <Smartphone className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Payload Back-Office",
        tech: "Payload CMS, Express, TypeScript",
        role: "Admin surface for catalog, orders, inventory & localized i18n",
        icon: <Layers className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Tenant & Commerce API",
        tech: "Express, Drizzle ORM, Zod",
        role: "Hostname domain resolution, price revalidation & COD order processing",
        icon: <Server className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Database & Cache",
        tech: "PostgreSQL 16, Redis",
        role: "Tenant registrations, products, order queues & session storage",
        icon: <Database className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Search Engine",
        tech: "Typesense",
        role: "Typo-tolerant product search & faceted filtering",
        icon: <Zap className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
    ];
  }

  // Noxivo factual components
  if (project.slug === "noxivo") {
    return [
      {
        name: "Protected Agency Dashboard",
        tech: "Next.js 15 App Router, React 19, TailwindCSS",
        role: "Agency and tenant workspace operations, team access, and WhatsApp inbox surfaces",
        icon: <Layers className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Fastify Workflow Engine",
        tech: "Fastify 5, BullMQ, Redis",
        role: "Compiled DAG execution, delayed continuations, background workers, and event publishing",
        icon: <Cpu className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Database & Models",
        tech: "MongoDB, Mongoose, Zod Contracts",
        role: "Scoped agency, tenant, workspace, conversation, message, workflow, and integration state",
        icon: <Database className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Inbox Event Layer",
        tech: "Redis pub/sub, SSE, local subscriber fallback",
        role: "Tenant-scoped live updates while stored conversation state remains authoritative",
        icon: <MessageSquare className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Developer Platform",
        tech: "Fastify public API, Docusaurus 3, SDK package surfaces",
        role: "Tenant-scoped API access, webhooks, rate limits, and automation integration guidance",
        icon: <Code2 className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
      {
        name: "Observability Hooks",
        tech: "Pino, Sentry, PostHog, optional Langfuse",
        role: "Structured logging, error tracking, product analytics, and AI-path tracing hooks",
        icon: <ShieldCheck className="h-5 w-5 flex-none text-[var(--accent)]" aria-hidden="true" />,
      },
    ];
  }

  // No curated components: the technology list below already says the same.
  return [];
}

export default async function ProjectProfilePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  if (slug === "synclead") {
    return <SyncLeadCaseStudy project={project} />;
  }

  const narrative = await getCaseStudyNarrative(slug);

  const slugIndex = projects.findIndex((p) => p.slug === slug);
  // Sequence navigation, except where the array neighbour is unrelated: Noxivo
  // (multi-tenant SaaS) would otherwise lead into a fashion e-commerce site.
  const neighbourOverride: Record<string, { prev?: string; next?: string }> = {
    noxivo: { next: "luxe-spa" },
  };
  const neighbour = (offset: number, slugOverride?: string) =>
    (slugOverride && projects.find((p) => p.slug === slugOverride)) ||
    projects[(slugIndex + offset + projects.length) % projects.length];
  const prevProject = neighbour(-1, neighbourOverride[slug]?.prev);
  const nextProject = neighbour(1, neighbourOverride[slug]?.next);

  const hasDesktopGallery = project.galleryAspect === "desktop";
  const hasLandscapeVideo = hasDesktopGallery || project.slug === "foundpeers";
  const jsonLd = projectJsonLd(project);
  const architectureItems = getFactualArchitecture(project);
  const relatedPosts = getIndexablePublishedPosts().filter((post) =>
    post.frontmatter.relatedCaseStudies.includes(project.slug),
  );
  const { snapshot } = project;
  const facts = [
    ["Status", snapshot?.status && statusLabel[snapshot.status]],
    ["When", snapshot?.timeframe],
    ["My role", snapshot?.role],
    ["What I owned", snapshot?.ownership],
    ["Team and credits", snapshot?.team],
    ["Industry", snapshot?.industry],
    ["Platform", snapshot?.platform],
  ].filter((field): field is [string, string] => Boolean(field[1]));

  const summary = [
    ["What it is", project.overview.what],
    ["The problem", project.overview.problem],
    ["Who it is for", project.overview.audience],
    ["What I did", project.scope],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  const stack = [
    ["Interface", project.techStack.frontend],
    ["Backend", project.techStack.backend],
    ["Tools", project.techStack.tools],
  ].filter((row): row is [string, string[]] => Boolean(row[1]?.length));

  // Table of contents, built from the sections this project really has.
  const renderedSections: TocSection[] = [{ id: "hero", label: "Overview" }];
  if (project.heroVideo) renderedSections.push({ id: "demo-video", label: "Video demo" });
  renderedSections.push({ id: "solution", label: "The project" });
  if (architectureItems.length > 0) renderedSections.push({ id: "architecture", label: "How it is built" });
  if (project.features.length > 0) renderedSections.push({ id: "key-product-flows", label: "What it does" });
  if (project.challenges?.length) renderedSections.push({ id: "challenges", label: "Hard parts" });
  if (project.gallery.length > 0) renderedSections.push({ id: "visual-gallery", label: "Screens" });
  renderedSections.push({ id: "technology-stack", label: "Technology" });
  if (relatedPosts.length > 0) renderedSections.push({ id: "related-articles", label: "Related articles" });

  if (narrative && narrative.toc.length > 0) {
    let insertAfterId = "solution";
    if (narrative.placement === "after-architecture" && architectureItems.length > 0) {
      insertAfterId = "architecture";
    } else if (
      narrative.placement === "after-key-product-flows" &&
      project.features.length > 0
    ) {
      insertAfterId = "key-product-flows";
    } else if (narrative.placement === "after-engineering-decisions") {
      insertAfterId = "key-product-flows";
    } else if (narrative.placement === "before-gallery") {
      if (project.challenges && project.challenges.length > 0) {
        insertAfterId = "challenges";
      } else if (project.features.length > 0) {
        insertAfterId = "key-product-flows";
      } else if (architectureItems.length > 0) {
        insertAfterId = "architecture";
      }
    }

    const idx = renderedSections.findIndex((s) => s.id === insertAfterId);
    if (idx !== -1) {
      renderedSections.splice(idx + 1, 0, ...narrative.toc);
    } else {
      renderedSections.push(...narrative.toc);
    }
  }

  const NarrativeComponent = narrative?.Component;
  const narrativeContent = NarrativeComponent ? (
    <section
      id="case-study-narrative"
      className="k-narrative"
    >
      <NarrativeComponent />
    </section>
  ) : null;

  const renderedNarrativePositions = new Set<string>();

  const renderNarrativeSlot = (position: CaseStudyPlacement) => {
    if (!narrative || !narrativeContent) return null;
    if (narrative.placement === position && !renderedNarrativePositions.has("narrative")) {
      renderedNarrativePositions.add("narrative");
      return narrativeContent;
    }
    return null;
  };

  const videoRatio = project.slug === "foundpeers" ? "video" : hasLandscapeVideo ? "wide" : "phone";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <main id="main-content" className="k-main">
        <SectionContainer>
          <Breadcrumbs name={project.title} path={`/projects/${project.slug}`} parent={{ name: "Work", path: "/work" }} jsonLd={false} />

          <section id="hero" className="scroll-mt-32">
            <div className="k-project-top">
              <div>
                <h1 className="k-h1 k-h1-page">{project.title}</h1>
                <p className="k-lead">{project.tagline}</p>
                <ProjectLinks project={project} />
              </div>
              {facts.length > 0 && (
                <dl className="k-facts">
                  {facts.map(([label, value]) => (
                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
              )}
            </div>
            {project.heroImage && (
              <div className="k-shot k-shot-hero">
                <Image src={project.heroImage} alt={`${project.title}, project cover`} fill priority sizes="(max-width: 1280px) 100vw, 80rem" className="object-cover" />
              </div>
            )}
          </section>

          <div className="k-case">
            <ProjectToc sections={renderedSections} />
            <div className="k-case-body">
              {project.heroVideo && (
                <section id="demo-video" className="scroll-mt-32" aria-labelledby="demo-video-heading">
                  <h2 id="demo-video-heading" className="k-h2">{project.title} in use</h2>
                  <p className="k-muted mt-3">
                    {project.slug === "foundpeers"
                      ? "A short clip of the app: the welcome screen, a founder profile and a connection request. The people shown are sample profiles."
                      : hasLandscapeVideo
                        ? "A short recording of the live website, without sound."
                        : "A recording of the app running in the iOS simulator."}
                  </p>
                  <video
                    src={project.heroVideo}
                    poster={project.heroImage}
                    preload="none"
                    muted
                    playsInline
                    controls
                    aria-label={`${project.title} video demo`}
                    className="k-video"
                    data-ratio={videoRatio}
                  />
                </section>
              )}

              <section id="solution" className="scroll-mt-32" aria-labelledby="solution-heading">
                <h2 id="solution-heading" className="k-h2 mb-6">The project</h2>
                {summary.map(([label, text]) => (
                  <div key={label} className="k-pair">
                    <h3 className="text-h3">{label}</h3>
                    <p className="k-muted">{text}</p>
                  </div>
                ))}
              </section>

              {renderNarrativeSlot("after-solution")}

              {architectureItems.length > 0 && (
                <section id="architecture" className="scroll-mt-32" aria-labelledby="arch-heading">
                  <h2 id="arch-heading" className="k-h2">How it is built</h2>
                  <div className="k-builds">
                    {architectureItems.map((item) => (
                      <div key={item.name}>
                        <h3 className="text-h3 flex items-center gap-3">{item.icon}{item.name}</h3>
                        <p className="k-muted">{item.role}</p>
                        <p className="k-tech">{item.tech}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {renderNarrativeSlot("after-architecture")}

              {project.features.length > 0 && (
                <section id="key-product-flows" className="scroll-mt-32" aria-labelledby="flows-heading">
                  <h2 id="flows-heading" className="k-h2 mb-6">What it does</h2>
                  {project.features.map((feature) => {
                    const shot = feature.media ? project.gallery.find((item) => item.src === feature.media) : undefined;
                    const phone = shot ? (shot.aspect ? shot.aspect === "phone" : !hasDesktopGallery) : false;
                    return (
                      <div key={feature.title} className="k-feature" data-media={shot ? (phone ? "phone" : "window") : undefined}>
                        <div>
                          <h3 className="text-h3">{feature.title}</h3>
                          <p className="k-muted mt-2">{feature.description}</p>
                        </div>
                        {shot && !shot.src.endsWith(".mp4") && (
                          <div className="k-shot" data-frame={phone ? "phone" : "window"}>
                            <Image src={shot.src} alt={shot.alt} fill sizes={phone ? "15rem" : "(max-width: 900px) 100vw, 32rem"} className="object-cover object-top" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </section>
              )}

              {renderNarrativeSlot("after-key-product-flows")}
              {renderNarrativeSlot("after-engineering-decisions")}

              {project.challenges && project.challenges.length > 0 && (
                <section id="challenges" className="scroll-mt-32" aria-labelledby="challenges-heading">
                  <h2 id="challenges-heading" className="k-h2 mb-6">Hard parts, and what I decided</h2>
                  {project.challenges.map((item) => (
                    <div key={item.challenge} className="k-pair">
                      <h3 className="text-h3">{item.challenge}</h3>
                      <p className="k-muted">{item.solution}</p>
                    </div>
                  ))}
                </section>
              )}

              {renderNarrativeSlot("before-gallery")}

              {project.gallery.length > 0 && (
                <section id="visual-gallery" className="scroll-mt-32" aria-labelledby="gallery-heading">
                  <h2 id="gallery-heading" className="k-h2 mb-6">Screens</h2>
                  <div className="k-gallery">
                    {project.gallery.map((shot) => {
                      const phone = shot.aspect ? shot.aspect === "phone" : !hasDesktopGallery;
                      if (/\.(mp4|webm)$/.test(shot.src)) {
                        return <video key={shot.src} src={shot.src} preload="none" muted playsInline controls aria-label={shot.alt} className="k-video" data-ratio={phone ? "phone" : "wide"} />;
                      }
                      return (
                        <div key={shot.src} className="k-shot" data-frame={phone ? "phone" : "window"}>
                          <Image src={shot.src} alt={shot.alt} fill sizes={phone ? "18rem" : "(max-width: 900px) 100vw, 32rem"} className={`object-cover object-top ${shot.darkSrc ? "theme-image-light" : ""}`} />
                          {shot.darkSrc && (
                            <Image src={shot.darkSrc} alt="" fill sizes="18rem" className="object-cover object-top theme-image-dark" aria-hidden="true" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              <section id="technology-stack" className="scroll-mt-32" aria-labelledby="stack-heading">
                <h2 id="stack-heading" className="k-h2 mb-6">Technology</h2>
                {stack.map(([label, items]) => (
                  <div key={label} className="k-pair">
                    <h3 className="text-h3">{label}</h3>
                    <p className="k-muted">{items.join(", ")}</p>
                  </div>
                ))}
              </section>

              {relatedPosts.length > 0 && (
                <section id="related-articles" className="scroll-mt-32" aria-labelledby="related-heading">
                  <h2 id="related-heading" className="k-h2 mb-6">Related articles</h2>
                  <ul className="k-links">
                    {relatedPosts.map((post) => (
                      <li key={post.slug}>
                        <Link href={`/blog/${post.slug}`}>{post.frontmatter.title} <ArrowRight aria-hidden="true" /></Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <nav aria-label="More projects">
                <ul className="k-links">
                  <li><Link href={`/projects/${nextProject.slug}`}>Next: {nextProject.title} <ArrowRight aria-hidden="true" /></Link></li>
                  <li><Link href={`/projects/${prevProject.slug}`}>Previous: {prevProject.title} <ArrowRight aria-hidden="true" /></Link></li>
                </ul>
              </nav>
            </div>
          </div>
        </SectionContainer>
      </main>
      <ClosingBand heading="Need something like this?" placement="project_page" />
      <SiteFooter />
    </>
  );
}
