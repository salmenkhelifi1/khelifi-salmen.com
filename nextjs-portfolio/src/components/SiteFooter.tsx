import Link from "next/link";
import { fiverrUrl } from "@/data/schema";
import { footerSocials, navLinks, serviceLinks } from "@/data/nav";
import SectionContainer from "./SectionContainer";
import SubstackEmbed from "./SubstackEmbed";
import { BookCallLink, OutboundLink } from "@/components/TrackedCta";

const SOCIAL_TYPES: Record<string, string> = {
  GitHub: "github",
  LinkedIn: "linkedin",
  Substack: "substack",
  YouTube: "youtube",
  Instagram: "instagram",
  Upwork: "upwork",
  Freelancer: "freelancer",
  X: "x",
};

export default function SiteFooter({ showNewsletter = true }: { showNewsletter?: boolean }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] py-14">
      <SectionContainer className="grid gap-10 text-sm text-[var(--text-secondary)] lg:items-start lg:grid-cols-2">
        <div>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-xl font-bold tracking-tight text-[var(--text-primary)]"
          >
            Khelifi<span className="text-[var(--accent)]">.</span>
          </Link>
          <p className="mt-3 max-w-xs text-body-regular text-[var(--text-secondary)]">
            Mobile apps, web apps and AI automation, built by one developer and handed over with documentation.
          </p>
        </div>
        {showNewsletter ? <SubstackEmbed /> : null}
      </SectionContainer>
      <SectionContainer className="mt-12 grid gap-10 text-sm text-[var(--text-secondary)] md:grid-cols-4">
        <nav aria-label="Footer services">
          <h2 className="mb-4 text-caption text-[var(--text-tertiary)]">Services</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 md:grid-cols-1 md:gap-y-2">
            {serviceLinks.map((link) => (
              <Link key={link.href} href={link.href} className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--text-primary)]">
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
        <nav aria-label="Footer pages">
          <h2 className="mb-4 text-caption text-[var(--text-tertiary)]">Pages</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 md:grid-cols-1 md:gap-y-2">
            {navLinks.filter((link) => !link.href.includes("#")).map((link) => (
              <Link key={link.href} href={link.href} className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--text-primary)]">
                {link.label}
              </Link>
            ))}
            <Link href="/resume" data-ph-capture="footer-resume" className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--text-primary)]">
              Résumé
            </Link>
            <Link href="/contact" className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--text-primary)]">
              Contact
            </Link>
            <BookCallLink placement="footer" captureId="footer-book-call" className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--text-primary)]">
              Book a call
            </BookCallLink>
            <OutboundLink href={fiverrUrl} destinationType="fiverr" placement="footer" className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--text-primary)]">
              Fiverr
            </OutboundLink>
          </div>
        </nav>
        <nav aria-label="Footer free resources">
          <h2 className="mb-4 text-caption text-[var(--text-tertiary)]">Free resources</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 md:grid-cols-1 md:gap-y-2">
            <Link href="/checklist" className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--text-primary)]">
              App scoping checklist
            </Link>
            <Link href="/guides/ai-code-security-prompt-pack" className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--text-primary)]">
              7-prompt security audit pack
            </Link>
            <Link href="/guides/ai-coding-setup" className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--text-primary)]">
              AI coding setup guide
            </Link>
            <Link href="/resources" className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--text-primary)]">
              All free resources
            </Link>
          </div>
        </nav>
        <nav aria-label="Footer social links">
          <h2 className="mb-4 text-caption text-[var(--text-tertiary)]">Socials</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 md:grid-cols-1 md:gap-y-2">
            {footerSocials.map((link) => (
              <OutboundLink
                key={link.href}
                href={link.href}
                destinationType={SOCIAL_TYPES[link.label] ?? "social"}
                placement="footer"
                className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--text-primary)]"
              >
                {link.label}
              </OutboundLink>
            ))}
          </div>
        </nav>
      </SectionContainer>
      <SectionContainer className="mt-10 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-8 text-sm text-[var(--text-tertiary)] md:flex-row md:items-center md:justify-between">
        <p>© {currentYear} Salmen Khelifi. All rights reserved.</p>
        <OutboundLink
          href="mailto:hello@khelifi-salmen.com"
          destinationType="email"
          placement="footer"
          className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--text-primary)]"
        >
          hello@khelifi-salmen.com
        </OutboundLink>
      </SectionContainer>
    </footer>
  );
}
