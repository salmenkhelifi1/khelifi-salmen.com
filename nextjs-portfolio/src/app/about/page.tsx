import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ClosingBand from "@/components/ClosingBand";
import SectionContainer from "@/components/SectionContainer";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import WorkIndex from "@/components/WorkIndex";
import { freelancerUrl, githubUrl, linkedinUrl, personId, siteUrl } from "@/data/schema";
import { testimonials } from "@/data/testimonials";
import { pageMetadata } from "@/lib/seo";

const title = "About Salmen Khelifi, Mobile & Web App Developer";
const description = "Salmen Khelifi is a mobile and web app developer. He builds FoundPeers and Noxivo, works full-stack at Vazygo, and takes on remote client projects.";

export const metadata = pageMetadata({ title, description, path: "/about" });

const history = [
  { when: "Since July 2026", title: "FoundPeers, founder", text: "An iOS app that helps founders meet other founders nearby, still in development, and a travel eSIM store that is already live." },
  { when: "Since April 2025", title: "Vazygo, full-stack developer", text: "Full-time and remote, across several projects with Next.js, Nuxt, Node.js and Express." },
  { when: "2024 to 2025", title: "DIGITRENDS, backend and full-stack developer", text: "More than ten client sites with sign-in, REST APIs and database design." },
  { when: "2021 to 2022", title: "Base Développement, CMS developer", text: "Custom WordPress and WooCommerce websites and online stores." },
];

const principles = [
  { title: "Repair before rewrite", text: "Working software has value. I change what is broken and leave the rest alone, unless a rebuild is clearly cheaper." },
  { title: "The server decides", text: "Prices, free slots and permissions are checked on the server. A screen can be wrong, the data must not be." },
  { title: "Say what is not finished", text: "Every project on this site is marked live or in development. If I have no measured result, I do not write one." },
  { title: "AI helps, I decide", text: "I use AI tools for research and repetitive work. Architecture, review and the final decision are mine." },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@type": "AboutPage", name: title, description, url: `${siteUrl}/about`, mainEntity: { "@id": personId } }),
        }}
      />
      <SiteHeader />
      <main id="main-content" className="k-main">
        <SectionContainer>
          <Breadcrumbs name="About" path="/about" />
          <section className="k-me mt-4">
            <div className="k-portrait">
              <Image src="/images/khelifi-salmen.webp" alt="Portrait of Salmen Khelifi" fill loading="eager" sizes="(max-width: 900px) 90vw, 24rem" className="object-cover" />
            </div>
            <div>
              <h1 className="k-h1 k-h1-page">Salmen Khelifi, mobile and web app developer.</h1>
              <p className="k-lead">
                I work remotely with founders and small companies. I build my own products, FoundPeers and Noxivo, I am a full-stack developer at Vazygo, and I take on client projects: apps, stores, booking systems and automation.
              </p>
              <div className="k-actions">
                <Link href="/resume" className="cta-button cta-primary">Read my résumé</Link>
                <a href={linkedinUrl} target="_blank" rel="noreferrer" className="cta-button cta-secondary">LinkedIn</a>
                <a href={githubUrl} target="_blank" rel="noreferrer" className="cta-button cta-secondary">GitHub</a>
              </div>
            </div>
          </section>

          <section className="k-section k-split" aria-labelledby="story-heading">
            <h2 id="story-heading" className="k-h2">What I have done so far</h2>
            <div>
              {history.map((item) => (
                <div key={item.title} className="k-faq">
                  <p className="k-when">{item.when}</p>
                  <h3 className="text-h3">{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="k-section" aria-labelledby="principles-heading">
            <h2 id="principles-heading" className="k-h2">How I work</h2>
            <div className="k-builds">
              {principles.map((item) => (
                <div key={item.title}><h3 className="text-h3">{item.title}</h3><p className="k-muted">{item.text}</p></div>
              ))}
            </div>
          </section>

          <section className="k-section" aria-labelledby="reviews-heading">
            <h2 id="reviews-heading" className="k-h2">What clients say</h2>
            <div className="k-reviews">
              {testimonials.slice(0, 3).map((item) => (
                <figure key={item.quote}>
                  <blockquote>&ldquo;{item.quote}&rdquo;</blockquote>
                  <figcaption className="k-muted">{item.author}. {item.work}.</figcaption>
                </figure>
              ))}
            </div>
            <p className="k-muted mt-8">
              4.9 out of 5 from 9 reviews. <a className="k-inline" href={freelancerUrl} target="_blank" rel="noreferrer">Read them on Freelancer.com</a>.
            </p>
          </section>

          <section className="k-section" aria-labelledby="products-heading">
            <h2 id="products-heading" className="k-h2">My own products</h2>
            <WorkIndex slugs={["foundpeers", "foundpeers-esim", "noxivo", "anlingo"]} placement="about" />
          </section>
        </SectionContainer>
      </main>
      <ClosingBand placement="about" />
      <SiteFooter />
    </>
  );
}
