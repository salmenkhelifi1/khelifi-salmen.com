import { projects } from "@/data/projects";
import { bookingUrl, siteUrl } from "@/data/schema";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { homeFaqs, processSteps } from "@/data/homepage";
import { less, more, pricingFaqs, waysToWork } from "@/data/pricing";
import { statusLabel } from "@/components/WorkIndex";

// Plain-text versions of the site for AI assistants. Built from the same data
// as the pages, so they cannot say something the site does not.

const contact = `## Contact

- Book a free 30-minute call: ${bookingUrl}
- Email: hello@khelifi-salmen.com
- Contact form: ${siteUrl}/contact`;

const faqText = (items: readonly { question: string; answer: string }[]) =>
  items.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n");

export function servicesText(): string {
  const body = services
    .map((service) => `## ${service.name}

Page: ${siteUrl}/${service.slug}

${service.answer}

${service.builds.map((item) => `- ${item.title}: ${item.text}`).join("\n")}`)
    .join("\n\n");
  return `# Services by Salmen Khelifi

> Mobile and web app developer. Works remotely with clients worldwide.

${body}

${contact}
`;
}

export function pricingText(): string {
  return `# How Salmen Khelifi prices a project

> There is no public price list. Each project gets a written proposal after a free 30-minute call. Page: ${siteUrl}/pricing

## Steps

${processSteps.map((step, index) => `${index + 1}. ${step.title}: ${step.text}`).join("\n")}

## Ways to work together

${waysToWork.map((way) => `- ${way.title}: ${way.text}`).join("\n")}

## What adds work

${more.map((item) => `- ${item}`).join("\n")}

## What keeps a project small

${less.map((item) => `- ${item}`).join("\n")}

## Questions

${faqText(pricingFaqs)}

${contact}
`;
}

export function fullText(): string {
  const work = projects
    .map((project) => {
      const { snapshot } = project;
      const facts = [
        snapshot?.status && `Status: ${statusLabel[snapshot.status]}`,
        snapshot?.role && `Role: ${snapshot.role}`,
        project.links.live && `Live: ${project.links.live}`,
      ].filter(Boolean);
      return `### ${project.title}

Case study: ${siteUrl}/projects/${project.slug}
${facts.join("\n")}

${project.overview.what}${project.scope ? `\n\n${project.scope}` : ""}`;
    })
    .join("\n\n");

  return `# Salmen Khelifi

> Mobile and web app developer. Builds iOS and Android apps, SaaS products, online stores and booking systems, and automates repetitive work with AI. Works remotely with clients worldwide.

${faqText(homeFaqs)}

## Services

${services.map((service) => `- [${service.name}](${siteUrl}/${service.slug}): ${service.description}`).join("\n")}

## Projects

${work}

## Client reviews

4.9 out of 5 from 9 reviews on Freelancer.com: https://www.freelancer.com/u/khelifisalmen

${testimonials.map((item) => `- ${item.author} (${item.work}, ${item.rating} out of 5): "${item.quote}"`).join("\n")}

${contact}
`;
}
