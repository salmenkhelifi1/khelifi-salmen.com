import Breadcrumbs from "@/components/Breadcrumbs";
import ContactCTA from "@/components/ContactCTA";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact a Mobile & Web App Developer | Salmen Khelifi",
  description: "Tell me about your app, website or automation. Send a short brief, email me, or book a 30-minute call. I read every message and reply by email.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="sr-only"><Breadcrumbs name="Contact" path="/contact" /></div>
        <ContactCTA headingLevel="h1" />
      </main>
      <SiteFooter />
    </>
  );
}
