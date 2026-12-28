import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ClosingBand from "@/components/ClosingBand";
import Faq from "@/components/Faq";
import SectionContainer from "@/components/SectionContainer";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { BookCallLink } from "@/components/TrackedCta";
import { processSteps } from "@/data/homepage";
import { less, more, pricingFaqs, waysToWork } from "@/data/pricing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "App Development Pricing, Explained | Salmen Khelifi",
  description: "How I price mobile apps, web apps and automation: a free 30-minute call, a written proposal with milestones, and what makes a project cost more or less.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="k-main">
        <SectionContainer>
          <Breadcrumbs name="Pricing" path="/pricing" />
          <h1 className="k-h1 k-h1-page mt-4 max-w-4xl">You see the full price before we start.</h1>
          <p className="k-lead">
            I price each project after a free 30-minute call. You receive a written proposal with the scope, the milestones and the payment schedule, and work starts only when you agree. There is no fixed price list, because the same idea can be a small job or a large one.
          </p>
          <div className="k-actions">
            <BookCallLink placement="pricing" captureId="pricing-book-call" className="cta-button cta-primary">Book the free call</BookCallLink>
            <Link href="/contact" className="cta-button cta-secondary">Send a message instead</Link>
          </div>

          <section className="k-section" aria-labelledby="process-heading">
            <h2 id="process-heading" className="k-h2">From first call to working product</h2>
            <ol className="k-steps">
              {processSteps.map((step) => (
                <li key={step.title}><h3 className="text-h3">{step.title}</h3><p className="k-muted">{step.text}</p></li>
              ))}
            </ol>
          </section>

          <section className="k-section k-split" aria-labelledby="ways-heading">
            <h2 id="ways-heading" className="k-h2">Three ways to work together</h2>
            <div>
              {waysToWork.map((way) => (
                <div key={way.title} className="k-faq"><h3 className="text-h3">{way.title}</h3><p>{way.text}</p></div>
              ))}
            </div>
          </section>

          <section className="k-section" aria-labelledby="factors-heading">
            <h2 id="factors-heading" className="k-h2">What moves the price</h2>
            <div className="k-factors">
              <div>
                <h3 className="text-h3">Adds work</h3>
                <ul className="k-lines">{more.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div>
                <h3 className="text-h3">Keeps it small</h3>
                <ul className="k-lines">{less.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </div>
            <p className="k-muted mt-8">
              Not sure about your scope? The <Link className="k-inline" href="/checklist">12-question checklist</Link> helps you prepare, and{" "}
              <Link className="k-inline" href="/blog/small-business-website-cost">this guide explains website costs</Link>.
            </p>
          </section>

          <Faq items={pricingFaqs} />
        </SectionContainer>
      </main>
      <ClosingBand heading="Tell me what you want to build." placement="pricing" />
      <SiteFooter />
    </>
  );
}
