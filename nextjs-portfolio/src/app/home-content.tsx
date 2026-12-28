import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ContactCTA from "@/components/ContactCTA";
import EngineeringProof from "@/components/EngineeringProof";
import Faq from "@/components/Faq";
import SectionContainer from "@/components/SectionContainer";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { CtaLink } from "@/components/TrackedCta";
import WorkIndex from "@/components/WorkIndex";
import { homeFaqs, homeWork } from "@/data/homepage";
import { serviceLinks } from "@/data/nav";
import { freelancerUrl } from "@/data/schema";
import { testimonials } from "@/data/testimonials";

const doors = [
  {
    href: "/mobile-app-developer",
    tone: "mobile",
    title: "Mobile apps",
    text: "iOS and Android, in Flutter or React Native.",
    image: { src: "/images/foundpeers/foundpeers-founder-profile-dark.webp", alt: "FoundPeers iOS app showing a founder profile", frame: "phone" },
  },
  {
    href: "/saas-developer",
    tone: "web",
    title: "Web apps",
    text: "SaaS products, stores and booking systems.",
    image: { src: "/images/auto-bar/home.webp", alt: "Auto-Bar car dealer website", frame: "window" },
  },
  {
    href: "/ai-automation-developer",
    tone: "ai",
    title: "AI automation",
    text: "Repetitive work, handled and checked.",
    image: { src: "/images/project-thumbnails/noxivo-v2.webp", alt: "Noxivo WhatsApp automation platform", frame: "window" },
  },
] as const;

const review = testimonials[0];

export default function HomeContent() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <SectionContainer className="k-main">
          <section className="k-top" aria-labelledby="home-heading">
            <h1 id="home-heading" className="k-h1">I build mobile and web apps, the backend and everything in between.</h1>
            <div>
              <p className="k-lead">
                I am Salmen Khelifi, a developer working remotely with founders and small companies. Clients rate me{" "}
                <a className="k-inline" href={freelancerUrl} target="_blank" rel="noreferrer">4.9 out of 5 on Freelancer.com</a>, from 9 reviews.
              </p>
              <div className="k-actions">
                <CtaLink ctaName="contact_me" destination="#contact" placement="hero" captureId="hero-contact" className="cta-button cta-primary">
                  Tell me about your project
                </CtaLink>
              </div>
            </div>
          </section>

          <section id="services" aria-label="Services" className="scroll-mt-28">
            <div className="k-doors">
              {doors.map((door, index) => (
                <Link key={door.href} href={door.href} className="k-door" data-tone={door.tone}>
                  <h2 className="k-h2">{door.title}</h2>
                  <p>{door.text}</p>
                  <div className="k-door-pic">
                    <div className={door.image.frame === "phone" ? "k-phone" : "k-window"}>
                      <Image
                        src={door.image.src}
                        alt={door.image.alt}
                        width={door.image.frame === "phone" ? 780 : 1280}
                        height={door.image.frame === "phone" ? 1688 : 800}
                        sizes={door.image.frame === "phone" ? "13.5rem" : "32rem"}
                        loading={index === 0 ? "eager" : "lazy"}
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <p className="k-muted mt-6">
              Also:{" "}
              {serviceLinks.slice(3).map((link, index) => (
                <span key={link.href}>
                  {index > 0 && ", "}
                  <Link className="k-inline" href={link.href}>{link.label.toLowerCase().replace("apis", "APIs")}</Link>
                </span>
              ))}
              .
            </p>
          </section>

          <section id="work" aria-labelledby="work-heading" className="k-section scroll-mt-28">
            <h2 id="work-heading" className="k-h2">Recent work</h2>
            <WorkIndex slugs={homeWork} placement="home" />
            <CtaLink ctaName="view_all_work" destination="/work" placement="home-work-section" captureId="home-view-all-work" useNextLink className="cta-button cta-secondary mt-8">
              See all projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </CtaLink>
          </section>

          <EngineeringProof />

          <section id="about" aria-labelledby="about-heading" className="k-section k-me scroll-mt-28">
            <div className="k-portrait">
              <Image src="/images/khelifi-salmen.webp" alt="Salmen Khelifi, mobile and web app developer" fill sizes="(max-width: 900px) 90vw, 24rem" className="object-cover" />
            </div>
            <div>
              <h2 id="about-heading" className="k-h2">You work with me, not an agency.</h2>
              <p className="k-lead">
                I write the code, answer the messages and hand over something your next developer can read. If a repair is enough, I will not sell you a rebuild.
              </p>
              <figure className="k-quote mt-8">
                <blockquote>&ldquo;{review.quote}&rdquo;</blockquote>
                <figcaption>{review.author}, Freelancer.com. {review.work}.</figcaption>
              </figure>
              <div className="k-actions">
                <Link href="/about" className="cta-button cta-secondary">More about me</Link>
              </div>
            </div>
          </section>

          <Faq items={homeFaqs} />
        </SectionContainer>
        <ContactCTA />
      </main>
      <SiteFooter />
    </>
  );
}
