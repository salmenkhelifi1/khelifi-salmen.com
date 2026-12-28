import { pageMetadata } from "@/lib/seo";
import {
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  ExternalLink,
  Star,
  Globe,
  Briefcase,
  Layers,
  Languages as LangIcon,
  MessageSquare,
} from "lucide-react";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/testimonials";
import {
  authorProfileJsonLd,
  freelancerUrl,
  githubUrl,
  linkedinUrl,
  siteUrl,
  upworkUrl,
} from "@/data/schema";
import SiteHeader from "@/components/SiteHeader";
import { BookCallLink, OutboundLink, ProjectCardLink, ResumeLink } from "@/components/TrackedCta";

const title = "Résumé: Salmen Khelifi, Mobile & Web App Developer";
const description =
  "Review Salmen Khelifi’s mobile and web developer résumé, with Flutter, React Native, Next.js, Node.js, AI automation, and selected projects.";

export const metadata = pageMetadata({ title, description, path: "/resume" });

const independentSlugs = ["foundpeers", "foundpeers-esim", "anlingo"];
const clientSlugs = ["luxenail", "auto-bar", "adaptifit", "chaktech", "rentiora", "ai-workflow-automation"];

const independentProjects = independentSlugs
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((p): p is NonNullable<typeof p> => !!p);

const clientProjects = clientSlugs
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((p): p is NonNullable<typeof p> => !!p);

const projectRoles: Record<string, string> = {
  foundpeers: "Founder and developer",
  "foundpeers-esim": "Founder and developer",
  "auto-bar": "Full-Stack Developer",
  luxenail: "Full-Stack Developer",
  chaktech: "Full-Stack Developer",
  adaptifit: "Full-Stack & AI Developer",
  rentiora: "Frontend Developer",
  "ai-workflow-automation": "Automation Architect",
  anlingo: "Full-Stack Developer",
};

const projectBullets: Record<string, string[]> = {
  foundpeers: [
    "Designed and built an iOS app in Flutter that helps founders meet other founders nearby. In development, not yet in the App Store.",
    "Built the Supabase backend: accounts, connection requests, data access rules and server functions.",
  ],
  "foundpeers-esim": [
    "Built and launched a travel eSIM store with prepaid data plans for more than 200 destinations.",
    "Wrote the payment, wallet and refund logic so that retries and duplicate events never charge a customer twice.",
    "Runs on Next.js, PostgreSQL and a job queue that delivers the eSIM after payment.",
  ],
  "auto-bar": [
    "Built a French and English website for a used-car dealer, with live inventory, a page for each car and visit booking.",
    "Next.js front end with an Express and PostgreSQL API, on the same white-label platform as LuxeNail.art.",
  ],
  luxenail: [
    "Delivered a branded Luxe Nail Spa client implementation on top of a reusable white-label booking platform.",
    "Built the customer-facing catalog, specialist-aware live availability, responsive booking request flow, and scheduling/backend foundations.",
    "Implemented protected business-management, localization, queued worker, and deployment foundation paths without claiming unverified production integrations or outcomes.",
  ],
  chaktech: [
    "Designed a multi-tenant resolver system using Next.js 16, React 19, and PostgreSQL to load custom themes/settings dynamically.",
    "Implemented cash-on-delivery checkout logic with promo codes, timbre fiscal, and atomic database revalidation to ensure order integrity.",
    "Integrated Typesense for instant faceted search and built a secure administrative back-office using Payload CMS.",
  ],
  adaptifit: [
    "Built an AI fitness application for a client, combining real-time pose detection (Google ML Kit) with personalized training and nutrition features. Completed for the client; not publicly launched.",
    "Developed the Flutter mobile app and FastAPI backend for personalized workout programs and meal tracking.",
    "Integrated the OpenAI API and automated workflows to generate adaptive coaching responses and custom training metrics.",
  ],
  rentiora: [
    "Designed a modern, responsive landing page and browse flow showcasing premium luxury vehicles.",
    "Structured clean, semantic HTML layouts to highlight vehicle characteristics, categories, and booking paths.",
  ],
  "ai-workflow-automation": [
    "Built an AI automation hub executing Gmail classification, automated AI reply drafting, and CRM logging.",
    "Processed Google Voice SMS and WhatsApp voice messages using OpenAI Whisper for transcription and categorization.",
    "Streamlined business communication by storing classified task data in Google Sheets CRM pipelines.",
  ],
  anlingo: [
    "Built a multi-surface writing suite spanning a Next.js web editor, admin portal, and a Flutter companion app in development.",
    "Created an Express API using Redis, Firestore, and multi-provider AI routing (Gemini and others) with usage limiting and a rule-based fallback.",
    "Integrated payment logic via Stripe, Whop, and MoMo with raw-body webhook verification for automatic subscription updates.",
  ],
};

const coreSkills = [
  {
    title: "Product Engineering",
    skills: "React, Next.js, Nuxt, Flutter, product architecture",
  },
  {
    title: "Backend & Architecture",
    skills: "Node, Express, PostgreSQL, Redis, multi-tenant, Payload CMS",
  },
  {
    title: "Automation & Integrations",
    skills: "AI workflows, APIs, webhooks",
  },
  {
    title: "Mobile & Applied AI",
    skills: "Flutter, React Native, OpenAI, Gemini, on-device ML",
  },
];

function renderProjectEntry(project: (typeof projects)[number]) {
  const timeframe = project.snapshot?.timeframe;
  const techBadges = [
    ...(project.techStack.frontend || []),
    ...(project.techStack.backend || []),
    ...(project.techStack.tools || []),
  ].slice(0, 5);

  return (
    <div key={project.slug} className="print-project">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-1">
        <div>
          <h4 className="text-lg font-bold text-[var(--text-primary)] print-text-primary hover:text-[var(--accent)] transition-colors">
            <ProjectCardLink
              projectSlug={project.slug}
              projectName={project.title}
              destination={`/projects/${project.slug}`}
              placement="resume"
              className="print-link inline-flex min-h-11 items-center gap-1.5"
            >
              {project.title}
              <ExternalLink className="w-3.5 h-3.5 no-print opacity-60" />
            </ProjectCardLink>
          </h4>
          <p className="text-sm text-[var(--accent)] font-medium print-accent">
            {projectRoles[project.slug]}
          </p>
        </div>
        <div className="sm:text-right">
          <span className="text-xs text-[var(--text-tertiary)] print-text-muted block">
            {project.category}
          </span>
          {timeframe && (
            <span className="text-xs text-[var(--text-tertiary)] print-text-muted block">
              {timeframe}
            </span>
          )}
        </div>
      </div>
      <ul className="list-disc pl-5 mb-3 text-sm text-[var(--text-secondary)] space-y-1.5 print-text-secondary">
        {projectBullets[project.slug]?.map((bullet, idx) => (
          <li key={idx}>{bullet}</li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-1.5 mt-2">
        <span className="text-xs text-[var(--text-tertiary)] mr-1 pt-1 print-text-muted font-semibold">
          Tech stack:
        </span>
        {techBadges.map((tech) => (
          <span
            key={tech}
            className="text-xs px-2.5 py-0.5 rounded-full border border-[var(--border-muted)] bg-[var(--bg-surface)] text-[var(--text-secondary)] tech-badge print-text-primary"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ResumePage() {
  const featuredReview = testimonials.find(
    (t) =>
      t.featured,
  );

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] font-sans antialiased pb-20 pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(authorProfileJsonLd),
        }}
      />

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @media print {
          body, html, :root {
            background: #ffffff !important;
            color: #000000 !important;
            background-image: none !important;
          }
          .no-print, nav, header, footer, .bg-blooms {
            display: none !important;
          }
          .print-header {
            border-bottom: 2px solid #000000 !important;
            padding-bottom: 12px !important;
            margin-bottom: 24px !important;
          }
          .print-section {
            page-break-inside: avoid;
            margin-bottom: 20px !important;
          }
          .print-project {
            page-break-inside: avoid;
            margin-bottom: 16px !important;
          }
          .print-text-primary {
            color: #000000 !important;
          }
          .print-text-secondary {
            color: #333333 !important;
          }
          .print-text-muted {
            color: #555555 !important;
          }
          .print-accent {
            color: #000000 !important;
            font-weight: 700 !important;
          }
          .print-border {
            border-color: #cccccc !important;
          }
          .print-grid {
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 16px !important;
          }
          .print-skills-grid {
            display: grid !important;
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
            gap: 12px !important;
          }
          /* Custom spacing for 1-2 pages fit */
          body {
            font-size: 11px !important;
            line-height: 1.4 !important;
          }
          h1 { font-size: 20px !important; margin-bottom: 4px !important; }
          h2 { font-size: 14px !important; margin-bottom: 8px !important; border-bottom: 1px solid #ccc !important; padding-bottom: 2px !important; }
          h3 { font-size: 12px !important; margin-bottom: 2px !important; }
          p, li { font-size: 11px !important; }
          .print-link[href]::after {
            color: #555555;
            content: " (" attr(href) ")";
            font-weight: 400;
          }
          .tech-badge {
            border: none !important;
            background: none !important;
            padding: 0 !important;
            color: #000000 !important;
            font-weight: bold !important;
          }
          .tech-badge::after {
            content: ", ";
          }
          .tech-badge:last-child::after {
            content: "";
          }
        }
      `,
        }}
      />

      <div className="no-print">
        <SiteHeader />
      </div>

      <main id="main-content" className="mx-auto max-w-4xl px-6 resume-container">
        <header className="border-b border-[var(--border-muted)] pb-8 mb-10 print-header">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-[var(--text-primary)] print-text-primary">
                Salmen Khelifi
              </h1>
              <p className="text-xl font-medium text-[var(--accent)] mb-4 print-accent">
                Mobile & Web App Developer | AI Automation
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[var(--text-secondary)] print-text-secondary">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[var(--text-tertiary)] no-print" />
                  <span>Remote worldwide</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[var(--text-tertiary)] no-print" />
                  <OutboundLink
                    href="mailto:hello@khelifi-salmen.com"
                    destinationType="email"
                    placement="resume"
                    className="inline-flex min-h-11 items-center hover:text-[var(--text-primary)]"
                  >
                    hello@khelifi-salmen.com
                  </OutboundLink>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[var(--text-tertiary)] no-print" />
                  <a
                    href={siteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="print-link inline-flex min-h-11 items-center gap-1 hover:text-[var(--text-primary)]"
                  >
                    {siteUrl.replace("https://", "")} <ArrowUpRight className="w-3 h-3 no-print" />
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-[var(--text-tertiary)] print-text-muted">
                <OutboundLink
                  href={linkedinUrl}
                  destinationType="linkedin"
                  placement="resume"
                  className="print-link inline-flex min-h-11 items-center underline hover:text-[var(--text-primary)]"
                >
                  LinkedIn
                </OutboundLink>
                <span className="no-print">·</span>
                <OutboundLink
                  href={githubUrl}
                  destinationType="github"
                  placement="resume"
                  className="print-link inline-flex min-h-11 items-center underline hover:text-[var(--text-primary)]"
                >
                  GitHub
                </OutboundLink>
                <span className="no-print">·</span>
                <OutboundLink
                  href={upworkUrl}
                  destinationType="upwork"
                  placement="resume"
                  className="print-link inline-flex min-h-11 items-center underline hover:text-[var(--text-primary)]"
                >
                  Upwork
                </OutboundLink>
                <span className="no-print">·</span>
                <OutboundLink
                  href={freelancerUrl}
                  destinationType="freelancer"
                  placement="resume"
                  className="print-link inline-flex min-h-11 items-center underline hover:text-[var(--text-primary)]"
                >
                  Freelancer.com (4.9/5, 9 reviews)
                </OutboundLink>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 no-print shrink-0">
              <ResumeLink
                destination="/salmen-khelifi-cv.pdf"
                download
                placement="resume"
                captureId="resume-pdf-download"
                className="cta-button cta-primary inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold text-[var(--text-primary)]"
              >
                <Download className="w-4 h-4" aria-hidden="true" /> Download PDF
              </ResumeLink>
              <BookCallLink
                placement="resume"
                captureId="resume-book-call"
                className="cta-button cta-secondary inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold text-[var(--text-primary)] cursor-pointer"
              >
                Book a call <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </BookCallLink>
            </div>
          </div>
        </header>

        <section className="mb-10 print-section" aria-labelledby="summary-heading">
          <h2 id="summary-heading" className="text-xl font-bold mb-4 flex items-center gap-2 text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-2 print-text-primary print-border">
            <Briefcase className="w-5 h-5 text-[var(--accent)] no-print" /> Professional Summary
          </h2>
          <p className="text-[var(--text-secondary)] leading-relaxed print-text-secondary">
            Full-stack developer with 5+ years building SaaS products, web applications, API integrations, and business automation. I own delivery across architecture, backend, frontend, integrations, and deployment, with particular experience in multi-tenant platforms and operational automation. I maintain a{" "}
            <a
              href={freelancerUrl}
              target="_blank"
              rel="noreferrer"
              className="print-link inline-flex min-h-11 items-center underline hover:text-[var(--text-primary)]"
            >
              4.9/5 rating across 9 reviews on Freelancer.com
            </a>
            .
          </p>
        </section>

        <section className="mb-10 print-section" aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="text-xl font-bold mb-4 flex items-center gap-2 text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-2 print-text-primary print-border">
            <Layers className="w-5 h-5 text-[var(--accent)] no-print" /> Core Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 print-skills-grid">
            {coreSkills.map((cat) => (
              <div
                key={cat.title}
                className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
              >
                <h3 className="font-semibold mb-2 text-[var(--text-primary)] print-text-primary">
                  {cat.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] print-text-secondary">
                  {cat.skills}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10 print-section" aria-labelledby="professional-experience-heading">
          <h2 id="professional-experience-heading" className="text-xl font-bold mb-6 flex items-center gap-2 text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-2 print-text-primary print-border">
            <Briefcase className="w-5 h-5 text-[var(--accent)] no-print" /> Professional Experience
          </h2>
          <div className="print-project mb-8">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-1">
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] print-text-primary">Vazygo</h3>
                <p className="text-sm text-[var(--text-secondary)] print-text-secondary">Full-Stack Developer · Full-time · Remote</p>
              </div>
              <p className="text-sm text-[var(--text-secondary)] print-text-secondary whitespace-nowrap">April 2025 – Present</p>
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed print-text-secondary">
              Worked across multiple projects using Next.js, Nuxt, Node.js, and Express.js.
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              {["Next.js", "Nuxt", "Node.js", "Express.js"].map((technology) => (
                <span key={technology} className="text-xs px-2 py-1 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] print-text-secondary">{technology}</span>
              ))}
            </div>
          </div>
          <div className="print-project mb-8">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-1">
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] print-text-primary">DIGITRENDS</h3>
                <p className="text-sm text-[var(--text-secondary)] print-text-secondary">Backend / Full-Stack Developer · Tunis</p>
              </div>
              <p className="text-sm text-[var(--text-secondary)] print-text-secondary whitespace-nowrap">February 2024 – February 2025</p>
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed print-text-secondary">
              Built and maintained 10+ client sites with authentication systems, REST APIs, and database design.
            </p>
          </div>
          <div className="print-project">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-1">
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] print-text-primary">Base Développement</h3>
                <p className="text-sm text-[var(--text-secondary)] print-text-secondary">CMS Developer · Tunis</p>
              </div>
              <p className="text-sm text-[var(--text-secondary)] print-text-secondary whitespace-nowrap">August 2021 – April 2022</p>
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed print-text-secondary">
              Built custom WordPress and WooCommerce websites and e-commerce stores.
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              {["WordPress", "WooCommerce"].map((technology) => (
                <span key={technology} className="text-xs px-2 py-1 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] print-text-secondary">{technology}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-10 print-section" aria-labelledby="experience-heading">
          <h2 id="experience-heading" className="text-xl font-bold mb-6 flex items-center gap-2 text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-2 print-text-primary print-border">
            <Briefcase className="w-5 h-5 text-[var(--accent)] no-print" /> Selected Experience & Projects
          </h2>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-md font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-4 print-text-secondary">
                Independent Products
              </h3>
              <div className="space-y-6">
                {independentProjects.map(renderProjectEntry)}
              </div>
            </div>

            <div>
              <h3 className="text-md font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-4 print-text-secondary">
                Client & Freelance Projects
              </h3>
              <div className="space-y-6">
                {clientProjects.map(renderProjectEntry)}
              </div>
            </div>
          </div>
        </section>

        {/* Client Feedback */}
        {featuredReview && (
          <section className="mb-10 print-section" aria-labelledby="feedback-heading">
            <h2 id="feedback-heading" className="text-xl font-bold mb-4 flex items-center gap-2 text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-2 print-text-primary print-border">
              <MessageSquare className="w-5 h-5 text-[var(--accent)] no-print" /> Client Feedback
            </h2>
            <blockquote className="p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] relative print-project">
              <div className="flex gap-1 text-[var(--accent)] mb-3 no-print" role="img" aria-label={`${featuredReview.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="text-sm italic text-[var(--text-secondary)] mb-4 print-text-secondary">
                &ldquo;{featuredReview.quote}&rdquo;
              </p>
              <footer className="not-italic text-xs block">
                <span className="font-bold text-[var(--text-primary)] print-text-primary block">
                  {featuredReview.author}
                </span>
                <span className="text-[var(--text-tertiary)] print-text-muted">
                  {featuredReview.projectTitle}
                </span>
              </footer>
            </blockquote>
          </section>
        )}

        {/* Languages */}
        <section className="print-section" aria-labelledby="languages-heading">
          <h2 id="languages-heading" className="text-xl font-bold mb-4 flex items-center gap-2 text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-2 print-text-primary print-border">
            <LangIcon className="w-5 h-5 text-[var(--accent)] no-print" /> Languages
          </h2>
          <div className="flex flex-wrap gap-6 text-sm text-[var(--text-secondary)] print-text-secondary">
            <div>
              <span className="font-semibold text-[var(--text-primary)] print-text-primary">Arabic:</span> Native
            </div>
            <div>
              <span className="font-semibold text-[var(--text-primary)] print-text-primary">English:</span> Professional
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
