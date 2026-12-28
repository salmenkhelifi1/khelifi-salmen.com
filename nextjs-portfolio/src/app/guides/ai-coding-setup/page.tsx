import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Download } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionContainer from "@/components/SectionContainer";
import SubstackEmbed from "@/components/SubstackEmbed";
import CopyPromptButton from "@/components/CopyPromptButton";
import TrackedDownloadLink from "@/components/TrackedDownloadLink";
import { CtaLink } from "@/components/TrackedCta";
import { setupSteps } from "@/data/ai-coding-setup";

const title = "AI Coding Setup Guide: Claude Code and Codex in 7 Steps";
const description =
  "The 7-step setup I use to ship features with Claude Code and Codex: rules file, spec, branches, review, safety and proof. Copy every template.";

export const metadata = pageMetadata({ title, description, path: "/guides/ai-coding-setup" });

export default function AiCodingSetupPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="k-main">
        <SectionContainer>
          <Breadcrumbs name="AI coding setup" path="/guides/ai-coding-setup" parent={{ name: "Free resources", path: "/resources" }} />
          <div className="grid gap-12 lg:grid-cols-[minmax(0,48rem)_1fr] lg:gap-16">
          <div className="min-w-0">
          <header className="max-w-3xl">
            <h1 className="k-h1 k-h1-page">My AI coding setup, in 7 steps</h1>
            <p className="mt-4 text-body-large text-[var(--text-secondary)]">
              I build with Claude Code and Codex every day. This is how I keep them useful on real
              projects, with the templates I start from. Copy what you need and change it to fit your team.
            </p>
            <div className="mt-6">
              <TrackedDownloadLink
                href="/guides/ai-coding-setup.md"
                resource="ai-coding-setup"
                format="md"
                placement="guide_page"
                className="inline-flex min-h-11 items-center gap-2 text-[var(--accent)] underline underline-offset-4"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download as Markdown
              </TrackedDownloadLink>
            </div>
          </header>

          <section className="mt-12 max-w-3xl" aria-labelledby="who-heading">
            <h2 id="who-heading" className="text-h2 text-[var(--text-primary)]">
              Who this is for
            </h2>
            <div className="mt-4 grid gap-4 text-body-regular text-[var(--text-secondary)]">
              <p>
                Founders and small teams who already use an AI coding tool and get mixed results: quick
                first versions, then features that break each other and changes nobody wants to review.
              </p>
              <p>
                If you are starting today, do steps 1, 2 and 6 first. Add the others when you have more
                than one task running.
              </p>
            </div>
          </section>

          <ol className="mt-12 grid max-w-3xl gap-6">
            {setupSteps.map((step) => (
              <li key={step.number} id={`step-${step.number}`} className="glass-panel min-w-0 scroll-mt-28 p-6 md:p-8">
                <span className="text-caption text-[var(--accent)]">Step {step.number}</span>
                <h2 className="mt-1 text-h3 text-[var(--text-primary)]">{step.title}</h2>
                <p className="mt-4 text-body-regular text-[var(--text-secondary)]">{step.body}</p>
                <h3 className="mt-6 text-caption text-[var(--text-tertiary)]">{step.templateName}</h3>
                <pre className="mt-2 whitespace-pre-wrap rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 font-mono text-sm leading-relaxed text-[var(--text-primary)] [overflow-wrap:anywhere]">
                  {step.template}
                </pre>
                <div className="mt-4">
                  <CopyPromptButton text={step.template} label={step.templateName} action="Copy" />
                </div>
              </li>
            ))}
          </ol>

          <section className="mt-12 max-w-3xl" aria-labelledby="next-heading">
            <h2 id="next-heading" className="text-h2 text-[var(--text-primary)]">
              Want this running in your team?
            </h2>
            <p className="mt-4 text-body-regular text-[var(--text-secondary)]">
              I build mobile and web apps this way, from the database to the app store. Tell me what you are
              building and I will tell you what I would set up first.
            </p>
            <div className="mt-6">
              <CtaLink ctaName="contact_me" destination="/contact" placement="guide_page" className="cta-button cta-primary">
                Tell me about your project
              </CtaLink>
            </div>
          </section>

          <div className="mt-12 max-w-xl">
            <SubstackEmbed resource="ai-coding-setup" placement="guide_page" />
          </div>

          <p className="mt-8 text-body-regular text-[var(--text-secondary)]">
            Next, check what your agent already shipped with the{" "}
            <Link href="/guides/ai-code-security-prompt-pack" className="text-[var(--accent)] underline underline-offset-4">
              7-prompt security audit pack
            </Link>
            .
          </p>
          </div>
          <aside className="hidden lg:block" aria-label="In this guide">
            <div className="glass-panel sticky top-28 p-6">
              <h2 className="text-caption text-[var(--text-tertiary)]">The 7 steps</h2>
              <ol className="mt-4 grid gap-1">
                {setupSteps.map((step) => (
                  <li key={step.number}>
                    <a
                      href={`#step-${step.number}`}
                      className="inline-flex min-h-11 items-center gap-3 text-body-regular text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      <span className="w-4 shrink-0 text-center text-caption text-[var(--accent)]">{step.number}</span>
                      {step.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
          </div>
        </SectionContainer>
      </main>
      <SiteFooter showNewsletter={false} />
    </>
  );
}
