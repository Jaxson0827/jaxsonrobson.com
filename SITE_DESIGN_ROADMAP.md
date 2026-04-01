# Final Site Design Roadmap

## Objective

Define a premium, cohesive, and memorable personal brand site that feels intentional through typography, spacing, and motion discipline, then deliver it in manageable phases we can implement incrementally.

## End-State Product Vision

The finished site should feel like a modern product experience rather than a standard portfolio: calm confidence, crisp hierarchy, controlled pacing, and one signature interaction that makes the brand memorable.

## Visual Personality Rules

This section defines the design voice so future implementation stays coherent as features evolve.

### Typography Personality

- Technical-editorial tone: clear, structured, and high signal-to-noise.
- Product-company restraint: strong hierarchy without decorative excess.
- Headings should feel decisive; body text should feel calm and readable.

### Layout Personality

- Grid-dominant structure for predictability and professionalism.
- Controlled asymmetry only where it creates emphasis, never for novelty.
- Wide margins and intentional whitespace to preserve premium breathing room.

### Interaction Personality

- Precise and restrained movement with a mechanical confidence.
- No playful, bouncy, or exaggerated interaction language.
- Motion should reinforce clarity and hierarchy, not draw attention to itself.

### Core Feel

- Confident, controlled, intentional motion.
- Premium but restrained visual language.
- Strong systems-thinking personality in layout and interactions.
- "Expensive" feel from polish and consistency, not visual noise.

### Experience Principles

- 70% typography and layout quality.
- 20% timing/motion choreography.
- 10% special interaction.
- Every motion event must have a purpose: orient, prioritize, or reward.

## Design System Foundation (Single Source of Truth)

This becomes our implementation contract so all sections feel part of one system.

### 1) Typography System

- Define a display style for hero/section titles and a body style for narrative/readability.
- Enforce strict type scale (example: display, h1, h2, h3, body, small, meta).
- Standardize line-height and max line width for reading comfort.
- Set clear text emphasis rules (weight, tracking, color shift) to avoid ad hoc styling.

### 2) Spacing and Layout Rhythm

- Define spacing tokens (example rhythm: 4, 8, 12, 16, 24, 32, 48, 64, 96).
- Use consistent vertical rhythm between all sections.
- Standardize card padding, content gutters, and max content widths.
- Use asymmetry intentionally, not randomly (hero and feature blocks can break grid once by design).

### 3) Color and Surface System

- Establish one primary neutral base and controlled accent usage.
- Restrict accent usage to: active nav state, key links, primary CTA, data highlights.
- Define surface elevation levels (base, raised card, emphasized panel).
- Define border and shadow behavior per elevation level.

### 4) Motion Tokens

- Durations: fast (140-180ms), medium (240-320ms), reveal (500-900ms).
- Easings: one standard interaction curve and one reveal curve.
- Translate distances: subtle y-offsets for reveals (8-32px depending on content weight).
- Stagger intervals: small (60-90ms), medium (100-140ms).
- Reduced-motion behavior defined globally.

## Motion Guardrails

Hard limits to prevent animation creep and preserve a premium feel:

- Max single animation duration: `1.1s`
- Max stagger interval: `0.14s`
- Max translate distance: `48px`
- Max simultaneous animation groups on-screen: `3`
- Default posture: subtle first, escalate only with clear UX purpose.

Exception policy:

- Any guardrail exception must have explicit rationale.
- Signature interaction may exceed subtlety, but must remain performant and readable.

## Motion Architecture (How the Site Moves)

### A) Hero Entrance Choreography

Sequence on first load:
1. Background/ambient layer settles in.
2. Hero title reveals (mask/clip-based if feasible).
3. Supporting copy fades/slides in slightly later.
4. CTA row arrives last with restrained confidence.

Outcome: immediate perception of craftsmanship and intent.

### B) Scroll Choreography by Section

Pattern for each major section:
1. Kicker or section label appears.
2. Section heading appears.
3. Body copy appears.
4. Cards/stats/articles stagger in.

Outcome: cleaner information hierarchy and smoother cognitive flow.

### C) Micro Interactions

- Cards: subtle lift, slightly stronger shadow/border emphasis, tiny media scale.
- Buttons: background and border transition, optional icon nudge, no aggressive bounce.
- Nav links: understated active/hover transitions.
- Focus states remain clear and accessible.

Outcome: tactile quality and premium polish.

### D) Smooth Scroll Layer (Optional Enhancement Gate)

- Add only if performance remains excellent after core motion.
- Tune inertia to feel controlled, not floaty.
- Must not compromise accessibility, input responsiveness, or route transitions.

Outcome: subtle luxury feel without distracting behavior.

## Signature Interaction (Primary Memorability Feature)

Chosen direction: **Project cards connected by subtle system lines**.

### Interaction Intent

Make the personal brand's "systems thinker" identity visible through interaction design, not just text.

### Interaction Behavior

- On section reveal, faint connector lines animate into place between project cards.
- On card hover/focus, related connectors brighten slightly and neighboring cards receive subtle emphasis.
- On mobile, connectors simplify to avoid clutter and preserve performance.

### Visual Constraints

- Keep lines low-contrast by default.
- Avoid busy motion; connectors should support content, not steal attention.
- Maintain readable card hierarchy at all times.

## Experience Peak Moment

The **project/execution section** is the intentional emotional and visual peak of the homepage.

- This is where the connector-line signature interaction should be most expressive.
- Surrounding sections must remain calmer so the peak retains contrast and impact.
- Timing, hover response, and reveal sequencing should prioritize this section as the memorable moment.

## Performance Budget

Define targets early to protect premium perception while allowing iterative implementation.

### Targets

- LCP: `<= 2.5s`
- CLS: `<= 0.05`
- Motion smoothness: near `60fps` during key reveal/interaction moments
- Animation implementation: avoid layout-thrashing patterns; prefer transform/opacity

### Enforcement Strategy

- Phases 0-4: soft enforcement with continuous monitoring.
- Phase 5: hard gate before final polish sign-off.
- Any budget regressions in later phases block final completion until resolved.

## Information Architecture (Final Content Shape)

## Homepage (`/`)

- Hero: identity, positioning statement, primary CTA.
- Focus/Capabilities: concise strengths mapped to operational outcomes.
- Selected Work/Execution Proof: 3-6 strongest outcome-driven cards.
- About/Operating Philosophy: short narrative with principles.
- Strategy/Thinking: latest articles or insights.
- Contact CTA: clear, low-friction next step.

## Secondary Pages

- About: deeper personal and operating principles.
- Strategy: writing and analysis archive with strong readability.
- Resume: measurable execution history and outcomes.
- Intellectual Capital: durable frameworks/playbooks.
- Contact: simple conversion-focused contact path.

## Phased Delivery Plan

Each phase should be mergeable and testable on its own.

### Phase 0: Cleanup and Baseline Stabilization

- Remove `home-2` route/components/styles/nav/sitemap references.
- Ensure clean routing and no dead links.
- Confirm existing homepage remains stable.

**Exit criteria**
- Zero `home-2`/`home2` references.
- Lint passes.
- No visual regressions on core pages.

### Phase 1: Design Tokens and System Hardening

- Introduce/refine typography, spacing, color, surface, and motion tokens.
- Normalize inconsistent component spacing and heading styles.
- Establish shared utility classes/component patterns for consistent section structure.

**Exit criteria**
- Token system documented and applied to homepage core sections.
- Consistent type and spacing rhythm across primary pages.

### Phase 2: Hero + Navigation Premium Pass

- Implement hero entrance choreography.
- Improve nav transitions and active-state clarity.
- Refine CTA hierarchy and button interaction feel.

**Exit criteria**
- Hero load sequence is cohesive and performant.
- Navigation feels polished on desktop/mobile.

### Phase 3: Scroll Choreography and Section Reveals

- Add section-level reveal sequencing with staggered content.
- Apply restrained image/card reveal patterns where relevant.
- Ensure reduced-motion parity for all animated content.

**Exit criteria**
- Scroll progression feels guided and intentional.
- Motion remains smooth and accessible.

### Phase 4: Signature Interaction Implementation

- Build project-card connector system interaction.
- Add hover/focus relationship states.
- Tune for readability, performance, and mobile simplification.

**Exit criteria**
- Signature interaction is memorable, understandable, and not distracting.
- No interaction jank or layout instability.

### Phase 5: Performance and Quality Polish

- Audit animation cost and paint/layout hotspots.
- Tighten shadow, border, and transition consistency.
- Refine loading behavior, image handling, and route transition smoothness.

**Exit criteria**
- Excellent performance on target devices.
- Visual and interaction consistency across all primary views.

### Phase 6: Content and Conversion Optimization

- Refine copy for clarity, brevity, and outcome emphasis.
- Strengthen CTA language and placement.
- Ensure each section answers a clear user question.

**Exit criteria**
- Homepage narrative is coherent and persuasive.
- Contact pathway is obvious and frictionless.

## Execution Checklist With Estimates

Use this as the operational tracker while we build.

### Phase-by-Phase Effort (T-Shirt + Time Range)

- **Phase 0** - `Small` (0.5-1 day)
- **Phase 1** - `Medium` (1-2 days)
- **Phase 2** - `Medium` (1-2 days)
- **Phase 3** - `Medium/Large` (2-3 days)
- **Phase 4** - `Large` (2-4 days)
- **Phase 5** - `Medium` (1-2 days)
- **Phase 6** - `Small/Medium` (0.5-1.5 days)

### Phase 0 Checklist: Cleanup and Baseline Stabilization

- [ ] Delete `home-2` route and `home2` components.
- [ ] Remove `Home 2` from nav and sitemap.
- [ ] Remove all `.home2*` CSS and related keyframes/reduced-motion rules.
- [ ] Validate no `home-2`/`home2` references remain.
- [ ] Run lint and quick manual routing pass.

**Dependencies:** none  
**Deliverable:** clean baseline with one homepage path (`/`) and no dead Home 2 references.

### Phase 1 Checklist: Design Tokens and System Hardening

- [ ] Lock typography scale and hierarchy classes.
- [ ] Lock spacing token rhythm and normalize section spacing.
- [ ] Standardize color/surface/elevation usage.
- [ ] Define reusable motion tokens (duration, easing, offsets, stagger).
- [ ] Apply token system to homepage core sections first.
- [ ] Validate implementation against Visual Personality Rules.

**Dependencies:** Phase 0 complete  
**Deliverable:** consistent visual and motion primitives used across key pages.

### Phase 2 Checklist: Hero + Navigation Premium Pass

- [ ] Implement hero entrance choreography (title, subcopy, CTA sequence).
- [ ] Refine nav active/hover/focus transitions.
- [ ] Tighten CTA hierarchy and button micro-interactions.
- [ ] Validate mobile header/menu behavior and visual polish.
- [ ] Verify all timings/distances conform to Motion Guardrails.

**Dependencies:** Phase 1 tokens available  
**Deliverable:** high-impact first impression and polished primary navigation.

### Phase 3 Checklist: Scroll Choreography and Section Reveals

- [ ] Add section-level reveal sequencing (kicker -> heading -> body -> cards).
- [ ] Implement stagger patterns for lists/cards where appropriate.
- [ ] Add restrained media/image reveal behavior on key sections.
- [ ] Ensure reduced-motion equivalents for every animated pattern.
- [ ] Verify stagger and translate values remain within Motion Guardrails.

**Dependencies:** Phase 2 baseline interactions complete  
**Deliverable:** intentional narrative flow while scrolling.

### Phase 4 Checklist: Signature Interaction Implementation

- [ ] Implement connector-line layer for project cards.
- [ ] Animate line entry subtly on section reveal.
- [ ] Add hover/focus relationship highlighting for connected cards.
- [ ] Add simplified mobile behavior and responsiveness rules.
- [ ] Tune contrast and timing so interaction supports content, not competes with it.
- [ ] Confirm project/execution area reads as the Experience Peak Moment.
- [ ] Keep interaction within Motion Guardrails unless explicitly justified.

**Dependencies:** Phase 3 section architecture in place  
**Deliverable:** memorable "systems thinking" interaction that reinforces brand.

### Phase 5 Checklist: Performance and Quality Polish

- [ ] Audit animation performance and smoothness.
- [ ] Reduce expensive effects and standardize transitions/shadows/borders.
- [ ] Verify route transitions and media loading behavior.
- [ ] Conduct desktop/mobile manual QA sweep.
- [ ] Enforce hard Performance Budget gates before completion.

**Dependencies:** Phases 2-4 complete  
**Deliverable:** premium feel with no jank and consistent quality.

### Phase 6 Checklist: Content and Conversion Optimization

- [ ] Tighten copy for clarity and outcome-first language.
- [ ] Improve CTA wording and placement decisions.
- [ ] Ensure each section answers a user intent question.
- [ ] Final pass on trust cues and contact conversion path.
- [ ] Final QA check: Experience Peak Moment is clear and not diluted.

**Dependencies:** visual/interaction baseline complete  
**Deliverable:** site that looks premium and converts attention into conversations.

## Phase Start Template (Reusable)

Before starting any phase, fill this in:

- **Phase:** (example: Phase 3)
- **Goal for this slice:** (one sentence)
- **Files expected to change:** (explicit path list)
- **Risks:** (performance, accessibility, complexity)
- **Definition of done:** (copy from phase exit criteria + any extra acceptance checks)
- **Validation plan:** (`next lint`, manual route checks, interaction checks, reduced-motion check)

## Suggested Immediate Next Steps

1. Execute Phase 0 fully (deletion cleanup).
2. Run lint and reference scan, then checkpoint.
3. Start Phase 1 by codifying tokens before any new animation work.

## Implementation Rules to Keep Quality High

- No new animation unless it has a clear UX purpose.
- Reuse motion tokens; do not hardcode one-off timings.
- Prefer subtle over dramatic in all hover/reveal behavior.
- Keep accessibility first: keyboard, focus, reduced motion, contrast.
- Ship in small slices; validate each phase before proceeding.

## Working Cadence for Incremental Execution

For each phase:
1. Define exact files/components touched.
2. Implement smallest complete slice.
3. Lint/test and do a manual UX pass.
4. Capture what changed and what remains.
5. Move to next phase only when exit criteria are met.

## Reference Relationship Between Documents

- Deletion plan: `[c:/Users/hales/.cursor/plans/remove_home_2_surface_479de698.plan.md](c:/Users/hales/.cursor/plans/remove_home_2_surface_479de698.plan.md)`
- Final design roadmap: `[SITE_DESIGN_ROADMAP.md](SITE_DESIGN_ROADMAP.md)`

Use the deletion plan to complete cleanup first, then follow this roadmap phase-by-phase for the premium rebuild.
