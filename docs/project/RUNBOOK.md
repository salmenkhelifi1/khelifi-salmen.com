# Runbook

This is the lightweight operating runbook for the Salmen website repo.

It is meant to keep portfolio work, repo memory, and follow-up decisions coherent over time.

## Session Start Routine

1. Open [`OPERATING_SYSTEM.md`](./OPERATING_SYSTEM.md).
2. Read [`../../tasks/todo.md`](../../tasks/todo.md).
3. Check [`../roadmap/PROGRESS.md`](../roadmap/PROGRESS.md).
4. Confirm whether the change belongs to the root static site or the `nextjs-portfolio/` app.

## Before Editing

Answer these questions:

1. Am I changing the active Next.js portfolio or the old static site?
2. Is this a positioning/conversion change or an implementation change?
3. Does the homepage spec already describe the desired direction?
4. Will this change affect progress, backlog, or milestones?

## After Meaningful Progress

Update the smallest set of files needed:

1. `../../tasks/todo.md`
2. `../roadmap/PROGRESS.md`
3. `../roadmap/BACKLOG.md`
4. `../decisions/INDEX.md` if a durable decision was made

## Website Quality Review Checklist

When working on the active app, verify:

- the homepage still passes the 20–30 second clarity test
- featured work is easy to scan
- the contact / booking path is obvious
- the visual tone stays premium and restrained instead of noisy
- mobile and desktop both feel intentional

## Technical Verification Checklist

Inside `nextjs-portfolio/`:

- `npm run lint`
- `npm run build`
- manual browser QA

Because this repo does not currently have automated tests, be explicit about what remains manual.

## Backlog Hygiene Rule

- Immediate cleanup items stay near the top.
- Conversion/portfolio improvements that matter soon stay in the middle.
- nice-to-have embellishments stay at the bottom.

Do not let decorative ideas outrank clarity, trust, and conversion.
