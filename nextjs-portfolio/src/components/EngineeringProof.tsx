import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { technicalDepth } from "@/data/homepage";

export default function EngineeringProof() {
  return (
    <section id="technical-depth" aria-labelledby="proof-heading" className="k-section">
      <h2 id="proof-heading" className="k-h2">What happens when something goes wrong</h2>
      <p className="k-lead">Most of the work in an app is the part nobody sees. Four real cases from these projects.</p>
      <div className="k-builds">
        {technicalDepth.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title}>
              <Icon className="mb-4 h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
              <h3 className="text-h3">{item.title}</h3>
              <p className="k-muted">{item.problem}</p>
              <p className="text-[var(--text-primary)]">{item.decision}</p>
              <Link href={item.href} className="project-link mt-3 inline-flex min-h-11 items-center font-semibold">
                {item.projectLabel} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
