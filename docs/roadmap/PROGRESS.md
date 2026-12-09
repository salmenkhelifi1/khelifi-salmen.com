# Progress

This file is the high-level progress board for the Salmen website repo.

## Shipped / Landed In Repo

- the static site was audited
- the homepage was rebuilt into the Next.js App Router surface
- project detail pages were added in the Next.js app
- icons were ported to `lucide-react`
- images were copied into the Next.js public folder
- the active app build succeeds

### Operating-system foundations

- founder/operator operating-system hub added under `docs/project/`
- portfolio roadmap layer added under `docs/roadmap/`
- shared portfolio glossary added under `docs/portfolio/`
- decisions index added under `docs/decisions/`
- root `AGENTS.md` now points to the operating-system hub

## In Progress

- homepage/portfolio quality cleanup after the major redesign pass
- continued alignment between premium visual direction and fast clarity

## Needs Verification

- diagnostics cleanliness is still partially blocked by missing LSP support in this environment
- lint is not yet fully clean because of `next/no-img-element` warnings for Stitch galleries
- manual browser QA should remain part of the verification story
- deployment/public-surface authority still needs clearer documentation

## Open Risks

### 1. Two-surface confusion

The root static site and the active Next.js app can easily cause edits to land in the wrong place.

### 2. Verification is light

There are no automated tests. Quality depends on lint, build, and manual review.

### 3. Conversion drift

The portfolio can easily become more decorative than persuasive if changes prioritize style over clarity.

## How To Update This File

- move landed work into **Shipped / Landed In Repo**
- keep active cleanup or redesign threads in **In Progress**
- keep unresolved checks in **Needs Verification**
- keep durable uncertainty in **Open Risks**
