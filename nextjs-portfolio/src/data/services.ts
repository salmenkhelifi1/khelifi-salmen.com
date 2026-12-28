import type { Faq } from "@/data/schema";

export type ServiceTone = "mobile" | "web" | "ai" | "booking" | "store" | "api";

export type Service = {
  slug: string;
  tone: ServiceTone;
  /** Short name used in links, breadcrumbs and structured data. */
  name: string;
  title: string;
  description: string;
  h1: string;
  /** Direct answer in 40 to 60 words: what I do, for whom, with what. */
  answer: string;
  /** Second paragraph for the header, optional. */
  note?: string;
  image: { src: string; alt: string; frame: "phone" | "window" };
  problems: string[];
  builds: { title: string; text: string }[];
  /** Project slugs, strongest proof first. */
  work: string[];
  steps: { title: string; text: string }[];
  faqs: Faq[];
  /** Blog slugs. */
  guides: string[];
  related: string[];
  /** Index in testimonials.ts, only when the review is about this kind of work. */
  review?: number;
};

const costAnswer =
  "There is no price list, because two projects with the same name can be very different in size. After a 30-minute call I send a written proposal with the scope, the milestones and the payment schedule. You see the full amount before you agree to anything.";

export const services: Service[] = [
  {
    slug: "mobile-app-developer",
    tone: "mobile",
    name: "Mobile app development",
    title: "Mobile App Developer for iOS & Android | Salmen Khelifi",
    description:
      "Hire a mobile app developer for iOS and Android. I build Flutter and React Native apps with the backend, accounts and data rules behind them.",
    h1: "Mobile apps for iOS and Android, with the backend included.",
    answer:
      "I am Salmen Khelifi, a mobile app developer. I build iOS and Android apps in Flutter or React Native, together with the backend, the database and the admin they need. You work with one person from the first screen to the store submission.",
    image: {
      src: "/images/foundpeers/foundpeers-founder-profile-dark.webp",
      alt: "FoundPeers iOS app showing a founder profile with a Connect button",
      frame: "phone",
    },
    problems: [
      "You have an app idea and need a first version people can hold and test.",
      "You already have a web product and your users keep asking for an app.",
      "Your current app crashes, or the person who built it is gone.",
      "You have the design, but nobody to build the app and the server behind it.",
    ],
    builds: [
      { title: "One app for both stores", text: "A single Flutter or React Native code base for iPhone and Android." },
      { title: "The server behind it", text: "Accounts, database, permissions and an API, with Supabase, FastAPI or Node.js." },
      { title: "Camera and on-device AI", text: "For example live pose detection that runs on the phone, without sending video to a server." },
      { title: "Companion apps", text: "A mobile app for a SaaS product or store you already run, on the same accounts and data." },
    ],
    work: ["foundpeers", "adaptifit", "anlingo"],
    steps: [
      { title: "Scope", text: "We agree on who the app is for and the smallest version worth launching." },
      { title: "Prototype", text: "You get a build on your own phone early, so decisions are made on a real screen." },
      { title: "Build", text: "Screens, backend and tests grow together in short steps you can review." },
      { title: "Release", text: "Store pages, review questions and the handover of code and accounts." },
    ],
    faqs: [
      {
        question: "Should my app use Flutter or React Native?",
        answer:
          "Both can ship one app to iPhone and Android. React Native fits well when your team already writes React. Flutter fits well when you want the same custom design on every phone. I work in both, so the choice follows your product and your team.",
      },
      {
        question: "Do you also build the backend?",
        answer:
          "Yes. Most apps need accounts, a database, permissions and notifications, so I build the app and the server together. FoundPeers runs on Supabase and Adaptifit runs on a FastAPI backend that I wrote.",
      },
      { question: "How much does a mobile app cost?", answer: costAnswer },
      {
        question: "How long does it take to build an app?",
        answer:
          "It depends on the number of screens, whether people need accounts or payments, and how ready the design is. I put dates on the milestones in the proposal, once I know the scope, instead of guessing a number up front.",
      },
      {
        question: "Can you continue an app that someone else started?",
        answer:
          "Yes. I first read the code, run it, and tell you what is solid and what is risky. Then we decide together whether to fix it or replace parts of it. I do not start with a rewrite.",
      },
    ],
    guides: ["publish-app-app-store-google-play", "take-over-app-from-another-developer", "questions-to-answer-before-hiring-a-mobile-app-developer", "flutter-or-react-native-how-to-choose"],
    related: ["saas-developer", "api-integration-developer"],
  },
  {
    slug: "saas-developer",
    tone: "web",
    name: "Web app and SaaS development",
    title: "Full-Stack SaaS Developer for Hire | Salmen Khelifi",
    description:
      "Hire a full-stack developer to build a SaaS product or web app, or improve the one you have. Next.js, Node.js and PostgreSQL, from database to interface.",
    h1: "Web apps and SaaS products, from the database to the screen.",
    answer:
      "I am Salmen Khelifi, a full-stack developer. I build SaaS products, customer portals and internal tools with Next.js, Node.js and PostgreSQL, and I improve products that already exist. One person owns the result: interface, API, database, integrations, tests and deployment.",
    image: {
      src: "/images/foundpeers-esim/home.webp",
      alt: "FoundPeers eSIM web store home page",
      frame: "window",
    },
    problems: [
      "You have a validated need and want a working first version, not a slide deck.",
      "Your product is slow or fragile, and every change breaks something else.",
      "Your team runs the business on spreadsheets, plugins and copy and paste.",
      "You are coordinating a frontend, a backend and a database person for one product.",
    ],
    builds: [
      { title: "SaaS products", text: "Accounts, roles, separate data for each customer, usage limits and billing." },
      { title: "Internal tools", text: "Dashboards and admin panels that replace the spreadsheet everybody is afraid to touch." },
      { title: "Background work", text: "Queues for emails, notifications and long tasks, with retries when a provider is down." },
      { title: "Repairs and upgrades", text: "Speed, reliability and new features in a code base you already have." },
    ],
    work: ["foundpeers-esim", "auto-bar", "luxenail", "noxivo", "anlingo"],
    steps: [
      { title: "Understand", text: "You send the problem, your current stack and the result you want." },
      { title: "Plan", text: "I reply with the scope, the risks and what to build first." },
      { title: "Build", text: "Small tested steps, with a working version online early." },
      { title: "Hand over", text: "Code, accounts and documentation, so the next developer can continue." },
    ],
    faqs: [
      {
        question: "What do you use to build web apps?",
        answer:
          "Mostly Next.js, React and TypeScript for the interface, Node.js for the API and PostgreSQL for the data. If you already have a stack that works, I stay with it.",
      },
      {
        question: "Can one developer build a whole SaaS product?",
        answer:
          "For a first version, yes, when the scope is clear. FoundPeers eSIM is an example: I built the store, the payments, the refund logic and the delivery queue alone. A larger product needs a team, and I will say so when that is the case.",
      },
      { question: "How much does a SaaS or web app cost?", answer: costAnswer },
      {
        question: "Do I need a custom web app, or is a ready-made tool enough?",
        answer:
          "If a ready-made tool covers most of what you need, use it. Custom work makes sense when the workflow is what makes your business different, or when you pay for several tools that do not talk to each other.",
      },
    ],
    guides: ["when-to-use-custom-web-app", "wordpress-vs-custom-website", "nextjs-project-structure-solo-developer-scale"],
    related: ["mobile-app-developer", "booking-system-developer", "ecommerce-developer"],
  },
  {
    slug: "ai-automation-developer",
    tone: "ai",
    name: "AI automation development",
    title: "AI Automation Developer for Hire | Salmen Khelifi",
    description:
      "Hire an AI automation developer to connect your forms, inbox, WhatsApp and CRM. Every step is checked, logged and easy to stop when something looks wrong.",
    h1: "AI automation that handles the repetitive work and shows its steps.",
    answer:
      "I am Salmen Khelifi, a developer who automates repetitive work with AI. I connect email, WhatsApp, forms and your CRM, let a model read and sort what comes in, and keep a person in control of anything that matters. Each step is logged, so you can see what happened and why.",
    image: {
      src: "/images/project-thumbnails/noxivo-v2.webp",
      alt: "Noxivo WhatsApp automation platform",
      frame: "window",
    },
    problems: [
      "Leads arrive in four places and someone copies them into the CRM by hand.",
      "The same questions are answered on WhatsApp all day.",
      "An automation broke last month and nobody noticed until a customer complained.",
      "You tried an AI tool, but it makes things up and you cannot check it.",
    ],
    builds: [
      { title: "Lead handling", text: "Capture, sort and assign every enquiry, whatever channel it came from." },
      { title: "WhatsApp and email assistants", text: "Drafts and answers from your own information, with a person taking over when needed." },
      { title: "Document and message sorting", text: "Turn free text into clean records your other tools can use." },
      { title: "Repairs", text: "Sign-in errors, lost webhooks and flows that stop without telling anyone." },
    ],
    work: ["noxivo", "ai-workflow-automation", "synclead", "noxivo-studio"],
    steps: [
      { title: "Map", text: "We write down the manual process and the decisions a person makes in it." },
      { title: "Limit", text: "We choose what the AI may do alone and what always needs approval." },
      { title: "Build and test", text: "Real examples, including the strange ones, before it touches a customer." },
      { title: "Hand over", text: "Logs, alerts and a short guide, so your team can run it." },
    ],
    faqs: [
      {
        question: "What can I automate with AI?",
        answer:
          "Good first candidates are tasks that repeat every day and follow a pattern: sorting enquiries, filling in the CRM, drafting replies, reading documents. Tasks with rare, expensive mistakes should keep a person in the loop.",
      },
      {
        question: "What happens when the AI is wrong?",
        answer:
          "The system is built for that. Low-confidence results go to a person, important actions wait for approval, and every step is logged. You can switch a step off without stopping the rest.",
      },
      {
        question: "Which tools can you connect?",
        answer:
          "Anything with an API or webhooks. I have worked with WhatsApp, Gmail, Google services, SMS, CRMs and several AI providers, including OpenAI and Gemini.",
      },
      { question: "How much does an automation cost?", answer: costAnswer },
      {
        question: "Can you fix an automation that already exists?",
        answer:
          "Yes. Repairs are a common start: sign-in errors with Google, webhooks that arrive twice, or a flow that fails silently. I find the cause first and then tell you whether a repair or a small rebuild is cheaper.",
      },
    ],
    guides: ["business-processes-to-automate", "vibe-coding-isnt-the-problem-shipping-unverified-ai-code"],
    related: ["api-integration-developer", "saas-developer"],
    review: 0,
  },
  {
    slug: "booking-system-developer",
    tone: "booking",
    name: "Booking system development",
    title: "Booking System Developer for Hire | Salmen Khelifi",
    description:
      "Hire a developer for an online booking system for your salon, clinic, studio or showroom. Real staff availability, no double bookings, several languages.",
    h1: "Online booking that cannot double‑book your team.",
    answer:
      "I am Salmen Khelifi, a developer who builds booking systems for salons, clinics, studios and showrooms. Customers pick a service, a person and a free time. The server checks every request against your real hours, staff and durations before it is saved, so two people never get the same slot.",
    image: {
      src: "/images/project-thumbnails/luxe-nail-v2.webp",
      alt: "LuxeNail.art salon booking website",
      frame: "window",
    },
    problems: [
      "Clients book by phone or message, and the calendar is always out of date.",
      "Two people end up with the same specialist at the same time.",
      "Your booking tool ignores durations, breaks or who can do which service.",
      "Confirmations and reminders are still sent by hand.",
    ],
    builds: [
      { title: "Availability that is true", text: "Services, durations, breaks, opening hours and staff skills, all in one calendar." },
      { title: "Double-booking protection", text: "The database refuses a second booking for the same slot, even when two arrive together." },
      { title: "Staff area", text: "New requests, client history and changes, for the front desk and the owner." },
      { title: "Several languages", text: "Including right-to-left languages such as Arabic." },
    ],
    work: ["luxenail", "luxe-spa", "auto-bar"],
    steps: [
      { title: "Your rules", text: "You tell me how bookings work today and where they break." },
      { title: "First version", text: "One location, real services and the rules it must respect." },
      { title: "Test together", text: "Your team tries the awkward cases before customers do." },
      { title: "Go live", text: "Launch, watch the first bookings, then add what is missing." },
    ],
    faqs: [
      {
        question: "How do you prevent double bookings?",
        answer:
          "The browser only suggests a free slot. The server checks it again at the moment of booking, inside a database transaction, and the database itself rejects overlapping bookings for the same person.",
      },
      {
        question: "Is a custom booking system better than a ready-made one?",
        answer:
          "A ready-made tool is the right choice for simple needs. Custom work pays off when your rules are unusual, when you want your own brand and customer data, or when booking must connect to the rest of your business.",
      },
      {
        question: "Does it work for businesses other than salons?",
        answer:
          "Yes. The same platform runs a nail salon and, with different rules and design, a car dealer where buyers book visits and test drives.",
      },
      { question: "How much does a booking system cost?", answer: costAnswer },
    ],
    guides: ["when-to-use-custom-web-app", "website-losing-customers"],
    related: ["saas-developer", "ecommerce-developer", "mobile-app-developer"],
  },
  {
    slug: "ecommerce-developer",
    tone: "store",
    name: "E-commerce development",
    title: "E-commerce Developer for Hire | Salmen Khelifi",
    description:
      "Hire an e-commerce developer for a custom online store, a move away from WooCommerce, or a slow store that needs fixing. Several languages, Arabic included.",
    h1: "Online stores built around how you actually sell.",
    answer:
      "I am Salmen Khelifi, an e-commerce developer. I build custom stores, move catalogs from WordPress and WooCommerce, and repair stores that are slow or hard to change. One person covers the storefront, the admin, the orders and stock logic, the integrations and the deployment.",
    image: {
      src: "/images/project-thumbnails/chaktech-v2.webp",
      alt: "ChakTech online store",
      frame: "window",
    },
    problems: [
      "Your store is slow, or held together by plugins nobody wants to update.",
      "You want to leave WooCommerce without losing products and orders.",
      "You sell in more than one language and the current setup fights you.",
      "Stock, orders and follow-up still live in a spreadsheet.",
    ],
    builds: [
      { title: "Custom storefronts", text: "Fast product and category pages with Next.js, built for phones first." },
      { title: "An admin your team can use", text: "Products, orders and content in one place, for example with Payload CMS." },
      { title: "Safe migrations", text: "Import, compare with the old store, then switch. Products without a price never go on sale." },
      { title: "Payments that add up", text: "Cards, cash on delivery and refunds, with protection against duplicate orders." },
    ],
    work: ["chaktech", "foundpeers-esim", "leyel", "velyssa"],
    steps: [
      { title: "Look", text: "You send the store address, what hurts today and what a good result is." },
      { title: "Decide", text: "I tell you what to fix, what to rebuild and what to leave alone." },
      { title: "Build", text: "Step by step, next to the current store, so sales continue." },
      { title: "Switch", text: "Checks, redirects and a plan to go back if something is wrong." },
    ],
    faqs: [
      {
        question: "Should I leave WooCommerce?",
        answer:
          "Not automatically. Many slow stores can be fixed with better hosting, fewer plugins and smaller images. Leaving makes sense when the store limits how you sell or every change breaks something.",
      },
      {
        question: "Can you move my products and orders to a new store?",
        answer:
          "Yes. For ChakTech I imported the WordPress database into PostgreSQL, compared both sides with a script and only then switched the domain.",
      },
      {
        question: "Do you build stores in Arabic?",
        answer:
          "Yes. I build right-to-left layouts and work in stores with Arabic, French and English side by side.",
      },
      { question: "How much does a custom online store cost?", answer: costAnswer },
    ],
    guides: ["woocommerce-speed-optimization", "wordpress-vs-custom-website", "building-tunisia-payment-system-flouci-stripe-integration", "arabic-e-commerce-seo-my-playbook"],
    related: ["saas-developer", "booking-system-developer", "ai-automation-developer"],
  },
  {
    slug: "api-integration-developer",
    tone: "api",
    name: "API development and integration",
    title: "API Integration & Backend Developer | Salmen Khelifi",
    description:
      "Hire a backend developer for APIs and third-party integrations: payments, messaging, AI providers and webhooks that survive retries and failures.",
    h1: "APIs and integrations that keep working when something fails.",
    answer:
      "I am Salmen Khelifi, a full-stack developer with a backend focus. I design and build APIs, connect payment, messaging and AI providers, and make sure the data stays correct when a webhook arrives twice or a service goes down. I work with Node.js, Python and PostgreSQL.",
    image: {
      src: "/images/project-thumbnails/anlingo-v2.webp",
      alt: "Anlingo writing assistant, backed by an API that uses several AI providers",
      frame: "window",
    },
    problems: [
      "Two systems must talk to each other and nobody owns the part in the middle.",
      "Webhooks and payments arrive twice, late or not at all.",
      "The API is slow or undocumented, and changing it is risky.",
      "You depend on one AI provider and stop when it stops.",
    ],
    builds: [
      { title: "APIs", text: "REST APIs with Node.js, Express, Fastify or FastAPI, documented and tested." },
      { title: "Payments and webhooks", text: "Signature checks, duplicate protection and a clear record of every event." },
      { title: "AI provider routing", text: "Limits, fallbacks and cost control across several models." },
      { title: "Access rules", text: "Sign-in, roles and data that stays separate for each customer." },
    ],
    work: ["foundpeers-esim", "anlingo", "synclead", "chaktech"],
    steps: [
      { title: "List", text: "The systems involved, what breaks today and what should happen instead." },
      { title: "Map failures", text: "What happens when a call is late, repeated or lost." },
      { title: "Build", text: "Tests on the risky parts first, then the rest." },
      { title: "Hand over", text: "Documentation, logs and a walkthrough." },
    ],
    faqs: [
      {
        question: "What happens when a webhook arrives twice?",
        answer:
          "Nothing bad. Each event is stored with a unique key, so the second copy is recognised and ignored. The same idea protects payments and orders when a request is retried.",
      },
      {
        question: "Can you work inside our existing backend?",
        answer:
          "Yes. I read the code and the logs first, add tests around the part that will change, and keep the current clients working while the API improves.",
      },
      {
        question: "Which backend technologies do you use?",
        answer:
          "Node.js with Express or Fastify, Python with FastAPI, PostgreSQL as the main database, and Redis for queues and limits.",
      },
      { question: "How much does an integration cost?", answer: costAnswer },
    ],
    guides: ["building-tunisia-payment-system-flouci-stripe-integration", "vibe-coding-isnt-the-problem-shipping-unverified-ai-code"],
    related: ["ai-automation-developer", "saas-developer"],
    review: 4,
  },
];

export function getService(slug: string): Service {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}
