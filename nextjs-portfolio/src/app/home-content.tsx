"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getCalApi } from "@calcom/embed-react";
import {
  ArrowRight,
  CalendarDays,
  Mail,
  MoonStar,
  PenTool,
  Smartphone,
  SunMedium,
  Workflow,
} from "lucide-react";

type ThemeMode = "light" | "dark";

const THEME_STORAGE_KEY = "portfolio-theme";

const getInitialTheme = (): ThemeMode => {
  if (typeof window === "undefined") {
    return "light";
  }

  return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
};

const featuredProjects = [
  {
    title: "GrammarAI",
    category: "AI SaaS Platform",
    href: "/project-grammarai",
    image: "/images/stitch-projects/14620193470260808168-70889deedbc14545be22752d8c352941.png",
    description:
      "Privacy-first grammar editor for iOS, Android, and web with on-device AI for free users and premium cloud workflows for subscribers.",
    stack: ["Flutter", "Next.js", "Express", "Gemini"],
  },
  {
    title: "Intelligent n8n Workflow",
    category: "Automation System",
    href: "/project-n8n",
    image: "/images/stitch-projects/5420830943902664185-c38ca9c39e9a4a138fecbfdd173f7ccb.png",
    description:
      "AI-assisted automation pipeline that connected CRM data and workflows, cutting repetitive admin work by 85%.",
    stack: ["n8n", "OpenAI", "CRM", "Webhooks"],
  },
  {
    title: "AdaptiFit",
    category: "Mobile Product",
    href: "/project-adaptifit",
    image: "/images/untitled-design-2-mxB28aRWk6sZbzP8.png",
    description:
      "Cross-platform fitness product pairing AI coaching, personalized plans, and a production-ready mobile plus backend stack.",
    stack: ["Flutter", "Node.js", "MongoDB", "OpenAI"],
  },
] as const;

const services = [
  {
    title: "Automation",
    description: "n8n and AI workflows that remove repetitive operational work.",
    icon: Workflow,
  },
  {
    title: "Web & Mobile",
    description: "Next.js and Flutter products built for launch speed and polish.",
    icon: Smartphone,
  },
  {
    title: "Product Design / UX",
    description: "Interfaces shaped for clarity, trust, and conversion from day one.",
    icon: PenTool,
  },
] as const;

const proofHighlights = [
  "5+ years building across product, commerce, and automation",
  "Hands-on across strategy, UI, frontend, backend, and launch",
  "Available for product roles, focused client work, and MVP delivery",
] as const;

const heroDisciplines = ["Product direction", "Full-stack delivery", "Automation systems"] as const;

const heroFacts = [
  {
    label: "Scope",
    value: "UX, frontend, backend, and automation in one working system.",
  },
  {
    label: "Focus",
    value: "SaaS, mobile products, internal tools, and practical AI.",
  },
  {
    label: "Fit",
    value: "Lean teams that value clarity, taste, and dependable delivery.",
  },
] as const;

export default function HomeContent() {
  const calApiRef = useRef<Awaited<ReturnType<typeof getCalApi>> | null>(null);
  const [activeTheme, setActiveTheme] = useState<ThemeMode>(getInitialTheme);

  const applyTheme = useCallback((nextTheme: ThemeMode) => {
    if (typeof document === "undefined") {
      return;
    }

    document.documentElement.dataset.theme = nextTheme;
  }, []);

  const markBookingInteraction = useCallback(() => {
    if (typeof window === "undefined") {
      return;
    }

    sessionStorage.setItem("cal_booking_interacted", "true");
  }, []);

  const openCalPopup = useCallback(async () => {
    markBookingInteraction();

    if (!calApiRef.current) {
      calApiRef.current = await getCalApi({ namespace: "30min" });
    }

    calApiRef.current("modal", {
      calLink: "salmen-khelifi/30min",
      config: {
        layout: "month_view",
      },
    });
  }, [markBookingInteraction]);

  // Mouse tracking for radial glow
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const toggleTheme = useCallback(() => {
    setActiveTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    applyTheme(activeTheme);
    window.localStorage.setItem(THEME_STORAGE_KEY, activeTheme);
  }, [activeTheme, applyTheme]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    if (reduceMotion) {
      reveals.forEach((element) => element.classList.add("active"));
      return;
    }

    document.body.classList.add("js-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    reveals.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      document.body.classList.remove("js-ready");
    };
  }, []);

  useEffect(() => {
    let isCancelled = false;

    const setupCal = async () => {
      const cal = await getCalApi({ namespace: "30min" });

      if (isCancelled) {
        return;
      }

      calApiRef.current = cal;
      cal("ui", {
        cssVarsPerTheme: {
          light: { "cal-brand": "#7ba8ff" },
          dark: { "cal-brand": "#7ba8ff" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    };

    void setupCal();

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <>
      <nav className="site-header">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-lg font-semibold tracking-[-0.02em] text-[var(--text-main)] md:text-xl"
          >
            Khelifi<span className="text-[var(--accent)]">.</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#work" className="site-nav-link">
              Projects
            </a>
            <a href="#services" className="site-nav-link">
              Services
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-switcher"
              aria-label={`Switch to ${activeTheme === "light" ? "dark" : "light"} mode`}
            >
              <span className="theme-switcher-track" aria-hidden="true">
                <SunMedium className="theme-switcher-icon theme-switcher-icon-sun" />
                <MoonStar className="theme-switcher-icon theme-switcher-icon-moon" />
                <span className="theme-switcher-thumb" />
              </span>
              <span className="theme-switcher-text" aria-hidden="true">
                {activeTheme[0].toUpperCase() + activeTheme.slice(1)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                void openCalPopup();
              }}
              className="cta-button cta-primary"
            >
              Book a Call
            </button>
          </div>
        </div>
      </nav>

      <main className="site-shell px-6 pb-16 pt-24 md:pb-20 md:pt-28">
        <section className="hero-shell reveal">
          <div className="hero-glow hero-glow-left" aria-hidden="true" />
          <div className="hero-glow hero-glow-right" aria-hidden="true" />
          <div className="hero-grid">
            <div className="hero-copy-column">
              <div className="reveal reveal-1 eyebrow">Salmen Khelifi</div>
              <h1 className="reveal reveal-2 hero-title">
                Full-stack products, mobile apps, and automation systems built to ship.
              </h1>
              <p className="reveal reveal-3 hero-copy">
                I design and build digital products end to end, keeping product judgment,
                interface quality, and engineering closely aligned.
              </p>

              <div className="reveal reveal-4 action-row">
                <button
                  type="button"
                  className="cta-button cta-primary"
                  onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
                >
                  View Projects <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    void openCalPopup();
                  }}
                  className="cta-button cta-secondary"
                >
                  Book a Call
                </button>
              </div>

              <p className="reveal reveal-5 hero-note">
                Best with founders and product teams who want one senior hand across
                direction and delivery.
              </p>

              <div className="reveal reveal-5 hero-meta-row" aria-label="Core disciplines">
                {heroDisciplines.map((item) => (
                  <span key={item} className="hero-meta-item">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <aside className="reveal reveal-3 hero-aside">
              <div className="hero-aside-top">
                <p className="eyebrow">Approach</p>
                <h2 className="hero-aside-title">Product judgment and execution stay in the same frame.</h2>
              </div>

              <dl className="hero-facts">
                {heroFacts.map((item) => (
                  <div key={item.label} className="hero-fact">
                    <dt className="hero-fact-term">{item.label}</dt>
                    <dd className="hero-fact-value">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="hero-project-card">
                <p className="hero-project-kicker">Selected work</p>
                <h3 className="hero-project-title">GrammarAI</h3>
                <p className="hero-project-copy">
                  Privacy-first writing product across mobile and web, shaped around a calmer
                  workflow and premium features that do not depend on cloud AI by default.
                </p>
                <a href="#work" className="hero-project-link">
                  See the case study <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </aside>
          </div>
        </section>

        <section id="work" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="reveal flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <div className="eyebrow">SELECTED PROJECTS</div>
              <h2 className="section-title">Case Studies</h2>
              <p className="max-w-2xl text-lg text-[var(--text-soft)]">
                A focus on technical depth and product thinking across various domains.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <div
                key={project.href}
                className={`reveal reveal-${(idx % 3) + 1} featured-card hover-lift`}
              >
                <div className="featured-image-wrap">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="featured-image"
                  />
                </div>

                <div className="space-y-4">
                  <p className="eyebrow">{project.category}</p>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-semibold tracking-[-0.03em] text-[var(--text-main)]">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-7 text-[var(--text-soft)] md:text-[0.95rem]">
                      {project.description}
                    </p>
                  </div>

                  <div className="stack-list">
                    {project.stack.map((item) => (
                      <span key={item} className="stack-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={project.href}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-main)]"
                >
                  View project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="reveal space-y-4">
            <div className="eyebrow">CORE SERVICES</div>
            <h2 className="section-title">How I help</h2>
            <p className="max-w-2xl text-lg text-[var(--text-soft)]">
              Helping teams bridge the gap between idea and production with a focus on interface quality.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className={`reveal reveal-${(idx % 3) + 1} service-card hover-lift`}
                >
                  <div className="service-icon">
                    <Icon className="h-5 w-5 text-[var(--accent)]" />
                  </div>
                  <div className="space-y-2">
                      <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--text-main)]">
                        {service.title}
                      </h3>
                    <p className="text-sm leading-7 text-[var(--text-muted)]">{service.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="about" className="home-section">
          <div className="surface-panel reveal proof-shell">
            <div className="space-y-4">
              <p className="eyebrow">About / Proof</p>
              <h2 className="section-heading max-w-2xl">
                I bridge product thinking, engineering, and automation without bloating the process.
              </h2>
              <p className="section-copy max-w-3xl">
                From AI-powered mobile apps to workflow systems and conversion-focused web builds, I
                focus on practical delivery: strong UX, clean implementation, and work that helps a
                team move faster after launch.
              </p>
            </div>

            <div className="proof-grid">
              {proofHighlights.map((item) => (
                <div key={item} className="proof-card">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="booking" className="home-section pb-0">
          <div className="surface-panel reveal contact-shell">
            <div className="space-y-4">
              <p className="eyebrow">Let&apos;s Talk</p>
              <h2 className="section-heading max-w-2xl">If the work feels aligned, let&apos;s make the next step obvious.</h2>
              <p className="section-copy max-w-2xl">
                Book a call for a focused conversation, or reach out directly if you already know
                what you need built.
              </p>
            </div>

            <div className="contact-actions">
              <button
                type="button"
                onClick={() => {
                  void openCalPopup();
                }}
                className="cta-button cta-primary"
              >
                <CalendarDays className="h-4 w-4" />
                Book a Call
              </button>
              <a href="mailto:contact@khelifi-salmen.com" className="cta-button cta-secondary">
                <Mail className="h-4 w-4" />
                Email Me
              </a>
              <a
                href="https://github.com/salmenkhelifi1"
                target="_blank"
                rel="noreferrer"
                className="cta-button cta-secondary"
              >
                <ArrowRight className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-sm text-[var(--text-muted)] md:flex-row md:items-center md:justify-between">
          <p>© 2026 Salmen Khelifi</p>
          <a href="mailto:contact@khelifi-salmen.com" className="footer-link">
            contact@khelifi-salmen.com
          </a>
        </div>
      </footer>
    </>
  );
}
