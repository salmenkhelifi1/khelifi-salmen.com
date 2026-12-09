# Modern Portfolio Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the `nextjs-portfolio` homepage into a shorter, simpler, more modern dark portfolio that balances hiring and client conversion.

**Architecture:** Keep the current App Router shape, but simplify the existing single-page homepage experience by restructuring `home-content.tsx`, trimming sections, and refining global styling in `globals.css`. Reuse the existing project detail pages and current asset pipeline instead of introducing a new UI library.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, custom global CSS, lucide-react, Cal.com embed.

## File Map

- `nextjs-portfolio/src/app/home-content.tsx` — homepage structure, copy, section order, CTAs, featured project selection, services, trust block, booking CTA.
- `nextjs-portfolio/src/app/globals.css` — global visual adjustments, hero/card/nav styling, reduced glow, softer motion, spacing refinements, existing class cleanup.
- `nextjs-portfolio/src/app/page.tsx` — should likely remain unchanged unless the homepage import shape changes.
- `nextjs-portfolio/public/images/**` — only touch if existing featured-project imagery is missing or low quality.
- `docs/superpowers/specs/2026-05-16-modern-portfolio-design.md` — approved design source of truth.

## Constraints

- Do not add a new component library.
- Do not expand the homepage with more sections than it has now.
- Prefer simplifying the current homepage over rewriting the entire app structure.
- Preserve the existing dark theme, but reduce decorative noise.
- Keep the Cal.com booking path working.
- Homepage must stay effective for both hiring and client acquisition.

## Verification Strategy

Because this repo does not currently have automated app tests, verify using:

- `npm run lint` in `nextjs-portfolio/`
- `npm run build` in `nextjs-portfolio/`
- manual browser QA on desktop + narrow/mobile width in local dev
- confirm reduced-motion behavior is still respected

## Implementation Tasks

### Phase 1 — Lock homepage content strategy

- [ ] Re-read `docs/superpowers/specs/2026-05-16-modern-portfolio-design.md` before editing.
- [ ] Identify the 3 homepage projects to feature from the current portfolio.
- [ ] Write the replacement hero headline, short intro, and CTA labels in a scratch note or directly in code comments before markup edits.
- [ ] Decide the exact service labels/descriptions, keeping each to one short line.
- [ ] Decide the trust/proof content format: short paragraph only, or paragraph plus 2–3 compact highlights.

### Phase 2 — Restructure the homepage markup

- [ ] Open `nextjs-portfolio/src/app/home-content.tsx` and map the existing section order: nav, hero, marquee, work, services, about, booking, footer.
- [ ] Remove or compress homepage sections that do not fit the approved short-form direction.
- [ ] Rewrite the hero markup so it leads with name, one strong headline, one short intro, and the two main CTAs.
- [ ] Ensure the secondary hero CTA points to booking/contact rather than a weaker internal section.
- [ ] Replace the current work section with a tighter featured-projects layout that shows only 3 projects.
- [ ] Shorten project card copy to outcome-focused blurbs.
- [ ] Simplify the services section into a compact 3-item block.
- [ ] Replace the long about section with a shorter trust/proof section.
- [ ] Keep a clear final contact or booking CTA section near the bottom.
- [ ] Simplify the footer if it repeats too much information already shown above.

### Phase 3 — Refine visuals and motion

- [ ] Open `nextjs-portfolio/src/app/globals.css` and identify classes tied to heavy glow, blob effects, marquee motion, and dense card styling.
- [ ] Reduce background glow intensity while preserving the dark premium feel.
- [ ] Tone down or remove decorative effects that compete with the new shorter content structure.
- [ ] Increase whitespace and section breathing room where needed.
- [ ] Adjust typography scale so headings feel stronger and body copy feels cleaner.
- [ ] Simplify navbar styling to better match the calmer direction.
- [ ] Refine project and CTA card styling for a cleaner, more uniform appearance.
- [ ] Ensure any retained motion is subtle and purposeful.
- [ ] Verify `prefers-reduced-motion` behavior still disables or softens motion appropriately.

### Phase 4 — Content and interaction polish

- [ ] Check all primary CTAs for clarity: `View Projects`, `Book a Call`, email, LinkedIn, or other final actions.
- [ ] Make sure section IDs and anchor links still work after restructuring.
- [ ] Verify featured project links still point to the correct project detail pages.
- [ ] Confirm the Cal.com popup logic still works from the chosen CTA entry points.
- [ ] Remove leftover copy or classes from deleted sections so the file is not carrying dead UI.

### Phase 5 — Verification

- [ ] Run `npm run lint` in `nextjs-portfolio/`.
- [ ] Fix any lint issues caused by the redesign.
- [ ] Run `npm run build` in `nextjs-portfolio/`.
- [ ] Fix any build or type issues caused by the redesign.
- [ ] Run the local site and visually review the homepage at desktop width.
- [ ] Visually review the homepage at mobile/narrow width.
- [ ] Check that the homepage now feels shorter, cleaner, and easier to scan than before.

## Definition of Done

- Homepage follows the approved five-part structure.
- Hero is shorter and clearer.
- Only 3 projects are featured on the homepage.
- Services and trust sections are compact.
- Decorative effects no longer overpower the content.
- Lint passes.
- Build passes.
- Manual visual QA passes on desktop and mobile.

## Notes for the Implementer

- Prefer editing in place instead of introducing unnecessary abstraction during the redesign.
- If `home-content.tsx` becomes easier to reason about by extracting small presentational constants or arrays, that is acceptable, but do not turn this into a full architecture rewrite.
- The current homepage is already animation-heavy; treat simplification as a feature, not a compromise.
