import type { Project } from "@/data/projects";
import type { BlogPost } from "@/lib/content/blog";

export const siteUrl = "https://www.khelifi-salmen.com";
export const bookingUrl = "https://cal.com/salmen-khelifi/30min";
export const freelancerUrl = "https://www.freelancer.com/u/khelifisalmen";
export const githubUrl = "https://github.com/salmenkhelifi1";
export const linkedinUrl = "https://www.linkedin.com/in/salmen-khelifi/";
export const facebookUrl = "https://www.facebook.com/khelifisalmen1";
export const instagramUrl = "https://www.instagram.com/khelifi.salmen/";
export const substackUrl = "https://salmenkhelifi.substack.com/";
export const youtubeUrl = "https://www.youtube.com/@khelifisalmen";
export const xUrl = "https://x.com/salmenkhelifi_";
export const upworkUrl = "https://www.upwork.com/freelancers/~01f5b8025abe71abf2";
export const authorProfileUrl = `${siteUrl}/resume`;
export const fiverrUrl = "https://www.fiverr.com/salmenkhlifi";

export const personId = `${siteUrl}/#person`;
export const websiteId = `${siteUrl}/#website`;
export const socialImage = {
  url: `${siteUrl}/opengraph-image`,
  alt: "Salmen Khelifi - Mobile & Web App Developer | AI Automation",
};
export const twitterImage = {
  url: `${siteUrl}/twitter-image`,
  alt: socialImage.alt,
};

export const siteJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: "Salmen Khelifi",
    jobTitle: "Mobile and web app developer",
    url: authorProfileUrl,
    email: "hello@khelifi-salmen.com",
    description:
      "Mobile and web app developer working remotely worldwide on iOS, Android, SaaS products, API integrations, and AI automation.",
    image: `${siteUrl}/images/salmen-khelifi-full-stack-developer-portrait.jpg`,
    worksFor: { "@type": "Organization", name: "Vazygo" },
    sameAs: [
      githubUrl,
      linkedinUrl,
      substackUrl,
      youtubeUrl,
      instagramUrl,
      freelancerUrl,
      facebookUrl,
      xUrl,
      upworkUrl,
      fiverrUrl,
    ],
    knowsAbout: [
      "React",
      "Next.js",
      "Node.js",
      "Flutter",
      "React Native",
      "DevOps",
      "PostgreSQL",
      "AI integration",
      "Gemini API",
      "OpenAI API",
      "Docker",
      "Linux",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: "Salmen Khelifi",
    url: siteUrl,
    description:
      "Portfolio, case studies, engineering writing, and contact details for Salmen Khelifi.",
    creator: {
      "@id": personId,
    },
  },
];

export const authorProfileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${authorProfileUrl}#profile`,
  url: authorProfileUrl,
  mainEntity: {
    "@type": "Person",
    "@id": personId,
  },
};

type BreadcrumbItem = {
  name: string;
  url: string;
};

export function breadcrumbJsonLd(items: readonly BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function projectCreativeWorkJsonLd(project: Project) {
  const projectUrl = `${siteUrl}/projects/${project.slug}`;
  const credit = project.snapshot?.team
    ? {
        contributor: {
          "@id": personId,
        },
      }
    : {
        author: {
          "@id": personId,
        },
      };

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${projectUrl}#creative-work`,
    name: project.title,
    description: project.tagline,
    url: projectUrl,
    image: project.heroImage ? `${siteUrl}${project.heroImage}` : undefined,
    ...credit,
    keywords: project.badges,
    genre: project.category,
  };
}

export function projectJsonLd(project: Project) {
  const projectUrl = `${siteUrl}/projects/${project.slug}`;

  return [
    breadcrumbJsonLd([
      { name: "Home", url: siteUrl },
      { name: "Work", url: `${siteUrl}/work` },
      { name: project.title, url: projectUrl },
    ]),
    projectCreativeWorkJsonLd(project),
    ...(project.heroVideo && project.heroVideoDate && project.heroImage
      ? [
          {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            "@id": `${projectUrl}#video`,
            name: `${project.title} video demo`,
            description: project.tagline,
            thumbnailUrl: `${siteUrl}${project.heroImage}`,
            uploadDate: `${project.heroVideoDate}T00:00:00Z`,
            ...(project.heroVideoSeconds ? { duration: `PT${project.heroVideoSeconds}S` } : {}),
            contentUrl: `${siteUrl}${project.heroVideo}`,
          },
        ]
      : []),
  ];
}

export function articleJsonLd(post: BlogPost) {
  const postUrl = `${siteUrl}/blog/${post.slug}`;
  const canonicalUrl = post.frontmatter.canonicalUrl || postUrl;

  return [
    breadcrumbJsonLd([
      { name: "Home", url: siteUrl },
      { name: "Blog", url: `${siteUrl}/blog` },
      { name: post.frontmatter.title, url: postUrl },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${canonicalUrl}#article`,
      headline: post.frontmatter.title,
      description: post.frontmatter.seoDescription || post.frontmatter.excerpt,
      url: canonicalUrl,
      datePublished: post.frontmatter.publishedAt,
      dateModified: post.frontmatter.updatedAt || post.frontmatter.publishedAt,
      author: {
        "@type": "Person",
        "@id": personId,
        name: post.frontmatter.author,
        url: authorProfileUrl,
      },
      publisher: {
        "@type": "Person",
        "@id": personId,
        name: "Salmen Khelifi",
        url: authorProfileUrl,
      },
      image: post.frontmatter.cover
        ? `${siteUrl}${post.frontmatter.cover}`
        : socialImage.url,
      keywords: post.frontmatter.tags.join(", "),
      articleSection: post.frontmatter.category,
    },
  ];
}

export type Faq = { question: string; answer: string };

export function faqJsonLd(faqs: readonly Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function collectionJsonLd(input: {
  name: string;
  description: string;
  path: string;
  items: readonly { name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: input.name,
    description: input.description,
    url: `${siteUrl}${input.path}`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: input.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: `${siteUrl}${item.path}`,
      })),
    },
  };
}
