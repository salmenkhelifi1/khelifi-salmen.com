import {
  freelancerUrl,
  githubUrl,
  instagramUrl,
  linkedinUrl,
  substackUrl,
  upworkUrl,
  xUrl,
  youtubeUrl,
} from "@/data/schema";

// Kept apart from homepage.ts: the header is a client component, so anything
// imported next to these links is sent to every visitor.
export const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
] as const;

export const serviceLinks = [
  { href: "/mobile-app-developer", label: "Mobile apps" },
  { href: "/saas-developer", label: "Web apps and SaaS" },
  { href: "/ai-automation-developer", label: "AI automation" },
  { href: "/booking-system-developer", label: "Booking systems" },
  { href: "/ecommerce-developer", label: "Online stores" },
  { href: "/api-integration-developer", label: "APIs and integrations" },
] as const;

export const footerSocials = [
  { href: githubUrl, label: "GitHub" },
  { href: linkedinUrl, label: "LinkedIn" },
  { href: substackUrl, label: "Substack" },
  { href: youtubeUrl, label: "YouTube" },
  { href: instagramUrl, label: "Instagram" },
  { href: upworkUrl, label: "Upwork" },
  { href: freelancerUrl, label: "Freelancer" },
  { href: xUrl, label: "X" },
] as const;
