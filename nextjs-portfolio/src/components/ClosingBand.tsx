import SectionContainer from "@/components/SectionContainer";
import { BookCallLink, CtaLink } from "@/components/TrackedCta";

export default function ClosingBand({
  heading = "Have an app or a system in mind?",
  placement,
}: {
  heading?: string;
  placement: string;
}) {
  return (
    <section className="k-band" aria-labelledby="closing-heading">
      <SectionContainer className="k-band-inner">
        <h2 id="closing-heading" className="k-h2">{heading}</h2>
        <div className="k-actions">
          <CtaLink ctaName="contact_me" destination="/contact" placement={placement} captureId={`${placement}-contact`} useNextLink className="cta-button cta-primary">
            Tell me about your project
          </CtaLink>
          <BookCallLink placement={placement} captureId={`${placement}-book-call`} className="k-band-link">
            Book a 30-minute call
          </BookCallLink>
        </div>
      </SectionContainer>
    </section>
  );
}
