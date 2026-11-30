import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WorkGrid from "@/components/WorkGrid";
import { siteUrl, socialImage, twitterImage } from "@/data/schema";

const title = "Software & Automation Project Portfolio | Salmen Khelifi";
const description =
  "Case studies by Salmen Khelifi: SaaS, AI chat and automation, e-commerce, booking systems, a founder network app and a travel eSIM store.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/work`,
    type: "website",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [twitterImage],
  },
};

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <SiteHeader />
      <main id="main-content" className="pt-28 pb-20">
        <WorkGrid />
      </main>
      <SiteFooter />
    </div>
  );
}
