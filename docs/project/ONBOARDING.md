# Onboarding

This file is for the next person or session that opens the Salmen website repo and needs to get oriented quickly.

## What You Must Understand First

Before touching code, know this:

**The active portfolio lives in `nextjs-portfolio/`, but the repo root still contains the older static site.**

That is the most important repo fact.

## 10-Minute Read Order

1. [`OPERATING_SYSTEM.md`](./OPERATING_SYSTEM.md)
2. [`CURRENT_STATE.md`](./CURRENT_STATE.md)
3. [`../roadmap/PORTFOLIO_ROADMAP.md`](../roadmap/PORTFOLIO_ROADMAP.md)
4. [`../roadmap/PROGRESS.md`](../roadmap/PROGRESS.md)
5. [`../../AGENTS.md`](../../AGENTS.md)
6. [`../../tasks/todo.md`](../../tasks/todo.md)

## If You Are Making Website Changes

Open these next:

1. `../../nextjs-portfolio/src/app/home-content.tsx`
2. `../../nextjs-portfolio/src/app/globals.css`
3. the relevant `project-*/page.tsx`

## If You Are Reviewing Portfolio Strategy

Open:

1. `CURRENT_STATE.md`
2. `../roadmap/PORTFOLIO_ROADMAP.md`
3. `../roadmap/BACKLOG.md`
4. `../portfolio/GLOSSARY.md`

## If You Are Resuming the Homepage Redesign Thread

Open:

1. `../../tasks/todo.md`
2. `../superpowers/specs/2026-05-16-modern-portfolio-design.md`
3. `../superpowers/plans/2026-05-16-modern-portfolio-homepage.md`

## Mental Model

Think of this repo as three layers:

1. **Legacy presentation layer** — static root site
2. **Active implementation layer** — `nextjs-portfolio/`
3. **Planning/memory layer** — `docs/` + `tasks/`

## After You Change Something

At minimum, update:

- `tasks/todo.md` if active work status changed
- `docs/roadmap/PROGRESS.md` if something meaningful landed
- `docs/roadmap/BACKLOG.md` if priorities changed

## If You Only Open One File Next Time

Open [`OPERATING_SYSTEM.md`](./OPERATING_SYSTEM.md).
