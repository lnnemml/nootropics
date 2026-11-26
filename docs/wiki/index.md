# Wiki Index

Content-oriented catalog of everything in `docs/wiki/`. Updated on every
ingest/edit. Read this first when answering a question or starting a new
session — drill into specific pages from here rather than scanning the
whole wiki.

## Product knowledge

- [`product/overview.md`](./product/overview.md) — what NeuroDrive is, big
  idea, positioning anchor, UMP/UMS, discovery story
- [`product/avatar.md`](./product/avatar.md) — buyer demographics,
  psychographics, emotional journey, voice-of-customer phrases
- [`product/beliefs-and-objections.md`](./product/beliefs-and-objections.md)
  — belief chain required to buy, objection → response map, hard
  constraints
- [`product/brand-hierarchy.md`](./product/brand-hierarchy.md) — **NORA
  (platform) vs. NeuroDrive (product) — check before writing any copy**

## Marketing knowledge

- [`marketing/messaging-angles.md`](./marketing/messaging-angles.md) —
  angle families, validated headlines, sales-page structure, **DR landing page
  `/go` structure and approved headline**
- [`marketing/competitive-landscape.md`](./marketing/competitive-landscape.md)
  — product-level competitors (Modafinil, Alpha Brain, Thesis, etc.) vs.
  platform-level competitors (Nootropics Depot, Umbrella Labs)
- [`marketing/home-page-copy-v1.md`](./marketing/home-page-copy-v1.md) —
  *(superseded by v2 — wrote at the NeuroDrive level, wrong for the home
  page)*
- [`marketing/home-page-copy-v2.md`](./marketing/home-page-copy-v2.md) —
  *(superseded by v3)*
- [`marketing/home-page-copy-v3.md`](./marketing/home-page-copy-v3.md) —
  *(superseded by v4)*
- [`marketing/home-page-copy-v4.md`](./marketing/home-page-copy-v4.md) —
  *(superseded by v5 — section order, new eyebrow/H1, citation footnote, closing CTA)*
- [`marketing/home-page-copy-v5.md`](./marketing/home-page-copy-v5.md) —
  **current home/mission copy** — ReleaseCatalog-first order, citation footnote, closing CTA
- [`marketing/sales-strategy-launch.md`](./marketing/sales-strategy-launch.md) —
  **launch salesmaxxing playbook** — pre-launch hype, paid traffic channels, referral
  activation, email sequences, budget allocation, conversion optimization

## Architecture knowledge

- [`architecture/tech-stack.md`](./architecture/tech-stack.md) — stack
  choices with reasoning and rejected alternatives
- [`architecture/folder-structure.md`](./architecture/folder-structure.md)
  — route groups, `src/lib` layout, `/go` DR landing page structure,
  `src/lib/analytics/` utilities
- [`architecture/data-model.md`](./architecture/data-model.md) — Phase 2
  DB schema sketch, open questions
- [`architecture/platform-vs-product.md`](./architecture/platform-vs-product.md)
  — scope-discipline rule (read before starting any new phase)
- [`architecture/manual-payment-flow.md`](./architecture/manual-payment-flow.md)
  — order lifecycle, checkout fields, email touchpoints (no payment
  gateway — see ADR 0005)

## Design knowledge

- [`design/brand-design-brief.md`](./design/brand-design-brief.md) —
  brand direction brief for Claude Design / frontend implementation
- [`design/design-system.md`](./design/design-system.md) — **current
  design system: Dark Bento (ADR 0025)**. It covers tokens, components (Tile, Button, charts) and
  motion rules; the pass-1 system is kept below it as history. Implement every page against it,
  not with ad hoc per-page styling.
- [`design/design-tokens.md`](./design/design-tokens.md) — **authoritative
  color palette**, extracted directly from the existing logo + product
  label (supersedes the earlier color-temperature instinct)
- **`docs/raw/design/handoff-spec.md`** — authoritative Tailwind class spec
  for the `/go` premium redesign (desktop + mobile); reference before editing
  any `/go` section styling

## Decisions (ADR-style, append-only — never delete, supersede instead)

- [`decisions/0001-stack-and-repo-shape.md`](./decisions/0001-stack-and-repo-shape.md)
- [`decisions/0002-primary-ad-angle.md`](./decisions/0002-primary-ad-angle.md)
- [`decisions/0003-no-soviet-origin-angle.md`](./decisions/0003-no-soviet-origin-angle.md)
  — **hard constraint, check before any new advertorial**
- [`decisions/0004-platform-scope-discipline.md`](./decisions/0004-platform-scope-discipline.md)
- [`decisions/0005-manual-payment-flow.md`](./decisions/0005-manual-payment-flow.md)
  — **hard constraint: no Stripe / no payment gateway in code**
- [`decisions/0006-claude-design-for-ui-ux.md`](./decisions/0006-claude-design-for-ui-ux.md)
- [`decisions/0007-design-lock-in-and-brand-hierarchy.md`](./decisions/0007-design-lock-in-and-brand-hierarchy.md)
  — design system locked, Claude Design retired, NORA brand confirmed
- [`decisions/0008-phase-1.5-site-completeness.md`](./decisions/0008-phase-1.5-site-completeness.md)
  — Phase 1.5 inserted before Phase 2; cart hook pattern; pricing/legal constraints
- [`decisions/0009-retire-chart-motif-on-home.md`](./decisions/0009-retire-chart-motif-on-home.md)
  — abstract line-chart motif dropped from home page; optional on product page pending revisit
- [`decisions/0010-payment-method-selection-ui.md`](./decisions/0010-payment-method-selection-ui.md)
  — payment method selector UI (crypto + manual); quantity pre-fill via `?qty` param
- [`decisions/0011-legal-pages.md`](./decisions/0011-legal-pages.md)
  — **⚠ requires legal review** — four legal pages + LegalPageShell; key positions encoded
- [`decisions/0012-neon-drizzle-phase2.md`](./decisions/0012-neon-drizzle-phase2.md)
  — Neon Postgres + Drizzle ORM confirmed as Phase 2 DB layer; MVP schema denormalized
- [`decisions/0013-customer-auth-architecture.md`](./decisions/0013-customer-auth-architecture.md)
  — customer auth: separate NextAuth instance, Credentials provider, email+password
- [`decisions/0014-manual-tracking.md`](./decisions/0014-manual-tracking.md)
  — manual tracking only, no AfterShip at launch
- [`decisions/0015-google-places-autocomplete.md`](./decisions/0015-google-places-autocomplete.md)
  — Google Places for checkout address autocomplete
- [`decisions/0016-followup-cron-deferred.md`](./decisions/0016-followup-cron-deferred.md)
  — post-delivery follow-up cron deferred (no Vercel Pro, no community)
- [`decisions/0017-referral-system.md`](./decisions/0017-referral-system.md)
  — symmetrical 10%/10% referral model; `discount_ledger` lifecycle; no tiers at launch
- [`decisions/0018-analytics-stack.md`](./decisions/0018-analytics-stack.md)
  — GTM + Clarity + Meta Pixel (client), Meta CAPI + GA4 MP (server), event deduplication
- [`decisions/0019-dr-landing-page.md`](./decisions/0019-dr-landing-page.md)
  — `/go` standalone DR page, 17 sections, evidence visuals over lifestyle photos, no guarantee
- [`decisions/0020-premium-redesign.md`](./decisions/0020-premium-redesign.md)
  — premium visual redesign of `/go`, Claude Design handoff spec, reusable CSS utilities
- [`decisions/0021-shared-nootropics-video-channel.md`](./decisions/0021-shared-nootropics-video-channel.md)
  — **cross-project**: NORA joins one shared nootropics video channel (The Synthesis Lab) with isrib.shop; email-funnel only, no shop links on platforms
- [`decisions/0022-formulation-peppermint-tween80.md`](./decisions/0022-formulation-peppermint-tween80.md)
  — NeuroDrive formulation: bromantane 80 mg/ml, peppermint oil 0.15%, Tween 80 0.1%, in MCT oil
- [`decisions/0023-affiliate-program.md`](./decisions/0023-affiliate-program.md)
  — creator affiliate program ported from isrib-next: 35% commission / 15% buyer discount, non-stacking,
  `/partner` portal, `/admin/affiliates`; **migrate DB before deploying**
- [`decisions/0024-admin-panel-port.md`](./decisions/0024-admin-panel-port.md)
  — admin panel ported from isrib-next: BI dashboard, password + jose login (NextAuth admin removed,
  `src/proxy.ts`), campaigns on NORA's own Resend segment; **set ADMIN_PASSWORD/ADMIN_AUTH_SECRET
  before deploying**
- [`decisions/0025-dark-bento-redesign.md`](./decisions/0025-dark-bento-redesign.md)
  — public site redesign: dark by default, bento tiles, new headline "Nootropics you can
  fact-check.", real charts (day curve, pathway, trial waffle); supersedes the pass-1 design lock
- [`decisions/0026-pre-dissolved-lipid-delivery.md`](./decisions/0026-pre-dissolved-lipid-delivery.md)
  — second mechanism angle "Pre-Dissolved Lipid Delivery" (formula arrives dissolved; digestion
  forms the micelles). **"Micellar formula" rejected**: 0.1% Tween 80 can carry <0.1% of the dose

## Planning

- [`roadmap.md`](./roadmap.md) — phase-by-phase plan
- [`phase-1-implementation-plan.md`](./phase-1-implementation-plan.md) —
  Phase 1 task list *(done)*
- [`phase-1.5-implementation-plan.md`](./phase-1.5-implementation-plan.md) —
  Phase 1.5 task list *(done — 2026-07-03)*
- [`phase-2-implementation-plan.md`](./phase-2-implementation-plan.md) —
  Phase 2 task list *(done)*
- [`nora-phase4-plan.md`](./nora-phase4-plan.md) —
  Phase 4 task list *(done — 2026-07-10)*
- [`nora-phase5-plan.md`](./nora-phase5-plan.md) —
  Phase 5 task list *(done — 2026-07-12)*

## Backlog (sources not yet ingested / pages not yet written)

- `product/mechanism-and-science.md` — deeper bromantane mechanism +
  Soviet actoprotector science narrative (source material exists in
  `docs/raw/foundational/NeuroDrive_research_document.pdf`, pages on
  "Scientific & Story Angles" — not yet split into its own page)
- `marketing/voice-of-customer.md` — full categorized phrase bank (pain
  points, desired outcomes, metaphors, skepticism language) — currently
  only a small excerpt lives in `product/avatar.md`
- Figma label design knowledge (referenced in prior chat memory — not yet
  ingested into this wiki; lives only in chat history / Figma file
  `1AIByRxbbibNWrGDkkEVVn` for now)

See [`log.md`](./log.md) for the chronological record of what's been done.

## Journal knowledge

- [`journal/writing-rules.md`](./journal/writing-rules.md) — **read before
  generating any journal article** — voice, SEO rules, content taxonomy,
  topic bank, MDX components, frontmatter template
