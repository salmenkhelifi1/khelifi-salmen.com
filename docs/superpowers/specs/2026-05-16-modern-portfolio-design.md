# Modern Portfolio Redesign Spec

Date: 2026-05-16
Project: `nextjs-portfolio`
Status: Approved direction, pre-implementation spec

## Goal

Redesign the homepage into a short, simple, modern portfolio that helps Salmen both get hired and attract clients.

The new homepage should feel calmer, cleaner, and more premium than the current version. It should reduce visual noise, shorten the page, and make the strongest work easier to scan quickly.

## Primary Outcome

In the first 20–30 seconds, a visitor should understand:

- who Salmen is
- what kind of work he does
- what his strongest projects are
- how to contact or book him

## Target Direction

### Positioning

Balanced portfolio and services site.

The homepage must support both:

- hiring interest from recruiters or teams
- inbound interest from potential clients

### Tone

- modern
- dark
- simple
- premium
- concise

Not flashy, crowded, or overly experimental.

## Homepage Structure

### 1. Hero

Purpose: establish identity and value immediately.

Content:

- Salmen’s name
- one strong headline
- a short 1–2 line intro
- two clear CTAs:
  - `View Projects`
  - `Book a Call`

Requirements:

- shorter than the current hero
- cleaner visual hierarchy
- less decorative clutter

### 2. Featured Projects

Purpose: prove quality quickly.

Content:

- only 3 featured projects on the homepage
- each card should include:
  - visual thumbnail
  - project title
  - short outcome-focused description
  - tech tags or stack labels

Requirements:

- cards should be easy to scan
- project descriptions should be shorter than current long-form sections
- emphasis should be on quality over quantity

### 3. Services

Purpose: make client-facing value clear without turning the homepage into a long agency page.

Content:

- Automation
- Web & Mobile
- Product Design / UX

Requirements:

- compact layout
- one short line per service area at most

### 4. About / Proof

Purpose: add trust without a long biography.

Content:

- short paragraph only
- optional highlights, metrics, or trust signals

Requirements:

- must stay concise
- should support credibility, not dominate the page

### 5. Final Contact CTA

Purpose: create a clear next step.

Content:

- short closing statement
- book call, email, and/or LinkedIn path

Requirements:

- simple and obvious
- stronger conversion focus than the current ending

## Visual Rules

### Keep

- dark overall theme
- modern feel
- strong typography

### Change

- reduce glow intensity
- reduce motion quantity
- increase whitespace
- simplify the navbar
- make cards cleaner and more uniform
- rely on subtle animation only

### Motion Guidance

- keep motion purposeful and soft
- avoid heavy layered effects competing with content
- preserve reduced-motion friendliness

## Content Rules

- homepage copy must stay short
- remove or compress sections that make the page feel long
- focus on outcomes and clarity, not explanation density
- strongest projects should be the main proof element

## Current-Site Constraints

Based on the current implementation:

- active surface is `nextjs-portfolio/`
- homepage is driven primarily by `src/app/home-content.tsx`
- shared styling lives largely in `src/app/globals.css`
- current homepage is content-heavy and visually busy
- current design already includes animation, blobs, parallax, and multiple dense sections

This redesign should simplify rather than expand.

## Non-Goals

- no full rebrand
- no complex 3D or heavy animation system
- no homepage expansion with more sections
- no attempt to showcase every project equally on the homepage

## Success Criteria

- homepage becomes shorter and easier to scan
- visual style feels more modern and premium
- first screen communicates identity and value clearly
- featured work stands out more than decorative effects
- page supports both hiring and client conversion paths

## Likely Implementation Surface

- `nextjs-portfolio/src/app/home-content.tsx`
- `nextjs-portfolio/src/app/globals.css`
- possibly small supporting updates to images/copy if needed

## Open Decisions For Implementation

- which exact 3 projects should be featured
- final headline and short intro copy
- whether proof uses metrics, client logos, or simple highlights
- whether the nav remains single-page anchor based or becomes even more minimal
