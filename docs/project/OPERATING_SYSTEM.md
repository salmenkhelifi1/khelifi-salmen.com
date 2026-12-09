# Salmen Website Operating System

This is the founder/operator entry point for the `khelifi-salmen.com` repo.

Use this file when you want the shortest path to understanding:

- what this website is for,
- which surface is actually active,
- what is already done,
- what still needs cleanup,
- and what to open next time.

## Start Here

1. [`CURRENT_STATE.md`](./CURRENT_STATE.md) — what the site is, how the repo is shaped today, and the main open risks.
2. [`../roadmap/PORTFOLIO_ROADMAP.md`](../roadmap/PORTFOLIO_ROADMAP.md) — the current Now / Next / Later direction.
3. [`../roadmap/PROGRESS.md`](../roadmap/PROGRESS.md) — what is already landed and what still needs verification.
4. [`../roadmap/BACKLOG.md`](../roadmap/BACKLOG.md) — prioritized follow-up work.
5. [`../roadmap/MILESTONES.md`](../roadmap/MILESTONES.md) — major quality and portfolio-conversion checkpoints.

## Core Portfolio References

- [`../portfolio/GLOSSARY.md`](../portfolio/GLOSSARY.md) — shared vocabulary for the portfolio and its repo surfaces.
- [`../../tasks/todo.md`](../../tasks/todo.md) — active migration/conversion status.
- [`../superpowers/specs/2026-05-16-modern-portfolio-design.md`](../superpowers/specs/2026-05-16-modern-portfolio-design.md) — approved homepage redesign direction.
- [`../superpowers/plans/2026-05-16-modern-portfolio-homepage.md`](../superpowers/plans/2026-05-16-modern-portfolio-homepage.md) — execution plan for the homepage redesign.

## Core Technical References

- [`../../AGENTS.md`](../../AGENTS.md) — repo layout and development rules.
- [`../../tasks/todo.md`](../../tasks/todo.md) — active implementation history and remaining cleanup notes.
- `../../nextjs-portfolio/package.json` — active app runtime and scripts.
- `../../index.html` — legacy static site still living at the repo root.

## Most Important Repo Truth

This repo has **two website surfaces**:

1. the **legacy static site** at the repo root,
2. the **active Next.js portfolio app** in `nextjs-portfolio/`.

If you forget that, you will edit the wrong thing.

## How To Use This Operating System

### If you are starting cold

Open:

1. `CURRENT_STATE.md`
2. `../roadmap/PORTFOLIO_ROADMAP.md`
3. `../roadmap/PROGRESS.md`

That gives you:

1. what the site is trying to achieve,
2. where the real app lives,
3. what is already done,
4. what still needs work.

### If you are editing the portfolio itself

Open:

1. `../../AGENTS.md`
2. `../../tasks/todo.md`
3. the spec/plan under `../superpowers/`
4. files inside `../../nextjs-portfolio/src/app/`

### If you are evaluating positioning or conversion

Open:

1. `CURRENT_STATE.md`
2. `../roadmap/PORTFOLIO_ROADMAP.md`
3. `../roadmap/BACKLOG.md`
4. `../portfolio/GLOSSARY.md`

## Maintenance Rules

- **Persistent operating truth** lives in `docs/project/`, `docs/roadmap/`, `docs/portfolio/`, and `docs/decisions/`.
- **Execution truth** lives in `tasks/todo.md` and feature plans/specs.
- **Repo layout truth** lives in `AGENTS.md`.
- **Implementation truth** lives in `nextjs-portfolio/` unless you intentionally mean the legacy static site.

Do not leave long-term portfolio strategy or repo-memory only inside `tasks/todo.md`.

## Update Checklist After Meaningful Changes

After important work lands, update the smallest set of files needed:

1. `../../tasks/todo.md` — if the active work state changed.
2. `../roadmap/PROGRESS.md` — if something moved from planned to landed or verified.
3. `../roadmap/BACKLOG.md` — if priorities changed.
4. `../decisions/INDEX.md` — if a durable repo/portfolio decision was made.
5. `CURRENT_STATE.md` — if the active surface or major positioning changed.
