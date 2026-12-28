import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import ClosingBand from "@/components/ClosingBand";
import Faq from "@/components/Faq";
import SectionContainer from "@/components/SectionContainer";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { BookCallLink, CtaLink } from "@/components/TrackedCta";
import WorkIndex from "@/components/WorkIndex";
import { personId, siteUrl } from "@/data/schema";
import { getService } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { getPostBySlug } from "@/lib/content/blog";
import { pageMetadata } from "@/lib/seo";

export function serviceMetadata(slug: string) {
  const { title, description } = getService(slug);
  return pageMetadata({ title, description, path: `/${slug}` });
}

export default function ServicePage({ slug }: { slug: string }) {
  const service = getService(slug);
  const url = `${siteUrl}/${slug}`;
  const guides = service.guides.map((guide) => getPostBySlug(guide)).filter((post) => post !== undefined);
  const review = service.review === undefined ? undefined : testimonials[service.review];

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            name: service.name,
            description: service.description,
            url,
            serviceType: service.name,
            areaServed: "Worldwide",
            provider: { "@id": personId },
          }),
        }}
      />
      <SiteHeader />
      <main id="main-content" className="k-main">
        <SectionContainer>
          <Breadcrumbs name={service.name} path={`/${slug}`} />
          <section className="k-service-top">
            <div>
              <h1 className="k-h1 k-h1-page">{service.h1}</h1>
              <p className="k-lead">{service.answer}</p>
              <div className="k-actions">
                <CtaLink ctaName="contact_me" destination="/contact" placement="service_page" captureId="service-contact" useNextLink className="cta-button cta-primary">
                  Tell me about your project
                </CtaLink>
                <BookCallLink placement="service_page" captureId="service-book-call" className="cta-button cta-secondary">
                  Book a 30-minute call
                </BookCallLink>
              </div>
            </div>
            <div className="k-panel" data-tone={service.tone}>
              <div className={service.image.frame === "phone" ? "k-phone" : "k-window"}>
                <Image
                  src={service.image.src}
                  alt={service.image.alt}
                  width={service.image.frame === "phone" ? 780 : 1280}
                  height={service.image.frame === "phone" ? 1688 : 800}
                  sizes={service.image.frame === "phone" ? "(max-width: 900px) 60vw, 18rem" : "(max-width: 900px) 100vw, 44rem"}
                  loading="eager"
                />
              </div>
            </div>
          </section>

          <section className="k-section k-split" aria-labelledby="problems-heading">
            <h2 id="problems-heading" className="k-h2">When people call me</h2>
            <ul className="k-lines">
              {service.problems.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>

          <section className="k-section" aria-labelledby="builds-heading">
            <h2 id="builds-heading" className="k-h2">What I build</h2>
            <div className="k-builds">
              {service.builds.map((item) => (
                <div key={item.title}>
                  <h3 className="text-h3">{item.title}</h3>
                  <p className="k-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="k-section" aria-labelledby="work-heading">
            <h2 id="work-heading" className="k-h2">Projects you can check</h2>
            <WorkIndex slugs={service.work} placement="service_page" />
          </section>

          {review && (
            <figure className="k-section k-quote">
              <blockquote>&ldquo;{review.quote}&rdquo;</blockquote>
              <figcaption>{review.author}, Freelancer.com. {review.work}.</figcaption>
            </figure>
          )}

          <section className="k-section" aria-labelledby="steps-heading">
            <h2 id="steps-heading" className="k-h2">How it goes</h2>
            <ol className="k-steps">
              {service.steps.map((step) => (
                <li key={step.title}>
                  <h3 className="text-h3">{step.title}</h3>
                  <p className="k-muted">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="k-muted mt-8">
              More about proposals, milestones and payment on the <Link className="k-inline" href="/pricing">pricing page</Link>.
            </p>
          </section>

          <Faq items={service.faqs} />

          <section className="k-section k-split" aria-labelledby="more-heading">
            <h2 id="more-heading" className="k-h2">Read more</h2>
            <ul className="k-links">
              {guides.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`}>{post.frontmatter.title} <ArrowRight aria-hidden="true" /></Link>
                </li>
              ))}
              {service.related.map((related) => (
                <li key={related}>
                  <Link href={`/${related}`}>{getService(related).name} <ArrowRight aria-hidden="true" /></Link>
                </li>
              ))}
            </ul>
          </section>
        </SectionContainer>
      </main>
      <ClosingBand placement="service_page" />
      <SiteFooter />
    </div>
  );
}
