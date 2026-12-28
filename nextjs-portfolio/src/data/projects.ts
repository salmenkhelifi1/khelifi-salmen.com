export type ProjectAccent = {
  // Full literal class names so Tailwind can statically detect them
  text: string;
  hoverText: string;
  button: string;
};

export type ProjectFeature = {
  title: string;
  description: string;
  media?: string;
};

export type ProjectChallenge = {
  challenge: string;
  solution: string;
};

/**
 * Project delivery status. Kept honest per the founder record: owned products
 * are solo, pre-launch, and have no verified users/revenue, so nothing here
 * implies a shipped commercial outcome.
 */
export type ProjectStatus =
  | "live"
  | "in-development"
  | "prototype"
  | "archived";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  accent: ProjectAccent;
  heroImage?: string;
  heroDarkImage?: string;
  heroVideo?: string;
  /** Upload date of heroVideo (ISO), required for VideoObject structured data. */
  heroVideoDate?: string;
  heroVideoSeconds?: number;
  /** One or two sentences on what I built. Omitted when there is nothing specific to say. */
  scope?: string;
  /** Last real content change of the case study (ISO date), used as the sitemap lastmod. */
  updatedAt?: string;
  galleryAspect?: "phone" | "desktop";
  overview: {
    what: string;
    problem: string;
    audience: string;
  };
  features: ProjectFeature[];
  gallery: { src: string; darkSrc?: string; alt: string; aspect?: "desktop" | "phone" }[];
  techStack: {
    frontend: string[];
    backend?: string[];
    tools?: string[];
  };
  badges: string[];
  challenges?: ProjectChallenge[];
  links: {
    github?: string;
    live?: string;
    liveLabel?: string;
    demo?: string;
  };
  /**
   * Project snapshot fields — all optional. Every consumer must render a field
   * only when it is present; a missing field must never show an empty label.
   * Populate ONLY with verified facts (founder record or owner-confirmed).
   * Leave unset rather than guessing — see docs/CONTENT_NEEDED.md.
   */
  snapshot?: {
    timeframe?: string; // e.g. "2023 - present"
    status?: ProjectStatus;
    role?: string; // e.g. "Solo full-stack developer"
    ownership?: string; // what I personally owned, end to end
    team?: string; // omit for solo work rather than writing "solo"
    industry?: string;
    platform?: string; // e.g. "Web + mobile"
  };
};

const freelancerAccent: ProjectAccent = {
  text: "text-cyan-400",
  hoverText: "hover:text-cyan-400",
  button: "bg-cyan-600 hover:bg-cyan-500",
};

export const projects: Project[] = [
  {
    slug: "synclead",
    title: "SyncLead",
    tagline:
      "One workspace for contacts, campaigns, quotes, messaging, calendars, AI assistance, and back-office synchronization.",
    category: "Sales Operations & AI Workspace",
    accent: {
      text: "text-cyan-400",
      hoverText: "hover:text-cyan-400",
      button: "bg-cyan-600 hover:bg-cyan-500",
    },
    heroImage: "/images/project-thumbnails/synclead-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what: "A role-aware sales operations workspace that connects CRM, email and WhatsApp campaigns, quotes and PDFs, calendars, unified messaging, AI assistance, catalog management, public landing pages, agent invitations, and Odoo synchronization.",
      problem:
        "Sales teams often split customer context across spreadsheets, inboxes, messaging tools, calendars, quote documents, and an ERP, creating duplicate entry and fragile handoffs.",
      audience:
        "Sales managers, agents, and operations teams that need customer work and back-office context in one shared workspace.",
    },
    features: [
      {
        title: "CRM and segmentation",
        description:
          "Shared contact records, lists, imports, and segmentation keep campaign, message, and quote context connected.",
        media: "/images/synclead/case-study/synclead-03-dashboard.png",
      },
      {
        title: "Campaigns and messaging",
        description:
          "Email and WhatsApp campaign workflows sit alongside a unified inbox with customer context and AI-assisted replies.",
        media: "/images/synclead/case-study/synclead-08-messaging.png",
      },
      {
        title: "Quotes and follow-ups",
        description:
          "Catalog-backed quotes, PDF workflows, status tracking, customer actions, and calendar follow-ups share one flow.",
        media: "/images/synclead/case-study/synclead-07-quotes.png",
      },
      {
        title: "AI inside sales work",
        description:
          "The AI assistant and internal chatbot support content, knowledge, catalog, landing-page, template, and reply tasks.",
        media: "/images/synclead/case-study/synclead-09-ai-assistant.png",
      },
      {
        title: "Team and public workflows",
        description:
          "Agent invitations, onboarding, catalog management, and editable public landing pages support the wider sales workspace.",
      },
      {
        title: "Back-office synchronization",
        description:
          "Dedicated service and job boundaries connect provider-aware workflows, including Odoo synchronization.",
      },
    ],
    gallery: [
      {
        src: "/images/synclead/case-study/synclead-03-dashboard.png",
        alt: "SyncLead dashboard showing contacts, quotes, campaigns, and upcoming events",
      },
      {
        src: "/images/synclead/case-study/synclead-08-messaging.png",
        alt: "SyncLead unified messaging workspace with conversation and customer context",
      },
      {
        src: "/images/synclead/case-study/synclead-09-ai-assistant.png",
        alt: "SyncLead AI assistant workspace for sales and content tasks",
      },
      {
        src: "/images/synclead/case-study/synclead-05-campaigns-empty.png",
        alt: "SyncLead email and WhatsApp campaign management screen",
      },
      {
        src: "/images/synclead/case-study/synclead-07-quotes.png",
        alt: "SyncLead quote detail screen with line items, totals, and status actions",
      },
      {
        src: "/images/synclead/case-study/synclead-06-calendar.png",
        alt: "SyncLead shared calendar with scheduled sales follow-ups",
      },
      {
        src: "/images/synclead/case-study/synclead-04-landing-editor.png",
        alt: "SyncLead landing-page editor with editable public page sections",
      },
      {
        src: "/images/synclead/case-study/synclead-10-catalogue.png",
        alt: "SyncLead service catalogue showing categories, prices, promotions, cycles, and status",
      },
    ],
    techStack: {
      frontend: ["Vue 3", "Inertia.js", "Tailwind CSS 4", "FullCalendar"],
      backend: ["Laravel 13", "PHP 8.3", "Eloquent ORM"],
      tools: ["Vite", "Laravel jobs", "Puppeteer", "ffmpeg"],
    },
    badges: ["Laravel 13", "PHP 8.3", "Vue 3", "Inertia.js", "AI Integration"],
    scope:
      "I worked inside the product team on Laravel and Vue features, the AI-assisted flows, the integration-aware workflows, the demo data and the end-to-end checks.",
    links: {
      live: "https://synclead.site/",
    },
    snapshot: {
      status: "live",
      role: "Full-stack and AI developer, in a team",
      team: "Product team",
      industry: "Sales operations",
      platform: "Responsive web application",
    },
  },
  {
    slug: "foundpeers",
    title: "FoundPeers",
    tagline:
      "A privacy-aware founder network that helps serious builders discover peers in their own city, make intentional connections, and find curated meetups, without a social feed.",
    category: "iOS Founder Network",
    accent: {
      text: "text-indigo-400",
      hoverText: "hover:text-indigo-400",
      button: "bg-indigo-600 hover:bg-indigo-500",
    },
    heroImage: "/images/project-thumbnails/foundpeers-v2.webp",
    heroVideo: "/images/foundpeers/foundpeers-walkthrough.mp4",
    heroVideoDate: "2026-12-28",
    heroVideoSeconds: 3,
    updatedAt: "2026-12-28",
    scope:
      "I designed the product and wrote all of it: the Flutter app, the Supabase database and its security rules, the server functions, and the automated tests. It is in development and has not launched in the App Store.",
    galleryAspect: "phone",
    overview: {
      what: "A working iOS-first Flutter MVP covering sign-in, founder onboarding, Home, list and map discovery, founder profiles, connection requests, accepted-connection contact, notifications, curated events, and privacy-aware account controls. Supabase Auth, Postgres, Storage, RLS, RPCs, and Edge Functions provide the production data layer.",
      problem:
        "Founders often have to search noisy social feeds or broad professional networks to find relevant builders and small, useful meetups. FoundPeers deliberately removes posts, likes, followers, chat, and marketplace mechanics so discovery, connection requests, and curated event invitations stay clear and private.",
      audience:
        "Early-stage founders looking for relevant builders, collaborators, and reviewed founder meetups without joining another engagement-driven social network.",
    },
    features: [
      {
        title: "Focused Founder Journey",
        description:
          "A clear Welcome → profile setup → Home → Discover → founder → Connect → Events → Profile journey keeps the MVP understandable while preserving state across every primary destination.",
      },
      {
        title: "List and Map Discovery",
        description:
          "Founder search, filters, map/list switching, opt-in location sharing (off by default), a 5/10/25/50 km radius selector that defaults to 10 km and persists per device, explicit zoom controls, and friendly fallback states share one discovery model.",
      },
      {
        title: "Same-Network Proximity",
        description:
          "Bonjour/mDNS discovery surfaces founders using the app on the same Wi-Fi with no GPS, no location permission, and no server round trip. Implemented but not yet field-tested on two devices. Because café and hotel networks often block multicast, the rail only appears when peers are actually found rather than rendering an empty promise.",
      },
      {
        title: "Privacy-Aware Connections",
        description:
          "Connection requests move through explicit pending and accepted states; contact details are revealed only after acceptance. Owner-only writes, self-request prevention, duplicate prevention, reporting, and blocking are enforced across UI and backend policies.",
      },
      {
        title: "Curated Event Invitations",
        description:
          "Founders browse reviewed events and request invitations with explicit pending, approved, declined, full, retry, and duplicate-action states instead of publishing an open social feed.",
      },
      {
        title: "iOS 26 Interaction Layer",
        description:
          "A responsive four-tab floating navigation surface and compact controls use functional Liquid Glass hierarchy across iPhone and iPad, with light/dark contrast and safe-area behavior built into the layout system.",
      },
    ],
    gallery: [
      {
        src: "/images/foundpeers/foundpeers-welcome.webp",
        alt: "FoundPeers Welcome screen with Google and email sign-in actions",
        aspect: "phone",
      },
      {
        src: "/images/foundpeers/foundpeers-founder-profile.webp",
        darkSrc: "/images/foundpeers/foundpeers-founder-profile-dark.webp",
        alt: "FoundPeers founder profile (sample person) with one Connect action",
        aspect: "phone",
      },
      {
        src: "/images/foundpeers/foundpeers-request-sent.webp",
        darkSrc: "/images/foundpeers/foundpeers-request-sent-dark.webp",
        alt: "FoundPeers connection request sent confirmation screen",
        aspect: "phone",
      },
    ],
    techStack: {
      frontend: [
        "Flutter & Dart",
        "Riverpod",
        "GoRouter",
        "Cupertino / iOS 26 interaction patterns",
        "Android (planned)",
      ],
      backend: [
        "Supabase Auth",
        "PostgreSQL with RLS and RPCs",
        "Supabase Storage",
        "Supabase Edge Functions",
      ],
      tools: [
        "Xcode & iOS Simulator",
        "Flutter integration tests",
        "Google Maps SDK",
        "Google Stitch",
        "Optional Sentry and PostHog",
      ],
    },
    badges: ["Flutter", "Supabase", "iOS 26", "Riverpod", "PostgreSQL"],
    challenges: [
      {
        challenge: "Adopting Liquid Glass without turning the whole interface into decoration",
        solution:
          "Centralized the design tokens and limited translucency to navigation and controls. Founder cards, profiles, event content, and forms remain opaque for contrast, while Reduce Transparency, Increase Contrast, Reduce Motion, dark mode, and 44-point targets are represented in the UI contracts.",
      },
      {
        challenge: "Keeping private founder data safe across discovery and connection flows",
        solution:
          "Separated owner tables from visibility-filtered discovery RPCs, enforced RLS and fixed Storage paths, and represented moderation, report, block, in-flight, duplicate, self-request, retry, and deletion states explicitly in the client.",
      },
      {
        challenge: "Proving a multi-screen MVP without expanding it into a social network",
        solution:
          "Locked the product to one core founder journey, then covered it with 958 Flutter tests passing and 629 of 631 database contract assertions passing in a local run (both measured 2026-10-10), deterministic iPhone simulator smoke flows, production-profile builds, and physical-device installation checks without adding feeds, followers, likes, or chat.",
      },
    ],
    links: {
      live: "https://foundpeers.com",
    },
    snapshot: {
      timeframe: "2026",
      status: "in-development",
      role: "Solo product designer and full-stack mobile developer",
      ownership:
        "Product scope, Flutter architecture, iOS interaction design, Supabase data/security layer, automated QA, and release preparation",
      industry: "Founder networking and curated events",
      platform: "iOS-first mobile app",
    },
  },
  {
    slug: "luxe-spa",
    scope:
      "A reusable white-label booking and business-management platform with client-specific deployments, scheduling, protected staff operations, localization, and provider integration boundaries.",
    title: "Luxe Spa Booking",
    tagline:
      "A reusable white-label booking and business-management platform for appointment-based service businesses.",
    category: "SaaS & Booking Platform",
    accent: {
      text: "text-purple-400",
      hoverText: "hover:text-purple-400",
      button: "bg-purple-600 hover:bg-purple-500",
    },
    heroImage: "/images/project-thumbnails/luxe-spa-booking-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what: "A reusable white-label booking and business-management platform with client-specific deployments, runtime site configuration, scheduling, staff, customer, content, authentication, and integration boundaries.",
      problem:
        "Appointment-based businesses need polished branded booking and operational tools without rebuilding scheduling and administration foundations for every deployment.",
      audience:
        "Independent boutique operators, local clinic chains, and digital agencies looking to offer localized booking platforms as a service without rebuilding the core scheduling engine.",
    },
    features: [
      {
        title: "Client-specific configuration",
        description:
          "A static site configuration with database site-setting overrides carries client-specific catalog, brand, vocabulary, operating settings, feature flags, and SEO data.",
      },
      {
        title: "Booking and availability domain",
        description:
          "The booking domain models availability, staff schedules, locations, resources, service duration, conflicts, and request state.",
      },
      {
        title: "Protected staff operations",
        description:
          "Role and capability policies protect booking, customer, catalog, staff-schedule, marketing, settings, and integration operations.",
      },
      {
        title: "Queue-backed notifications",
        description:
          "Redis and BullMQ worker paths support notification, review, SMS, media, and import work outside the main request path.",
      },
      {
        title: "Localization and CMS",
        description:
          "Site content, branding, catalog data, translations, gallery/media, and business settings are represented as managed product surfaces.",
      },
      {
        title: "Provider integration boundaries",
        description:
          "The backend contains integration paths for payments, email, SMS, push, media, analytics, and AI providers without claiming that every path is enabled in production.",
      },
    ],
    gallery: [
      {
        src: "/images/luxe_spa_home.webp",
        alt: "Customer facing booking website landing page showing premium typography and active services",
      },
      {
        src: "/images/luxe_spa_booking_flow.png",
        alt: "Interactive step-by-step customer booking wizard page",
      },
      {
        src: "/images/luxe_spa_admin.webp",
        alt: "Admin dashboard page showing recent activity metrics and bookings queue",
      },
    ],
    techStack: {
      frontend: [
        "Next.js 16 (App Router)",
        "React 19",
        "TypeScript",
        "Tailwind CSS 4",
        "next-intl",
        "TanStack React Query",
        "Radix UI",
      ],
      backend: [
        "Node.js 22",
        "Express 5 (TypeScript)",
        "PostgreSQL & Prisma ORM",
        "JWT / bcrypt",
      ],
      tools: [
        "Redis / BullMQ queue workers",
        "Docker",
        "Dokploy-oriented deployment",
        "ImageKit / optional R2",
        "Zod validation",
      ],
    },
    badges: ["Next.js 16", "Express.js", "PostgreSQL", "Prisma", "BullMQ"],
    challenges: [
      {
        challenge: "Client-specific configuration without duplicated products",
        solution:
          "A static configuration fallback, database site-setting overrides, and CSS-variable branding carry client-specific catalog, wording, operating settings, and SEO data; client data arrives through forward migrations.",
      },
      {
        challenge: "Calendar concurrency and double-booking prevention",
        solution:
          "PostgreSQL exclusion constraints reject overlapping specialist time and resource use, Serializable transactions re-check the slot inside the booking transaction, and an Idempotency-Key makes retries safe. The admin inbox polls every few seconds.",
      },
      {
        challenge: "Decoupled asynchronous notification pipelines",
        solution:
          "Offloaded notification, review, SMS, media, and import work to BullMQ workers backed by Redis, with durable state for retries and provider errors.",
      },
      {
        challenge: "Largest Contentful Paint (LCP) and media optimization",
        solution:
          "Optimized image sizes and aspect ratios using ImageKit real-time transformation parameters, prevented layout shifts via fixed Next.js Image dimensions, and added database indexing on foreign keys.",
      },
    ],
    links: {
      // Live demo intentionally omitted: previous value was a localhost URL.
      // Owner to supply the real public URL — see docs/CONTENT_NEEDED.md.
    },
    snapshot: {
      status: "in-development",
      role: "Solo full-stack developer",
      ownership:
        "Architecture, booking engine, admin and staff dashboards, and queue-backed automation, built end to end",
      industry: "Appointment-based services (spa, salon, clinic)",
      platform: "Web",
    },
  },
  {
    slug: "luxenail",
    scope:
      "A live Luxe Nail Spa implementation of a reusable white-label booking platform, spanning the customer booking experience, scheduling/backend architecture, protected business-management foundations, localization, and deployment foundations.",
    title: "LuxeNail.art",
    tagline:
      "A live salon booking website where clients pick a service, a specialist and a free time slot, built on a reusable white-label platform.",
    category: "Client Booking Platform",
    accent: {
      text: "text-pink-400",
      hoverText: "hover:text-pink-400",
      button: "bg-pink-600 hover:bg-pink-500",
    },
    heroImage: "/images/project-thumbnails/luxe-nail-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what:
        "A branded Luxe Nail Spa implementation of the reusable Luxe Spa Booking platform, combining a premium service catalog with specialist-aware availability, responsive booking, localization foundations, and protected business-management capabilities.",
      problem:
        "A premium salon experience still needs authoritative scheduling rules behind the interface. Availability can depend on specialists, service duration, location hours, resources, buffers, and time zone rather than a simple calendar widget.",
      audience:
        "Salon customers, owners, managers, receptionists, and technicians using a client-specific appointment platform.",
    },
    features: [
      {
        title: "Branded service discovery",
        description:
          "A client-specific homepage, searchable catalog, service details, gallery, and specialist directory connect visual discovery to booking.",
      },
      {
        title: "Specialist-aware availability",
        description:
          "Customers can choose a named specialist or any available specialist before selecting a date and live appointment slot.",
      },
      {
        title: "Four-stage booking request",
        description:
          "The public flow progressively collects service, specialist, date/time, and contact details before the final request boundary.",
      },
      {
        title: "Business-management foundation",
        description:
          "Protected code paths cover dashboard, bookings, customers, catalog, staff schedules, content, inbox, translations, SEO, and settings.",
      },
      {
        title: "Capability-aware operations",
        description:
          "JWT, cookies, CSRF, role hierarchy, session checks, and capability grants separate customer access from staff operations.",
      },
      {
        title: "Queue-backed automation",
        description:
          "Redis and BullMQ worker paths support notification, review, SMS, media, and import jobs outside the main request path.",
      },
    ],
    gallery: [
      {
        src: "/images/luxenail/01-luxenail-home-desktop.webp",
        alt: "Luxe Nail Spa desktop homepage with luxury imagery, navigation, and booking call to action",
      },
      {
        src: "/images/luxenail/03-services.png",
        alt: "Luxe Nail Spa service catalog with search and booking filters",
      },
      {
        src: "/images/luxenail/04-service-detail.webp",
        alt: "Luxe Nail Spa service detail page with duration, price, and booking action",
      },
      {
        src: "/images/luxenail/05-booking-service-selection.webp",
        alt: "Luxe Nail Spa booking wizard service selection stage",
      },
      {
        src: "/images/luxenail/06-booking-provider-selection.png",
        alt: "Luxe Nail Spa booking wizard specialist selection stage",
      },
      {
        src: "/images/luxenail/07-booking-date-selection.png",
        alt: "Luxe Nail Spa booking wizard date selection stage",
      },
      {
        src: "/images/luxenail/08-booking-time-selection.png",
        alt: "Luxe Nail Spa booking wizard live appointment time selection",
      },
      {
        src: "/images/luxenail/09-booking-details.png",
        alt: "Luxe Nail Spa booking request details form with blank contact fields",
      },
      {
        src: "/images/luxenail/15-gallery.webp",
        alt: "Luxe Nail Spa image-led nail artistry gallery",
      },
      {
        src: "/images/luxenail/40-mobile-home.png",
        alt: "Luxe Nail Spa mobile homepage view",
        aspect: "phone",
      },
      {
        src: "/images/luxenail/41-mobile-services.png",
        alt: "Luxe Nail Spa mobile service browsing view",
        aspect: "phone",
      },
      {
        src: "/images/luxenail/42-mobile-booking.png",
        alt: "Luxe Nail Spa mobile booking specialist view with sticky summary",
        aspect: "phone",
      },
    ],
    techStack: {
      frontend: [
        "Next.js 16 (App Router)",
        "React 19",
        "TypeScript",
        "Tailwind CSS 4",
        "next-intl",
        "TanStack React Query",
        "Radix UI",
      ],
      backend: [
        "Node.js 22",
        "Express 5 (TypeScript)",
        "PostgreSQL",
        "Prisma ORM",
        "JWT / bcrypt",
      ],
      tools: [
        "Redis / BullMQ",
        "Docker",
        "Dokploy-oriented deployment",
        "Netlify frontend configuration",
        "ImageKit / optional R2",
      ],
    },
    badges: ["Next.js 16", "Express 5", "PostgreSQL", "Prisma", "BullMQ"],
    challenges: [
      {
        challenge: "Server-authoritative booking integrity",
        solution:
          "Revalidated selected availability during booking creation and combined transactions, service snapshots, resource allocation, conflict handling, and idempotency boundaries.",
      },
      {
        challenge: "Multi-dimensional scheduling",
        solution:
          "Modeled location hours, dated overrides, staff shifts, qualifications, service duration, blocks, resources, buffers, lead time, horizon, and time zone explicitly.",
      },
      {
        challenge: "Capability-aware business security",
        solution:
          "Separated authentication from authorization with JWT verification, bcrypt, httpOnly cookies, CSRF, session-version checks, role hierarchy, and capability-level policies.",
      },
      {
        challenge: "Durable notifications and async work",
        solution:
          "Used Redis and BullMQ worker paths with notification records for deduplication, scheduling, retries, provider identifiers, errors, and delivery timestamps.",
      },
      {
        challenge: "White-label configuration without duplication",
        solution:
          "Combined typed fallback configuration with runtime site settings, localization, client media boundaries, catalog content, feature flags, and SEO fields.",
      },
    ],
    links: {
      live: "https://luxenail.art/",
    },
    snapshot: {
      status: "live",
      role: "Full-stack developer",
      ownership:
        "Customer booking experience, scheduling/backend architecture, protected business-management foundations, localization, and deployment foundations",
      industry: "Nail salon / appointment-based services",
      platform: "Responsive web application",
    },
  },
  {
    slug: "auto-bar",
    title: "Auto-Bar",
    tagline:
      "A French and English website for a used-car dealer in Quebec: live inventory, a page for every car, and visit booking.",
    category: "Car Dealer Website",
    accent: {
      text: "text-amber-400",
      hoverText: "hover:text-amber-400",
      button: "bg-amber-600 hover:bg-amber-500",
    },
    heroImage: "/images/project-thumbnails/auto-bar-v1.webp",
    heroVideo: "/images/auto-bar/auto-bar-demo.mp4",
    heroVideoDate: "2026-12-28",
    heroVideoSeconds: 18,
    galleryAspect: "desktop",
    updatedAt: "2026-12-28",
    scope:
      "I built the public site, the booking flow, the admin and the API, and I run the deployment. It is one client version of my white-label booking platform, so the core stays shared and only the brand, content and rules change.",
    overview: {
      what:
        "Auto-Bar is a dealer website with its own back office. Buyers filter the cars by make and budget, open a page with photos, price and specifications, then ask for a visit, a test drive or a call back. The dealer updates the cars and answers requests from the admin.",
      problem:
        "A dealer's stock changes all the time. If the website is a set of fixed pages, sold cars stay online and buyers call about vehicles that are gone. The site needed one source for the inventory, in two languages, and a clear next step on every car.",
      audience:
        "Used-car buyers in Quebec who read French or English, and the dealer team that manages the cars and the visit requests.",
    },
    features: [
      {
        title: "Inventory with filters",
        description:
          "Cars are records in a database, not pages written by hand. Buyers filter by make and budget from the home page or the inventory.",
        media: "/images/auto-bar/inventory.webp",
      },
      {
        title: "A full page for each car",
        description:
          "Photo gallery, price, mileage, transmission, fuel and drivetrain, plus a printable vehicle sheet and two actions: book a test drive or ask for a call.",
        media: "/images/auto-bar/car.webp",
      },
      {
        title: "Visit booking in three steps",
        description:
          "The buyer picks the visit type, then the date and time, then leaves contact details. The car they were looking at is already selected.",
      },
      {
        title: "French and English",
        description:
          "Every page has its own address in each language, so a buyer can switch language without losing their place.",
        media: "/images/auto-bar/french.webp",
      },
    ],
    gallery: [
      { src: "/images/auto-bar/home.webp", alt: "Auto-Bar home page in English with the headline Your next car is waiting for you and a car search" },
      { src: "/images/auto-bar/inventory.webp", alt: "Auto-Bar inventory section with a Volkswagen Tiguan 2022 card, price and mileage" },
      { src: "/images/auto-bar/car.webp", alt: "Auto-Bar car page with photo gallery, price, specifications and the Book a test drive button" },
      { src: "/images/auto-bar/car-details.webp", alt: "Auto-Bar car page showing the vehicle description and the Talk to an advisor panel" },
      { src: "/images/auto-bar/french.webp", alt: "Auto-Bar home page in French" },
      { src: "/images/auto-bar/m-home.webp", alt: "Auto-Bar home page on a phone with a bottom navigation bar", aspect: "phone" },
      { src: "/images/auto-bar/m-car.webp", alt: "Auto-Bar car page on a phone with the price and test drive button fixed at the bottom", aspect: "phone" },
    ],
    techStack: {
      frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS", "French and English routes"],
      backend: ["Node.js", "Express", "PostgreSQL", "Prisma"],
      tools: ["Redis", "Docker", "Dokploy", "Cloudflare R2 for photos"],
    },
    badges: ["Next.js", "Express", "PostgreSQL", "Prisma", "Bilingual"],
    challenges: [
      {
        challenge: "Reusing a salon booking platform for a car dealer",
        solution:
          "The shared core stays the same for every client. Each client gets a separate branch that may only change design, brand, configuration and tests, and a script checks that rule before a release.",
      },
      {
        challenge: "Keeping the car in mind from page to booking",
        solution:
          "The booking link carries the vehicle, so the first step opens with the right car already chosen instead of asking the buyer to find it again.",
      },
    ],
    links: { live: "https://auto-bar.ca/en", liveLabel: "Visit auto-bar.ca" },
    snapshot: {
      timeframe: "2026",
      status: "live",
      role: "Full-stack developer",
      ownership: "Front end, admin, API, database and deployment",
      industry: "Used-car sales",
      platform: "Responsive web app",
    },
  },
  {
    slug: "fiducia-servizi",
    title: "Fiducia Servizi",
    tagline:
      "A service website in Italian, Arabic and French for a private paperwork office that works between Italy and Tunisia.",
    category: "Multilingual Service Website",
    accent: {
      text: "text-emerald-400",
      hoverText: "hover:text-emerald-400",
      button: "bg-emerald-600 hover:bg-emerald-500",
    },
    heroImage: "/images/project-thumbnails/fiducia-servizi-v1.webp",
    heroVideo: "/images/fiducia-servizi/fiducia-servizi-demo.mp4",
    heroVideoDate: "2026-12-28",
    heroVideoSeconds: 19,
    galleryAspect: "desktop",
    updatedAt: "2026-12-28",
    scope:
      "I designed and built the public site: the brand look, the three language versions, the service pages and the search setup for each language.",
    overview: {
      what:
        "Fiducia Servizi helps people prepare Italian paperwork such as the ISEE form, the 730 tax return or a citizenship file. The site explains each service in plain words, says what the office does and does not control, and leads to WhatsApp or a phone call.",
      problem:
        "People who need these papers often read Arabic or French better than Italian, and many worry about paying the wrong person. The site had to be clear in three languages and honest about the limits: it is a private office, not a public body.",
      audience:
        "Families and workers with paperwork in Italy who speak Italian, Arabic or French.",
    },
    features: [
      {
        title: "Three languages, one design",
        description:
          "Italian, Arabic and French each have their own pages. The Arabic version runs right to left, including the menu, cards and buttons.",
        media: "/images/fiducia-servizi/arabic.webp",
      },
      {
        title: "A page for each service",
        description:
          "Every service has its own page that says what the office does, what depends on the public authority, how payment works and which languages are spoken.",
        media: "/images/fiducia-servizi/service.webp",
      },
      {
        title: "Four clear steps",
        description:
          "Choose the service, write to the office, bring the documents, collect the file. The home page shows the whole path before asking for contact.",
        media: "/images/fiducia-servizi/steps.webp",
      },
      {
        title: "Contact where people already are",
        description:
          "WhatsApp and phone buttons stay at the bottom of the screen on a phone, so nobody needs to fill in a form to ask a question.",
      },
    ],
    gallery: [
      { src: "/images/fiducia-servizi/home.webp", alt: "Fiducia Servizi home page in Italian with the headline Le tue pratiche, in buone mani" },
      { src: "/images/fiducia-servizi/services.webp", alt: "Fiducia Servizi list of services in Italian, including citizenship, ISEE and 730" },
      { src: "/images/fiducia-servizi/arabic.webp", alt: "Fiducia Servizi home page in Arabic, laid out right to left" },
      { src: "/images/fiducia-servizi/french.webp", alt: "Fiducia Servizi home page in French" },
      { src: "/images/fiducia-servizi/steps.webp", alt: "Fiducia Servizi section with the four steps from choosing a service to collecting the file" },
      { src: "/images/fiducia-servizi/service.webp", alt: "Fiducia Servizi page for the ISEE form with price on request and languages" },
      { src: "/images/fiducia-servizi/m-home.webp", alt: "Fiducia Servizi home page on a phone in Italian with WhatsApp and call buttons", aspect: "phone" },
      { src: "/images/fiducia-servizi/m-arabic.webp", alt: "Fiducia Servizi home page on a phone in Arabic", aspect: "phone" },
    ],
    techStack: {
      frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Right-to-left layout"],
      tools: ["Language alternates for search", "Structured data", "WhatsApp links"],
    },
    badges: ["Next.js", "TypeScript", "Arabic RTL", "Multilingual SEO"],
    challenges: [
      {
        challenge: "One layout that reads naturally in both directions",
        solution:
          "Spacing and alignment follow the reading direction instead of left and right, so the Arabic pages mirror correctly without a second design.",
      },
      {
        challenge: "Building trust without overpromising",
        solution:
          "Each service page separates what the office does from what only the authority decides, and the footer and hero both say it is a private office.",
      },
    ],
    links: { live: "https://fiduciaservizi.it/", liveLabel: "Visit fiduciaservizi.it" },
    snapshot: {
      timeframe: "December 2026",
      status: "live",
      role: "Designer and developer",
      ownership: "Design, front end, three language versions and search setup",
      industry: "Administrative services",
      platform: "Responsive website",
    },
  },
  {
    slug: "adaptifit",
    scope:
      "Implemented the supplied UI/UX as a Flutter app, then built the FastAPI backend, pose detection with Google ML Kit, and the AI workflows behind personalized plans, progress, and AI coach flows.",
    title: "Adaptifit",
    tagline:
      "An AI fitness application built for a client with Flutter and FastAPI, combining real-time pose detection with personalized training and nutrition features.",
    category: "AI Fitness Coach App",
    accent: {
      text: "text-cyan-400",
      hoverText: "hover:text-cyan-400",
      button: "bg-cyan-600 hover:bg-cyan-500",
    },
    heroImage: "/images/project-thumbnails/adaptifit-v2.webp",
    galleryAspect: "phone",
    overview: {
      what: "A cross-platform Flutter mobile app that combines real-time pose detection (Google ML Kit) with personalized training and nutrition recommendations, delivered through daily workout plans, nutrition plans, progress tracking, calendar views, and an AI coach experience. A FastAPI backend and automated OpenAI workflows coordinate AI-generated plan data. Built for a client; completed for the client but not publicly launched.",
      problem:
        "Fitness users need one place to follow an adaptive workout and nutrition routine instead of managing plans, meals, completion data, and coaching conversations across separate tools.",
      audience:
        "People following a personalized fitness and nutrition program.",
    },
    features: [
      {
        title: "Real-Time Pose Detection",
        description:
          "Camera-based pose detection with Google ML Kit gives real-time movement feedback during workouts.",
      },
      {
        title: "Personalized Daily Plans",
        description:
          "Workout and nutrition plans are generated from the user's profile and surfaced as a single daily routine with completion state and upcoming-plan previews.",
      },
      {
        title: "Workout, Nutrition & Calendar Flows",
        description:
          "Users can move from calendar dates to workout details, exercise sets, meal breakdowns, hydration targets, and daily tasks without leaving the mobile flow.",
      },
      {
        title: "AI Coach Chat",
        description:
          "The Flutter coach experience sends authenticated prompts through the backend API to an AI workflow and stores the resulting conversation history.",
      },
      {
        title: "Progress & Plan Management",
        description:
          "Profile progress, completed workouts and meals, streak-oriented feedback, and plan rewriting are connected to the same backend data model.",
      },
    ],
    gallery: [
      {
        src: "/images/adaptifit/my-plan.png",
        alt: "Adaptifit My Plan screen showing today's workout, nutrition, and weekly progress",
      },
      {
        src: "/images/adaptifit/daily-plan.png",
        alt: "Adaptifit daily plan detail screen combining workout and nutrition plans",
      },
      {
        src: "/images/adaptifit/coach.png",
        alt: "Adaptifit AI Coach conversation screen",
      },
      {
        src: "/images/adaptifit/progress.png",
        alt: "Adaptifit profile progress screen showing workouts, meals, and weeks completed",
      },
      {
        src: "/images/adaptifit/profile.png",
        alt: "Adaptifit profile screen showing account information and progress totals",
      },
      {
        src: "/images/adaptifit/calendar.png",
        alt: "Adaptifit calendar screen showing workout and nutrition completion markers",
      },
      {
        src: "/images/adaptifit/workout.png",
        alt: "Adaptifit workout detail screen showing exercises, sets, reps, and rest periods",
      },
      {
        src: "/images/adaptifit/workout-list.png",
        alt: "Adaptifit workout exercise list for an upper body strength plan",
      },
      {
        src: "/images/adaptifit/nutrition.png",
        alt: "Adaptifit nutrition plan screen showing calories, protein, and meals",
      },
      {
        src: "/images/adaptifit/upcoming-plan.png",
        alt: "Adaptifit upcoming plan screen showing a lower body workout and personalized meals",
      },
    ],
    techStack: {
      frontend: ["Flutter", "Dart", "Riverpod"],
      backend: ["FastAPI"],
      tools: ["Google ML Kit", "OpenAI"],
    },
    badges: ["Flutter", "FastAPI", "Google ML Kit", "OpenAI"],
    challenges: [
      {
        challenge: "Implementing a supplied visual system without claiming design ownership",
        solution:
          "Translated the supplied UI/UX into reusable Flutter screens, navigation, state, and responsive mobile layouts while keeping the portfolio credit explicit: a separate designer created the UI/UX.",
      },
      {
        challenge: "Turning AI output into consistent product data",
        solution:
          "Connected backend API endpoints to automated workflows that generate and parse AI output, then save the main plan, individual workouts, nutrition, and calendar entries through authenticated API calls.",
      },
      {
        challenge: "Keeping plan rewrites and progress views aligned",
        solution:
          "Handled active-plan replacement across related workout, nutrition, and calendar records so the mobile app can regenerate a plan without leaving stale data visible in the user's daily flow.",
      },
    ],
    links: {},
    snapshot: {
      role: "Flutter, backend & automation developer",
      ownership:
        "Flutter mobile implementation, FastAPI backend, pose detection with Google ML Kit, progress/calendar integration, and AI workflows",
      team: "Client work; UI/UX created by a separate designer",
      industry: "Fitness and wellness",
      platform: "Mobile",
    },
  },
  {
    slug: "anlingo",
    scope:
      "An AI writing product, built by me with AI coding agents, spanning a web editor, Express API, usage-limited subscription billing, and a Flutter companion in development. Grammar checks race several AI providers and fall back to a rule-based check.",
    title: "Anlingo",
    tagline:
      "An AI writing assistant and English coach with a landing site, web editor, Express API, billing code, usage limits, and a Flutter companion app in development.",
    category: "AI Writing SaaS",
    accent: {
      text: "text-violet-400",
      hoverText: "hover:text-violet-400",
      button: "bg-violet-600 hover:bg-violet-500",
    },
    heroImage: "/images/project-thumbnails/anlingo-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what: "A full-stack writing product for grammar correction, rewriting, translation, voice dictation, document import, AI chat, history, pricing, and account workflows across web and mobile.",
      problem:
        "Grammar tools are either fast and shallow or powerful and expensive to run. Anlingo races several AI providers for each check, enforces usage limits per tier, and falls back to a rule-based check if every provider fails.",
      audience:
        "Professionals, students, job seekers, support teams, and non-native English writers who need cleaner writing without a complicated editing workflow.",
    },
    features: [
      {
        title: "Focused Writing Flow",
        description:
          "The product editor keeps the writing workflow focused on paste, check, revise, and send. Writing is processed by third-party AI providers.",
      },
      {
        title: "AI Editor Workspace",
        description:
          "A dashboard editor with grammar, translation, refinement presets, import, dictation, AI assistant prompts, smart suggestions, and quality scoring.",
      },
      {
        title: "Provider-Backed Express API",
        description:
          "Express routes handle grammar, rewrite, transform, translate, chat, document ingestion, speech, history, billing, usage, support, and readiness checks.",
      },
      {
        title: "Usage Limits & Subscriptions",
        description:
          "Free and Pro plans are backed by usage APIs, Stripe, Whop, MoMo, webhook verification, entitlement refresh, and pricing screens.",
      },
      {
        title: "Installable Web App",
        description:
          "A conservative PWA setup caches only immutable assets and avoids caching API or authenticated data, keeping offline behavior useful.",
      },
      {
        title: "Flutter Companion App (in development)",
        description:
          "A separate mobile app, not yet released to a store, uses Riverpod, GoRouter, Dio, Firebase Auth, RevenueCat, Sentry, and matching editor, chat, history, pricing, profile, and support modules.",
      },
      {
        title: "Protected Admin Surface",
        description:
          "A separate Next.js admin app supports analytics, users, plans, support, activity logs, security, email operations, and 2FA-gated access.",
      },
    ],
    gallery: [
      {
        src: "/images/anlingo/anlingo-01.jpg",
        alt: "Anlingo marketing landing page",
      },
      {
        src: "/images/anlingo/anlingo-02.jpg",
        alt: "Anlingo editor workspace",
      },
      {
        src: "/images/anlingo/anlingo-03.jpg",
        alt: "Anlingo pricing screen",
      },
      {
        src: "/images/anlingo/anlingo-04.jpg",
        alt: "Anlingo documentation center",
      },
      {
        src: "/images/anlingo/anlingo-05.jpg",
        alt: "Anlingo admin two-factor security screen",
      },
    ],
    techStack: {
      frontend: [
        "Next.js 15 App Router",
        "Next.js 16 landing",
        "Next.js admin",
        "React 18/19",
        "TailwindCSS",
        "Flutter & Riverpod",
      ],
      backend: [
        "Express",
        "TypeScript",
        "Firebase Auth / Firestore",
        "Redis",
        "PostgreSQL (optional history archive)",
        "Gemini, OpenRouter, NVIDIA, DeepSeek",
      ],
      tools: ["Stripe", "Whop", "MoMo", "Docker", "Dokploy", "Sentry", "PostHog"],
    },
    badges: ["Next.js", "Express", "Firebase", "Flutter", "Gemini", "Stripe"],
    challenges: [
      {
        challenge: "Reliable AI output when a provider is slow or wrong",
        solution:
          "The grammar route races up to three AI providers, accepts the first answer that passes strict JSON validation, and returns a rule-based result if every provider fails.",
      },
      {
        challenge: "Multiple product surfaces",
        solution:
          "Split the system into a marketing landing site, app dashboard, Express API, admin surface, and separate Flutter mobile repo instead of forcing every surface into one app.",
      },
      {
        challenge: "AI cost and abuse control",
        solution:
          "Added global rate limiting, usage APIs, tier checks, provider fallbacks, operational kill switches, and readiness/security smoke scripts.",
      },
      {
        challenge: "Billing provider complexity",
        solution:
          "Handled Stripe, Whop, and MoMo behind dedicated backend routes with raw-body webhook verification and entitlement refresh behavior.",
      },
      {
        challenge: "Session-gated route consistency",
        solution:
          "Chrome QA exposed that the editor and pricing pages were reachable while some deeper app routes redirected back to auth, so the follow-up is to align route guards with Firebase session hydration.",
      },
    ],
    links: {
      live: "https://anlingo.online",
    },
    snapshot: {
      timeframe: "2026",
      status: "in-development",
      role: "Full-stack developer",
      ownership:
        "Web app, admin tooling, API, subscription billing, and Flutter companion, built by me with AI coding agents",
      industry: "AI writing and language learning (SaaS)",
      platform: "Web and mobile",
    },
  },
  {
    slug: "chaktech",
    scope:
      "I built a multi-tenant commerce platform for Tunisia with a separate storefront per hostname, server-side theming, cash-on-delivery checkout, and Payload CMS back-office.",
    title: "ChakTech Platform",
    tagline:
      "A production e-commerce platform for Tunisia with a localized storefront, admin back-office, and tenant-scoped API.",
    category: "E-commerce Platform",
    accent: {
      text: "text-orange-400",
      hoverText: "hover:text-orange-400",
      button: "bg-orange-600 hover:bg-orange-500",
    },
    heroImage: "/images/project-thumbnails/chaktech-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what: "A full-stack commerce platform built for the Tunisian market: customer storefront, admin back-office, and custom API, built with a tenant-scoped design and launched as a single store. The store first ran on WordPress and WooCommerce; it was migrated to this new platform with a rebuilt storefront UI in French and Arabic (RTL).",
      problem:
        "Tunisian online buying is still driven by cash on delivery, phone-first ordering, French and Arabic content, and fast product discovery. ChakTech handles those local workflows without hardcoding the store into the app.",
      audience:
        "Store operators who need a localized storefront, tenant-aware operations, and a back-office that manages catalog, orders, customers, and reporting without code changes.",
    },
    features: [
      {
        title: "Tenant Resolver Theming",
        description:
          "Each request resolves the hostname against registered tenant domains in PostgreSQL, then returns branding, theme tokens, commerce settings, and the tenant UI pack.",
      },
      {
        title: "No-FOUC Server Theming",
        description:
          "Theme CSS variables are injected before first paint, so the storefront arrives fully branded instead of flashing a default design.",
      },
      {
        title: "French + Arabic RTL",
        description:
          "French is the default storefront language, with Arabic support and full right-to-left layout for localized browsing.",
      },
      {
        title: "Cash-on-Delivery Checkout",
        description:
          "A Tunisia-first checkout with quick order, WhatsApp ordering, promo codes, delivery fees, timbre fiscal, and server-side price and stock revalidation.",
      },
      {
        title: "Typesense Product Search",
        description:
          "Instant typo-tolerant search, faceted filtering, and an admin reindex pipeline make product discovery fast and operable.",
      },
      {
        title: "Payload Admin Back-Office",
        description:
          "A French admin surface at admin.chaktech.tn for catalog, orders, analytics, CSV import/export, role-based access, and tenant-aware collection rules.",
      },
    ],
    gallery: [
      {
        src: "/images/chaktech/chaktech-01.jpg",
        alt: "ChakTech platform dashboard",
      },
      {
        src: "/images/chaktech/chaktech-02.jpg",
        alt: "ChakTech storefront homepage",
      },
      {
        src: "/images/chaktech/chaktech-03.jpg",
        alt: "ChakTech product listing and filters",
      },
      {
        src: "/images/chaktech/chaktech-04.jpg",
        alt: "ChakTech product page and quick order",
      },
      {
        src: "/images/chaktech/chaktech-05.jpg",
        alt: "ChakTech cart and checkout flow",
      },
      {
        src: "/images/chaktech/chaktech-06.jpg",
        alt: "ChakTech checkout customer details step",
      },
      {
        src: "/images/chaktech/chaktech-admin-login.png",
        alt: "ChakTech admin secure login screen",
      },
      {
        src: "/images/chaktech/chaktech-admin-dashboard-live.png",
        alt: "ChakTech live admin dashboard",
      },
      {
        src: "/images/chaktech/chaktech-admin-products-live.png",
        alt: "ChakTech live admin product catalog",
      },
      {
        src: "/images/chaktech/chaktech-admin-add-product-live.png",
        alt: "ChakTech live admin add product form",
      },
      {
        src: "/images/chaktech/chaktech-08.jpg",
        alt: "ChakTech admin dashboard and onboarding checklist",
      },
      {
        src: "/images/chaktech/chaktech-10.jpg",
        alt: "ChakTech admin product catalog",
      },
      {
        src: "/images/chaktech/chaktech-12.jpg",
        alt: "ChakTech admin order detail and fulfillment timeline",
      },
    ],
    techStack: {
      frontend: [
        "Next.js 16",
        "React 19",
        "Payload CMS",
        "FR/AR RTL i18n",
      ],
      backend: [
        "Express",
        "TypeScript",
        "PostgreSQL 16",
        "Drizzle ORM",
        "Redis",
        "Typesense",
      ],
      tools: ["Cloudflare R2", "Docker", "Dokploy", "Zod", "Helmet"],
    },
    badges: ["Next.js 16", "React 19", "Payload CMS", "PostgreSQL", "Typesense"],
    challenges: [
      {
        challenge: "Multi-tenant core, single-store launch",
        solution:
          "Built tenant tables, domain mapping, per-tenant branding, RBAC, and UI packs, then launched with one store active to keep the release scope small.",
      },
      {
        challenge: "Checkout integrity",
        solution:
          "Revalidated prices and stock on the server at order time, ignored client totals, and decremented stock atomically when orders are placed.",
      },
      {
        challenge: "Fast localized storefront",
        solution:
          "Combined ISR caching with server-side tenant theming and FR/AR RTL support so pages are fast and correctly branded before hydration.",
      },
      {
        challenge: "Production hardening",
        solution:
          "Ran a security gap audit (5 findings, all resolved or documented as accepted configuration), added a transactional outbox with email recovery, readiness checks, graceful shutdown, Sentry error tracking, and backup tooling.",
      },
    ],
    links: {
      live: "https://chaktech.tn",
    },
    snapshot: {
      timeframe: "2026",
      status: "live",
      role: "Full-stack developer",
      ownership:
        "Storefront, admin back-office, API, and release workflow for a client e-commerce platform, built with an AI-assisted workflow",
      industry: "E-commerce (Tunisian market)",
      platform: "Web",
    },
  },
  {
    slug: "noxivo",
    scope:
      "Owned or directly contributed across the platform architecture, dashboard, workflow engine, tenant model, inbox, integrations, deployment documentation, and acceptance evidence represented in repository history.",
    title: "Noxivo",
    tagline:
      "A multi-tenant operating platform for agencies running WhatsApp conversations, automation, and integrations across client workspaces from one governed system.",
    category: "WhatsApp Automation SaaS",
    accent: {
      text: "text-green-400",
      hoverText: "hover:text-green-400",
      button: "bg-green-600 hover:bg-green-500",
    },
    heroImage: "/images/project-thumbnails/noxivo-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what: "A WhatsApp-first multi-tenant platform for agencies to manage client workspaces, team conversations, automation workflows, developer access, and integrations from one governed operating layer. Public positioning: AI website chat and a shared team inbox for agencies, where an AI agent trained on each brand answers customers in Tunisian Darija, French or English and the team takes over in one click.",
      problem:
        "Agencies managing multiple clients need one operational system where conversations, automation, team access, credentials, and integrations remain manageable without collapsing client boundaries into one shared account.",
      audience:
        "Agency owners, platform operators, client workspace administrators, support agents, and developers building against tenant-scoped WhatsApp automation APIs.",
    },
    features: [
      {
        title: "Agency workspace operations",
        description:
          "One agency context brings client workspaces, service state, activity, settings, analytics, and operational controls into a shared dashboard.",
        media: "/images/noxivo/case-study/02-main-dashboard.png",
      },
      {
        title: "Tenant-scoped team inbox",
        description:
          "Conversation and message state, assignments, customer context, unread state, and team access stay scoped to the active tenant workspace.",
      },
      {
        title: "Compiled workflow engine",
        description:
          "A visual workflow graph is validated and compiled into a DAG before queue-backed workers execute actions, conditions, delays, and continuations.",
      },
      {
        title: "Developer platform",
        description:
          "Tenant-scoped API access, rate limits, webhooks, SDK package surfaces, and automation documentation extend the product beyond the dashboard.",
        media: "/images/noxivo/case-study/15-api-management.webp",
      },
      {
        title: "Platform → Agency → Tenant access",
        description:
          "Memberships, request and session context, service queries, worker payloads, scoped models, credentials, conversations, workflows, and sessions carry tenant boundaries forward.",
        media: "/images/noxivo/case-study/04-tenant-workspaces.webp",
      },
      {
        title: "Operational control plane",
        description:
          "Analytics, integration setup, team management, settings, and API administration give operators a current view of system activity and configuration.",
        media: "/images/noxivo/case-study/12-analytics.png",
      },
      {
        title: "AI replies checked before they send",
        description:
          "Replies are composed from verified store facts and then checked by a verifier that rejects unverified prices, quantities and products, foreign links, wrong currency, invented discounts, delivery-time promises, competitor mentions and prompt leaks. A rejected reply or a provider failure hands the conversation to a person instead of echoing customer text.",
      },
      {
        title: "Human handoff with alerts",
        description:
          "Handoff requests, failed bookings, complaints, angry customers and unanswered conversations raise alerts by email and WhatsApp, de-duplicated per conversation and capped per workspace. When staff take over, queued AI replies for that conversation are invalidated.",
      },
      {
        title: "Darija, Arabizi, French and English",
        description:
          "Language detection distinguishes Darija in Arabic script, Darija written in Latin letters with digits (Arabizi), French and English, with a per-workspace language policy.",
      },
    ],
    gallery: [
      {
        src: "/images/noxivo/case-study/02-main-dashboard.png",
        alt: "Noxivo workspace overview with automation, activity, and service-status cards",
      },
      {
        src: "/images/noxivo/case-study/04-tenant-workspaces.webp",
        alt: "Noxivo client workspaces grouped under an agency context",
      },
      {
        src: "/images/noxivo/case-study/13-team-management.png",
        alt: "Noxivo team management view for scoped workspace access",
      },
      {
        src: "/images/noxivo/case-study/15-api-management.webp",
        alt: "Noxivo API management view with tenant-scoped developer access settings",
      },
      {
        src: "/images/noxivo/case-study/16-integrations.png",
        alt: "Noxivo integrations control plane with workspace setup categories",
      },
      {
        src: "/images/noxivo/case-study/12-analytics.png",
        alt: "Noxivo analytics snapshot for conversation and workflow activity",
      },
      {
        src: "/images/noxivo/case-study/17-settings.webp",
        alt: "Noxivo workspace settings and operational controls",
      },
      {
        src: "/images/noxivo/case-study/01-auth-login.png",
        alt: "Noxivo authentication screen for the protected dashboard",
      },
      {
        src: "/images/noxivo/case-study/23-catalog-settings.png",
        alt: "Noxivo catalog and commerce settings view",
      },
    ],
    techStack: {
      frontend: [
        "Next.js 15 App Router",
        "React 19",
        "TailwindCSS",
        "Radix UI",
        "React Flow",
        "Docusaurus 3",
      ],
      backend: [
        "Fastify 5",
        "MongoDB / Mongoose",
        "Redis / BullMQ",
        "Zod contracts",
        "Messaging-provider and session abstractions",
      ],
      tools: [
        "pnpm + Turborepo",
        "Docker / Dokploy documentation",
        "Pino structured logging",
        "Sentry",
        "PostHog",
        "Optional Langfuse hooks",
      ],
    },
    badges: ["Next.js 15", "Fastify", "MongoDB", "Redis", "Docusaurus", "BullMQ"],
    challenges: [
      {
        challenge: "Multi-tenant agency boundaries",
        solution:
          "Kept platform, agency, and tenant ownership explicit in docs, contracts, models, session context, dashboard navigation, and engine authorization paths.",
      },
      {
        challenge: "WhatsApp session scale",
        solution:
          "Separated messaging and session behavior behind provider abstractions, including capacity-aware allocation logic rather than coupling product routes to one transport implementation.",
      },
      {
        challenge: "Dashboard and engine separation",
        solution:
          "Split browser-facing dashboard code from Fastify runtime code, with shared Zod contracts and database packages preserving boundary consistency.",
      },
      {
        challenge: "Developer integration path",
        solution:
          "Published Docusaurus docs for public API authentication, WhatsApp messaging, contacts, webhooks, SDKs, and workflow integration.",
      },
      {
        challenge: "One message, one reply",
        solution:
          "An inbound message is saved first, and only a newly inserted message queues a reply job. A run is claimed before any model call, so a message gets at most one reply attempt, and the AI reply and its delivery event are written in one transaction and sent by an outbox poller.",
      },
      {
        challenge: "Keeping the AI inside its lane",
        solution:
          "Tool calls are deny-by-default, tenant and customer scope come only from trusted server context, and extra scope fields in model arguments are rejected. Customer text and retrieved knowledge are labelled untrusted in the prompt.",
      },
    ],
    links: {
      // Owner confirmed live. Domain to double-check: data uses noxivo.pro,
      // founder record references noxivo.app — see docs/CONTENT_NEEDED.md.
      live: "https://noxivo.pro",
      liveLabel: "Waitlist",
    },
    snapshot: {
      timeframe: "2026 - present",
      status: "in-development",
      role: "Full-stack / Platform Engineering",
      ownership:
        "Built and maintained by me with AI coding agents: platform architecture, dashboard, workflow engine, tenant model, inbox, AI reply pipeline, integrations, and deployment documentation. Over 700 test and spec files across six apps and nine packages.",
      industry: "WhatsApp automation (SaaS)",
      platform: "Web",
    },
  },
  {
    slug: "foundpeers-esim",
    title: "FoundPeers eSIM",
    tagline:
      "A live travel eSIM store with prepaid data plans for more than 200 destinations, a customer wallet, and an automatic refund when delivery fails.",
    category: "Travel eSIM Store",
    accent: {
      text: "text-indigo-400",
      hoverText: "hover:text-indigo-400",
      button: "bg-indigo-600 hover:bg-indigo-500",
    },
    heroImage: "/images/project-thumbnails/foundpeers-esim-v2.webp",
    heroVideo: "/images/foundpeers-esim/foundpeers-esim-demo.mp4",
    heroVideoDate: "2026-12-28",
    heroVideoSeconds: 22,
    galleryAspect: "desktop",
    updatedAt: "2026-12-28",
    scope:
      "I founded it and wrote all of it: the storefront, the API, the payment, refund and wallet logic, the job queue that delivers the eSIMs, and the deployment.",
    overview: {
      what: "A web storefront at esim.foundpeers.com with a catalog of travel data plans for 221 destinations on 28 December 2026 (198 countries, 22 regions and 1 global plan), a customer wallet, and an eSIM delivery flow. I built the storefront and the API behind it, including the payment, fulfilment, refund and wallet logic.",
      problem:
        "Travel eSIM stores often make small card payments uneconomic, let unused balance expire, and leave the buyer without recourse when an eSIM cannot be issued. Money handling has to stay correct even when payment and supplier calls are retried or arrive twice.",
      audience:
        "Digital nomads, founders and frequent travelers who want to land and already be online, without a SIM-shop queue or a roaming bill.",
    },
    features: [
      {
        title: "A catalog that updates itself",
        description:
          "Browse plans by country, region or global, with search that tolerates typos and a daily catalog sync so prices and plans stay current.",
        media: "/images/foundpeers-esim/destinations.webp",
      },
      {
        title: "Fair card payments",
        description:
          "The smallest card payment is $1. When a plan costs less, the difference stays in the customer's wallet instead of being lost. Buyers can also pay with crypto or from their balance.",
      },
      {
        title: "A wallet you can audit",
        description:
          "The wallet is an append-only ledger: the balance is the sum of its entries, nothing is edited or deleted, and each entry carries an idempotency key. Money a customer paid in does not expire while the account is open.",
      },
      {
        title: "Automatic refund on failed delivery",
        description:
          "If the network cannot issue the eSIM after retries, the order is marked failed, any allocated profile is cancelled and the price goes to the wallet at once. The customer is emailed and chooses to keep the balance or refund to the card.",
      },
      {
        title: "Order state machine",
        description:
          "Every order moves through explicit states from pending payment to paid, fulfilling and fulfilled, with defined exits for expired, failed and refunded orders, so no step depends on guesswork.",
      },
      {
        title: "Device compatibility checker",
        description:
          "An advisory checker matches a phone model, tolerating typos, so buyers can see whether their device supports eSIM. It informs the buyer and never blocks checkout.",
      },
    ],
    gallery: [
      { src: "/images/foundpeers-esim/home.webp", alt: "FoundPeers eSIM home page with the headline Land abroad, already online, and a destination search" },
      { src: "/images/foundpeers-esim/destinations.webp", alt: "FoundPeers eSIM destinations page with search and filters for countries, regions and global plans" },
      { src: "/images/foundpeers-esim/plans.webp", alt: "FoundPeers eSIM page for Japan with the starting price, networks and plan choices" },
      { src: "/images/foundpeers-esim/plans-list.webp", alt: "FoundPeers eSIM plan list for Japan next to the checkout panel" },
      { src: "/images/foundpeers-esim/devices.webp", alt: "FoundPeers eSIM phone compatibility checker" },
      { src: "/images/foundpeers-esim/how.webp", alt: "FoundPeers eSIM How it works page, from checkout to connected" },
      { src: "/images/foundpeers-esim/m-home.webp", alt: "FoundPeers eSIM home page on a phone", aspect: "phone" },
      { src: "/images/foundpeers-esim/m-plans.webp", alt: "FoundPeers eSIM Japan page on a phone", aspect: "phone" },
    ],
    techStack: {
      frontend: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "shadcn/ui and Radix", "next-intl"],
      backend: [
        "Next.js API routes (separate API service)",
        "PostgreSQL 16 with Prisma",
        "Postgres-backed job queue with dedicated worker lanes",
        "Whop checkout and webhooks behind a payment-provider interface",
      ],
      tools: [
        "Docker Compose on a VPS behind Cloudflare",
        "Playwright end-to-end tests",
        "Nightly database backups to object storage",
        "PostHog analytics",
      ],
    },
    badges: ["Next.js 16", "PostgreSQL", "Prisma", "Playwright", "Cloudflare"],
    challenges: [
      {
        challenge: "Money correctness under retries and duplicates",
        solution:
          "Payment webhooks are signature-checked and stored with a unique key, so a replay is a no-op. Prices are read from the database, never from the client, and supplier and payment calls use idempotency keys so a retry cannot double-charge or double-order.",
      },
      {
        challenge: "Card fees on small purchases",
        solution:
          "A $1 minimum for card payments, with any difference kept in the customer's wallet, so no money is lost on small plans.",
      },
      {
        challenge: "Failed eSIM delivery",
        solution:
          "Retries with exponential backoff and a dead-letter state in the queue, then an automatic refund to the wallet. A card refund is sent at most once, and an unclear outcome is escalated to the owner instead of being retried blindly.",
      },
      {
        challenge: "Heavy work must not slow delivery",
        solution:
          "Review-video processing runs in its own worker lane with CPU and memory limits, so it can never delay eSIM delivery in the main lane.",
      },
      {
        challenge: "Storefront hitting platform CPU limits",
        solution:
          "About half of page loads hit the free serverless CPU limit, so the storefront moved to its own container deployment, with the serverless build kept as a rollback. Storefront and API deploy separately, so a storefront release never reruns migrations or restarts the worker.",
      },
      {
        challenge: "Protecting the API origin",
        solution:
          "The API only trusts client IPs from the Cloudflare edge and supports an origin lockdown with a shared secret. A test asserts that the API never imports storefront code.",
      },
    ],
    links: {
      live: "https://esim.foundpeers.com",
      liveLabel: "Visit the store",
    },
    snapshot: {
      timeframe: "2026 - present",
      status: "live",
      role: "Founder and sole developer",
      ownership:
        "Storefront, API, payment and refund logic, wallet ledger, job queue and deployment.",
      industry: "Travel connectivity",
      platform: "Web",
    },
  },
  {
    slug: "noxivo-studio",
    title: "Noxivo Studio",
    tagline:
      "AI influencers built for your brand: a virtual creator designed around your audience, with its content and account run for you.",
    category: "AI Influencer Service",
    accent: {
      text: "text-purple-400",
      hoverText: "hover:text-purple-400",
      button: "bg-purple-600 hover:bg-purple-500",
    },
    heroImage: "/images/project-thumbnails/noxivo-studio-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what: "A service site at studio.noxivo.pro for brands that want their own virtual creator. The studio designs the creator around the brand's audience, produces its content every month and runs the account. The site is available in English, French and Arabic.",
      problem:
        "Brands want a consistent creator voice on social media without casting, shoots or scheduling headaches.",
      audience:
        "Brands that want their own creator and either publish themselves or have the account run for them.",
    },
    features: [
      {
        title: "Brand and competitor research",
        description: "The creator is designed from the brand's audience and market, not from a template.",
      },
      {
        title: "Persona and visual identity",
        description: "One virtual influencer with a defined persona, visual identity and a character reference library.",
      },
      {
        title: "Social profile setup",
        description: "Profiles are set up and an initial content strategy is delivered, so the brand can publish itself.",
      },
      {
        title: "Packages and process",
        description: "A launch package for brands that publish themselves, with pricing on request, and a brief or call to start.",
      },
    ],
    gallery: [
      {
        src: "/images/project-thumbnails/noxivo-studio-v2.webp",
        alt: "Noxivo Studio: AI influencers built for your brand, with a virtual creator profile on a phone",
      },
    ],
    techStack: {
      frontend: ["Astro"],
      tools: ["Cloudflare"],
    },
    badges: ["Astro", "Cloudflare", "Multilingual"],
    links: {
      live: "https://studio.noxivo.pro",
      liveLabel: "Project Site",
    },
    snapshot: {
      timeframe: "2026 - present",
      status: "live",
      role: "Founder",
      industry: "AI content and influencer marketing",
      platform: "Web",
    },
  },
  {
    slug: "leyel",
    title: "LEYEL Modest Fashion",
    tagline:
      "A public storefront and brand presentation for LEYEL, a modest ready-to-wear fashion label focused on simplicity, quality, and durable style.",
    category: "Fashion E-commerce",
    accent: freelancerAccent,
    heroImage: "/images/project-thumbnails/leyel-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what: "A public storefront and brand presentation built for LEYEL, a modest ready-to-wear fashion label focused on simplicity, quality, and durable style.",
      problem:
        "The brand needed to communicate a modest fashion identity built around refined cuts, subtle details, durable materials, and a calmer alternative to fast fashion.",
      audience:
        "Customers looking for modest ready-to-wear pieces with a simple, premium, and value-aligned brand experience.",
    },
    features: [
      {
        title: "Brand Storytelling",
        description:
          "LEYEL is positioned as a modest fashion universe built around simplicity, refinement, quality fabrics, and durable wardrobe pieces.",
      },
      {
        title: "Collection Browsing",
        description:
          "Collection pages and product-led layouts make it easy to browse clothing and new arrivals.",
      },
      {
        title: "Visual Product Presentation",
        description:
          "Large imagery, soft editorial spacing, and product-focused pages keep attention on the garments and brand tone.",
      },
    ],
    gallery: [
      {
        src: "/images/freelancer-portfolio/leyel/leyel-01.webp",
        alt: "LEYEL storefront homepage screenshot",
      },
      {
        src: "/images/freelancer-portfolio/leyel/leyel-02.webp",
        alt: "LEYEL collection page screenshot",
      },
      {
        src: "/images/freelancer-portfolio/leyel/leyel-03.webp",
        alt: "LEYEL product listing screenshot",
      },
    ],
    techStack: {
      frontend: ["Storefront layout", "Collection & product pages"],
    },
    badges: ["Fashion", "E-commerce", "Brand Site"],
    links: {},
  },
  {
    slug: "ai-workflow-automation",
    title: "AI-Powered Workflow Automation",
    tagline:
      "An AI automation hub connecting Gmail, Google APIs, OpenAI, Google Sheets, Google Voice, and WhatsApp inputs into structured task workflows.",
    category: "AI & Automation",
    accent: freelancerAccent,
    heroImage: "/images/project-thumbnails/ai-workflow-automation-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what: "A workflow automation system built with OpenAI and Google APIs for intelligent task management across multiple channels.",
      problem:
        "The client needed emails, SMS, and WhatsApp inputs classified, enriched, and turned into structured tasks without manual copying between tools.",
      audience:
        "Teams that rely on inboxes, voice notes, SMS, and spreadsheets to coordinate sales, support, authorizations, and travel-related operations.",
    },
    features: [
      {
        title: "Gmail Classification",
        description:
          "Rule-based filters and OpenAI GPT logic categorize emails into groups such as Sales, Support, and CC Authorizations.",
      },
      {
        title: "AI Reply Drafting",
        description:
          "The workflow drafts smart replies, assigns labels, and formats context-aware data for follow-up.",
      },
      {
        title: "Spreadsheet CRM Logging",
        description:
          "Task-related details are extracted and written into a structured Google Sheet CRM.",
      },
      {
        title: "Voice and Message Inputs",
        description:
          "Google Voice SMS and WhatsApp voice/text inputs are classified, transcribed with OpenAI Whisper when needed, and converted into structured tasks.",
      },
    ],
    gallery: [
      {
        src: "/images/freelancer-portfolio/ai-workflow-automation/ai-workflow-automation-01.webp",
        alt: "AI-powered workflow automation canvas",
      },
    ],
    techStack: {
      frontend: ["Workflow canvas"],
      backend: [
        "OpenAI GPT",
        "OpenAI Whisper",
        "Google APIs",
        "Gmail",
        "Google Sheets",
        "Google Voice",
      ],
      tools: ["WhatsApp input handling", "Rule-based filters"],
    },
    badges: ["AI Automation", "OpenAI", "Google APIs"],
    links: {},
  },
  {
    slug: "hti-ecommerce",
    title: "HTI.tn Electronic E-commerce",
    tagline:
      "A WordPress and WooCommerce electronics storefront for HTI.tn with product browsing, payment setup, SEO structure, and performance-focused customization.",
    category: "E-commerce Website",
    accent: freelancerAccent,
    heroImage: "/images/project-thumbnails/hti-ecommerce-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what: "A professional e-commerce website for an electronics and surveillance equipment retailer, built and customized on WordPress and WooCommerce.",
      problem:
        "HTI.tn needed a modern store that could present electronics products clearly, support shopping workflows, and stay usable on mobile devices.",
      audience:
        "Customers shopping for electronics and surveillance equipment, and store operators managing a WooCommerce catalog.",
    },
    features: [
      {
        title: "WooCommerce Storefront",
        description:
          "WooCommerce powers the storefront, product browsing, and full e-commerce operations.",
      },
      {
        title: "Custom Theme Enhancements",
        description:
          "The project included custom theme and UI enhancements for a modern, user-friendly design.",
      },
      {
        title: "Payment Gateway Setup",
        description:
          "Secure online payment gateway setup is listed as part of the delivered work.",
      },
      {
        title: "SEO and Performance",
        description:
          "Performance optimization, SEO-friendly structure, and mobile-responsive design were core parts of the build.",
      },
    ],
    gallery: [
      {
        src: "/images/freelancer-portfolio/hti-ecommerce/hti-ecommerce-01.webp",
        alt: "HTI.tn e-commerce project overview",
      },
      {
        src: "/images/freelancer-portfolio/hti-ecommerce/hti-ecommerce-02.webp",
        alt: "HTI.tn storefront screenshot",
      },
      {
        src: "/images/freelancer-portfolio/hti-ecommerce/hti-ecommerce-03.webp",
        alt: "HTI.tn product page screenshot",
      },
    ],
    techStack: {
      frontend: ["WordPress", "Custom theme enhancements", "Responsive design"],
      backend: ["WooCommerce", "Payment gateway setup"],
      tools: ["SEO-friendly structure", "Performance optimization"],
    },
    badges: ["WordPress", "WooCommerce", "SEO", "Payments"],
    links: {
      live: "https://hti.tn",
    },
  },
  {
    slug: "chab-ka",
    title: "Chab-ka Concept Store",
    tagline:
      "A concept-store website for handcrafted artisanal products, focused on product showcase, responsive browsing, and SEO-friendly presentation.",
    category: "E-commerce Website",
    accent: freelancerAccent,
    heroImage: "/images/project-thumbnails/chab-ka-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what: "A visually focused concept-store website for Chab-ka, presenting handcrafted artisanal products such as jewelry and ceramic pieces.",
      problem:
        "The store needed a site that could communicate authenticity and craftsmanship while making collections easy to explore.",
      audience:
        "Visitors browsing unique handcrafted products and learning about the brand story, materials, and collections.",
    },
    features: [
      {
        title: "Product Showcase",
        description:
          "A dedicated gallery showcases detailed handmade products, from jewelry to ceramics.",
      },
      {
        title: "Brand Navigation",
        description:
          "Navigation was built around collections, brand story, and materials so visitors can understand the concept-store positioning.",
      },
      {
        title: "Responsive Experience",
        description:
          "Built with responsive design for accessible browsing across devices.",
      },
      {
        title: "SEO Optimization",
        description:
          "The project included search optimization practices to improve visibility and organic traffic.",
      },
    ],
    gallery: [
      {
        src: "/images/freelancer-portfolio/chab-ka/chab-ka-01.webp",
        alt: "Chab-ka concept store overview",
      },
      {
        src: "/images/freelancer-portfolio/chab-ka/chab-ka-02.webp",
        alt: "Chab-ka concept store product view",
      },
      {
        src: "/images/freelancer-portfolio/chab-ka/chab-ka-03.webp",
        alt: "Chab-ka storefront screenshot",
      },
    ],
    techStack: {
      frontend: ["Responsive website", "Product gallery"],
      tools: ["SEO optimization"],
    },
    badges: ["Concept Store", "Responsive", "SEO"],
    links: {},
  },
  {
    slug: "velyssa",
    title: "Velyssa Fashion E-commerce",
    tagline:
      "A WordPress and WooCommerce fashion storefront with product categories, product pages, checkout, AWS services, Brevo, and All in One SEO.",
    category: "Fashion E-commerce",
    accent: freelancerAccent,
    heroImage: "/images/project-thumbnails/velyssa-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what: "A fully functional e-commerce website for Velyssa, a fashion brand, built with WordPress and WooCommerce.",
      problem:
        "The brand needed a polished storefront for collections and products, plus a shopping experience that supports browsing and checkout.",
      audience:
        "Fashion shoppers browsing collections and store operators managing product categories, product pages, and marketing tools.",
    },
    features: [
      {
        title: "Fashion Storefront",
        description:
          "The site showcases latest collections and products with a clean, modern fashion-focused design.",
      },
      {
        title: "WooCommerce Shopping Flow",
        description:
          "Product categories, detailed product pages, and a user-friendly checkout process support the full shopping flow.",
      },
      {
        title: "Marketing and SEO Tools",
        description:
          "Brevo is listed for email marketing and All in One SEO for improved search visibility.",
      },
      {
        title: "Performance Support",
        description:
          "AWS services were integrated for performance and reliability.",
      },
    ],
    gallery: [
      {
        src: "/images/freelancer-portfolio/velyssa/velyssa-01.webp",
        alt: "Velyssa fashion e-commerce overview",
      },
      {
        src: "/images/freelancer-portfolio/velyssa/velyssa-02.webp",
        alt: "Velyssa storefront homepage screenshot",
      },
      {
        src: "/images/freelancer-portfolio/velyssa/velyssa-03.webp",
        alt: "Velyssa shop screenshot",
      },
    ],
    techStack: {
      frontend: ["WordPress", "Responsive storefront", "Fashion product pages"],
      backend: ["WooCommerce"],
      tools: ["AWS services", "Brevo", "All in One SEO"],
    },
    badges: ["WordPress", "WooCommerce", "AWS", "Brevo", "SEO"],
    links: {},
  },
  {
    slug: "sainteagnes-blog",
    title: "blog-sainteagnes.fr",
    tagline:
      "A modern blog platform with responsive design, SEO optimization, performance and security work, and CMS-friendly content management.",
    category: "Blog Platform",
    accent: freelancerAccent,
    heroImage: "/images/project-thumbnails/sainteagnes-blog-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what: "A blog platform for blog-sainteagnes.fr, designed for clean reading, performance, SEO, and easy content updates.",
      problem:
        "The site needed a professional publishing surface that improved content reach while staying simple to manage.",
      audience:
        "School or organization readers browsing articles, and content editors who need straightforward publishing workflows.",
    },
    features: [
      {
        title: "Responsive Blog Design",
        description:
          "Custom web development delivers a responsive and visually appealing blog experience.",
      },
      {
        title: "SEO Optimization",
        description:
          "Search visibility improvements were listed as a key contribution.",
      },
      {
        title: "Performance and Security",
        description:
          "The delivered work included fast-loading and secure browsing optimizations.",
      },
      {
        title: "CMS Integration",
        description:
          "Content updates and management were made user-friendly through CMS integration.",
      },
    ],
    gallery: [
      {
        src: "/images/freelancer-portfolio/sainteagnes-blog/sainteagnes-blog-01.webp",
        alt: "blog-sainteagnes.fr project overview",
      },
      {
        src: "/images/freelancer-portfolio/sainteagnes-blog/sainteagnes-blog-02.webp",
        alt: "blog-sainteagnes.fr homepage screenshot",
      },
      {
        src: "/images/freelancer-portfolio/sainteagnes-blog/sainteagnes-blog-03.webp",
        alt: "blog-sainteagnes.fr blog listing screenshot",
      },
    ],
    techStack: {
      frontend: ["Responsive blog website", "Custom web development"],
      tools: ["CMS integration", "SEO optimization", "Performance and security"],
    },
    badges: ["Blog", "CMS", "SEO", "Performance"],
    links: {
      live: "https://blog-sainteagnes.fr",
    },
  },
  {
    slug: "digitrends-dev",
    title: "DigiTrends.dev",
    tagline:
      "A responsive company website for an IT solutions brand covering software development, cloud solutions, DevOps, and digital transformation.",
    category: "Company Website",
    accent: freelancerAccent,
    heroImage: "/images/project-thumbnails/digitrends-dev-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what: "The official website for DigiTrends.dev, created to present the company's IT services and brand identity.",
      problem:
        "The company needed a modern website to showcase software development, cloud, DevOps, and digital transformation expertise.",
      audience:
        "Prospective clients and partners evaluating DigiTrends.dev's service capabilities.",
    },
    features: [
      {
        title: "Service Positioning",
        description:
          "Dedicated pages focus on software development, cloud solutions, DevOps, and digital transformation services.",
      },
      {
        title: "Responsive Web Experience",
        description:
          "The work included responsive and performance-optimized implementation across devices.",
      },
      {
        title: "SEO and Best Practices",
        description:
          "On-page SEO and secure, scalable infrastructure are listed in the delivered scope.",
      },
    ],
    gallery: [
      {
        src: "/images/freelancer-portfolio/digitrends-dev/digitrends-dev-01.webp",
        alt: "DigiTrends.dev homepage screenshot",
      },
    ],
    techStack: {
      frontend: ["Responsive company website"],
      tools: ["On-page SEO", "Performance optimization", "Secure infrastructure"],
    },
    badges: ["Company Website", "SEO", "Performance"],
    links: {
      live: "https://digitrends.dev",
    },
  },
  {
    slug: "electronic-ecommerce",
    title: "Electronic E-Commerce Website",
    tagline:
      "A WordPress electronics store built with the Proto theme, product listings, responsive layouts, search and filtering, and e-commerce functionality.",
    category: "E-commerce Website",
    accent: freelancerAccent,
    heroImage: "/images/project-thumbnails/electronic-ecommerce-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what: "A fully functional electronics e-commerce website built using WordPress and the Proto theme.",
      problem:
        "The store needed a professional online shopping experience with product discovery, listings, and device-friendly layouts.",
      audience:
        "Electronics shoppers browsing products by category, search, filters, descriptions, pricing, and reviews.",
    },
    features: [
      {
        title: "Responsive Storefront",
        description:
          "Built with responsive behavior across desktops, tablets, and smartphones.",
      },
      {
        title: "Proto Theme Customization",
        description:
          "The project used the Proto theme to create a store design aligned with an electronics retail identity.",
      },
      {
        title: "Product Listings",
        description:
          "The site included categorized listings with images, descriptions, pricing, and customer reviews.",
      },
      {
        title: "Search and Filtering",
        description:
          "Advanced search and filtering help shoppers narrow down products quickly.",
      },
    ],
    gallery: [
      {
        src: "/images/freelancer-portfolio/electronic-ecommerce/electronic-ecommerce-01.webp",
        alt: "Electronic e-commerce website screenshot",
      },
    ],
    techStack: {
      frontend: ["WordPress", "Proto theme", "Responsive design"],
      backend: ["E-commerce functionality"],
      tools: ["Search and filtering", "Product reviews"],
    },
    badges: ["WordPress", "Proto Theme", "E-commerce"],
    links: {},
  },
  {
    slug: "digitrends-pro",
    title: "digitrends.pro",
    tagline:
      "A French-language business website presenting operational excellence and digital innovation as two connected transformation services.",
    category: "Company Website",
    accent: freelancerAccent,
    heroImage: "/images/project-thumbnails/digitrends-pro-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what: "A business website for digitrends.pro, based on a French-language positioning around operational excellence and digital innovation.",
      problem:
        "The brand needed to explain two complementary service pillars and present them as one transformation offer.",
      audience:
        "Businesses looking for process optimization, digitalization, and operational transformation support.",
    },
    features: [
      {
        title: "French-Language Positioning",
        description:
          "Operational excellence and digital innovation are presented as two connected strengths.",
      },
      {
        title: "Service Pillar Structure",
        description:
          "The site organizes the business around process optimization and digitalization services.",
      },
      {
        title: "Corporate Visual System",
        description:
          "A polished company presentation with service-focused page layouts.",
      },
    ],
    gallery: [
      {
        src: "/images/freelancer-portfolio/digitrends-pro/digitrends-pro-01.webp",
        alt: "digitrends.pro project overview",
      },
      {
        src: "/images/freelancer-portfolio/digitrends-pro/digitrends-pro-02.webp",
        alt: "digitrends.pro homepage screenshot",
      },
      {
        src: "/images/freelancer-portfolio/digitrends-pro/digitrends-pro-03.png",
        alt: "digitrends.pro services screenshot",
      },
    ],
    techStack: {
      frontend: ["French-language company website"],
    },
    badges: ["Company Website", "French", "Digital Transformation"],
    links: {
      live: "https://digitrends.pro",
    },
  },
  {
    slug: "rentiora",
    title: "rentiora.com",
    tagline:
      "A car-rental platform concept for browsing premium vehicles such as sedans, coupes, SUVs, and convertibles.",
    category: "Car Rental Platform",
    accent: freelancerAccent,
    heroImage: "/images/project-thumbnails/rentiora-v2.webp",
    galleryAspect: "desktop",
    overview: {
      what: "A car-rental platform concept built for rentiora.com, presenting premium rental vehicles with a comfort- and trust-focused brand experience.",
      problem:
        "The product needed to present premium rental vehicles and communicate comfort, performance, and trust.",
      audience:
        "Customers comparing luxury rental vehicles by style, comfort, and use case.",
    },
    features: [
      {
        title: "Premium Vehicle Positioning",
        description:
          "The service is positioned around comfort, performance, sophistication, and trusted rentals.",
      },
      {
        title: "Vehicle Category Browsing",
        description:
          "Supported rental categories include sedans, coupes, SUVs, and convertibles.",
      },
      {
        title: "Marketing Landing Experience",
        description:
          "A polished visual landing-page treatment carries the car rental brand.",
      },
    ],
    gallery: [
      {
        src: "/images/freelancer-portfolio/rentiora/rentiora-01.webp",
        alt: "Rentiora car rental project overview",
      },
      {
        src: "/images/freelancer-portfolio/rentiora/rentiora-02.webp",
        alt: "Rentiora car rental homepage screenshot",
      },
    ],
    techStack: {
      frontend: ["Marketing landing page"],
    },
    badges: ["Car Rental", "Landing Page", "Luxury"],
    links: {},
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
