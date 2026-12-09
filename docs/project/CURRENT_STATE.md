# Current State

This is the concise founder/operator snapshot of the Salmen website repo as it exists today.

## What This Repo Is For

This repo powers Salmen Khelifi's personal website and portfolio.

Its job is to help a visitor understand, within a very short time:

- who Salmen is,
- what kind of work he does,
- what his best projects are,
- and how to contact or book him.

It is both:

1. a **portfolio for hiring**, and
2. a **services/conversion website** for inbound clients.

## Current Repo Shape

This repo contains **two site surfaces**:

### 1. Legacy static site at the root

The root still contains:

- `index.html`
- `css/`
- `js/`
- `images/`
- project detail HTML files like `project-chaktech.html`

This is the older static version.

### 2. Active Next.js app in `nextjs-portfolio/`

This is the actively developed portfolio surface.

It uses:

- Next.js 16
- React 19
- TypeScript strict mode
- Tailwind v4
- lucide-react
- Cal.com embed

The active homepage logic lives primarily in:

- `nextjs-portfolio/src/app/home-content.tsx`

## Current Content Shape

The portfolio currently presents Salmen as a:

- full-stack developer,
- mobile developer,
- automation builder,
- and product/design-oriented operator.

It includes project pages for:

- Chaktech
- Grammarai
- Adaptifit
- N8N
- Rentiora
- Stitch projects
- mobile work

Important clarification:

**Chaktech is a showcased portfolio project inside this repo, not the actual Chaktech workspace codebase.**

## Recent Direction Already Chosen

The repo already contains an approved homepage redesign direction:

- shorter
- cleaner
- more premium
- dark-mode first
- easier to scan quickly
- better for both hiring and client conversion

That direction is documented in:

- `docs/superpowers/specs/2026-05-16-modern-portfolio-design.md`
- `docs/superpowers/plans/2026-05-16-modern-portfolio-homepage.md`

## Current Progress Snapshot

From the active task tracking:

- the static site was audited
- the homepage was rebuilt in Next.js App Router
- project detail pages were created in Next.js
- icons and media were ported
- build succeeds

Still explicitly open in the repo tracking:

- diagnostics clean is not fully confirmed because LSP is unavailable in this environment
- lint is not fully clean because of `next/no-img-element` warnings for Stitch galleries

## Current Verification Model

There are no automated tests.

The practical verification path is:

- `npm run lint` inside `nextjs-portfolio/`
- `npm run build` inside `nextjs-portfolio/`
- manual browser QA

## Current Deployment Shape

The repo has GitHub Pages workflow support for the root static surface.

There is **not yet a clear equivalent automated deployment path for the Next.js portfolio app** documented here.

That makes one of the major repo questions:

> which public surface is the true production authority right now: the root static site, the Next.js app, or a transition between them?

## Main Open Risks / Questions

1. **Surface authority ambiguity** — the repo still carries both the legacy static site and the active Next.js app.
2. **Verification debt** — build passes, but lint still has known warnings and there is no automated test layer.
3. **Deployment clarity** — the static root has workflow support, but the active Next.js surface does not yet have equally clear production deployment truth inside the repo docs.
4. **Portfolio conversion discipline** — the site needs to stay focused on fast clarity and conversion instead of drifting back into noise.

## What This Repo Needs Operationally

The repo already had feature specs and task tracking.

What it was missing was a cleaner operating layer that explains:

- what the real app is,
- what the site is trying to achieve,
- what is already done,
- what is next,
- and how to resume work without rediscovering repo structure.

That is what the new `docs/project/` and `docs/roadmap/` layer is for.
