import Breadcrumbs from "@/components/Breadcrumbs";
import ClosingBand from "@/components/ClosingBand";
import SectionContainer from "@/components/SectionContainer";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import WorkGrid from "@/components/WorkGrid";
import { statusLabel } from "@/components/WorkIndex";
import { projects } from "@/data/projects";
import { collectionJsonLd } from "@/data/schema";
import { pageMetadata } from "@/lib/seo";

const title = "Mobile, Web & AI Projects by Salmen Khelifi";
const description =
  "Case studies by Salmen Khelifi: a founder network app, a travel eSIM store, booking systems, a car dealer site, online stores and WhatsApp automation.";

export const metadata = pageMetadata({ title, description, path: "/work" });

const categories = ["Mobile apps", "Web apps and SaaS", "Online stores", "AI automation", "Websites"];

/** Order on the page and filter group. A project missing here is listed last, under Websites. */
const placement: [string, string][] = [
  ["foundpeers", "Mobile apps"],
  ["foundpeers-esim", "Online stores"],
  ["luxenail", "Web apps and SaaS"],
  ["auto-bar", "Websites"],
  ["fiducia-servizi", "Websites"],
  ["chaktech", "Online stores"],
  ["noxivo", "AI automation"],
  ["adaptifit", "Mobile apps"],
  ["anlingo", "Web apps and SaaS"],
  ["luxe-spa", "Web apps and SaaS"],
  ["synclead", "Web apps and SaaS"],
  ["ai-workflow-automation", "AI automation"],
  ["noxivo-studio", "AI automation"],
  ["leyel", "Online stores"],
  ["velyssa", "Online stores"],
  ["hti-ecommerce", "Online stores"],
  ["chab-ka", "Online stores"],
  ["electronic-ecommerce", "Online stores"],
  ["rentiora", "Websites"],
  ["sainteagnes-blog", "Websites"],
  ["digitrends-dev", "Websites"],
  ["digitrends-pro", "Websites"],
];
const order = new Map(placement.map(([slug], index) => [slug, index]));
const group = new Map(placement);

const items = [...projects]
  .sort((a, b) => (order.get(a.slug) ?? 99) - (order.get(b.slug) ?? 99))
  .map((project) => ({
    slug: project.slug,
    title: project.title,
    tagline: project.tagline,
    category: group.get(project.slug) ?? "Websites",
    image: project.heroImage ?? project.gallery[0]?.src,
    status: project.snapshot?.status,
    statusLabel: project.snapshot?.status && statusLabel[project.snapshot.status],
  }));

export default function WorkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionJsonLd({ name: title, description, path: "/work", items: items.map((item) => ({ name: item.title, path: `/projects/${item.slug}` })) })),
        }}
      />
      <SiteHeader />
      <main id="main-content" className="k-main">
        <SectionContainer>
          <Breadcrumbs name="Work" path="/work" />
          <h1 className="k-h1 k-h1-page mt-4 max-w-4xl">Apps, stores and systems I have built.</h1>
          <p className="k-lead">My own products and client work, newest and strongest first. Each project says whether it is live or still in development, and what I did on it.</p>
          <WorkGrid items={items} categories={categories} />
        </SectionContainer>
      </main>
      <ClosingBand placement="work" />
      <SiteFooter />
    </>
  );
}
