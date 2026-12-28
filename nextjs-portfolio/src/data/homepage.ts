import { Database, LucideIcon, Network, ScanEye, Zap } from "lucide-react";
import type { Faq } from "@/data/schema";

export interface TechnicalDepthItem {
  icon: LucideIcon;
  title: string;
  problem: string;
  decision: string;
  projectLabel: string;
  href: string;
}

export const BLUR_PLACEHOLDER =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAFAAgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDhc+1FFFUB/9k=";

/** Rows under "Recent work" on the home page, strongest proof first. */
export const homeWork = [
  "foundpeers",
  "foundpeers-esim",
  "luxenail",
  "auto-bar",
  "fiducia-servizi",
  "chaktech",
  "noxivo",
  "adaptifit",
] as const;

export const technicalDepth: TechnicalDepthItem[] = [
  {
    icon: Zap,
    title: "Two people, one free slot",
    problem: "A free time shown in the browser can be gone a second later, when another client books it.",
    decision:
      "The server checks the slot again inside a database transaction, and the database rejects overlapping bookings for the same specialist.",
    projectLabel: "LuxeNail.art",
    href: "/projects/luxenail",
  },
  {
    icon: Database,
    title: "Leaving WooCommerce with the catalog intact",
    problem: "A store with a large catalog had to move to a custom platform without selling broken products.",
    decision:
      "I imported the old database, compared both sides with a script and blocked every product without a price before the domain switched.",
    projectLabel: "ChakTech",
    href: "/projects/chaktech",
  },
  {
    icon: Network,
    title: "A paid eSIM that cannot be delivered",
    problem: "Payment and supplier calls can fail, arrive late or arrive twice, and a customer is waiting at an airport.",
    decision:
      "Every event is stored once, deliveries are retried from a queue, and if the network still fails the money goes back to the customer's wallet.",
    projectLabel: "FoundPeers eSIM",
    href: "/projects/foundpeers-esim",
  },
  {
    icon: ScanEye,
    title: "Reading body movement on a phone",
    problem: "Sending workout video to a server is slow, costs data and asks people to share private footage.",
    decision: "Pose detection runs on the phone itself, so the camera video never leaves it.",
    projectLabel: "Adaptifit",
    href: "/projects/adaptifit",
  },
];

export const homeFaqs: Faq[] = [
  {
    question: "What does Salmen Khelifi do?",
    answer:
      "Salmen Khelifi is a mobile and web app developer who works remotely with clients worldwide. He builds iOS and Android apps, SaaS products, online stores and booking systems, and automates repetitive work with AI. He writes the interface, the backend and the database himself.",
  },
  {
    question: "Do you work alone or with a team?",
    answer:
      "Alone. You talk to the person who writes the code. When a project is too big for one developer, I tell you before we start.",
  },
  {
    question: "How do we start?",
    answer:
      "Send a short message about the problem or book a 30-minute call. After that you get a written proposal with scope, milestones and price, and nothing starts until you agree to it.",
  },
  {
    question: "Can you work on a product that already exists?",
    answer:
      "Yes. I read the code, run it and tell you what is safe to change. I prefer focused repairs to a rewrite, unless the rewrite is clearly cheaper.",
  },
];

export interface ProcessStep {
  title: string;
  text: string;
}

export const processSteps: ProcessStep[] = [
  { title: "Call", text: "30 minutes about your goal, what exists today, your timing and your budget." },
  { title: "Advice", text: "I tell you what I would build first, what it depends on and what could go wrong." },
  { title: "Proposal", text: "A written scope with deliverables, milestones and a payment schedule." },
  { title: "Work", text: "Short steps you can see and test, then the handover with documentation." },
];
