import { faqJsonLd, type Faq as FaqItem } from "@/data/schema";

export default function Faq({ items, heading = "Questions people ask first" }: { items: readonly FaqItem[]; heading?: string }) {
  return (
    <section aria-labelledby="faq-heading" className="k-section k-split">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(items)) }} />
      <h2 id="faq-heading" className="k-h2">{heading}</h2>
      <div>
        {items.map((item) => (
          <div key={item.question} className="k-faq">
            <h3 className="text-h3">{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
