# Wiki Log

Append-only chronological record. Each entry starts with `## [YYYY-MM-DD]
<type> | <short title>` so it stays parseable with simple tools, e.g.
`grep "^## \[" docs/wiki/log.md | tail -5`.

Types: `setup`, `ingest`, `decision`, `lint`, `phase`.

---

## [2026-06-28] setup | Architecture v1 + wiki initialization

- Scaffolded Next.js 15 + TypeScript + Tailwind project (`create-next-app`,
  App Router, `src/` dir).
- Established route group structure: `(marketing)`, `(shop)`, `(account)`,
  `(blog)`.
- Established `src/lib/{db,auth,referrals,copy}` layout.
- Created `docs/raw/` (immutable source layer) and copied the four
  foundational PDFs into `docs/raw/foundational/`.
- Initialized `docs/wiki/` following the Karpathy LLM-wiki pattern
  (raw → wiki → schema), adapted for a combined business-knowledge +
  technical-architecture wiki.
- Synthesized product/avatar/beliefs/messaging/competitive-landscape pages
  from the four foundational PDFs (full ingest of all four sources).
- Recorded ADRs 0001–0004 (stack & repo shape; primary ad angle; Soviet
  origin-angle exclusion; platform scope discipline).
- Wrote root `CLAUDE.md` schema (appended to Next.js's auto-generated
  AGENTS.md import) describing wiki maintenance workflow for Claude Code.
- **Status:** tech stack and architecture proposed to Anton, pending
  explicit sign-off before Phase 1 work begins in Claude Code.

## Backlog for next ingest session

- `NeuroDrive_research_document.pdf` "Scientific & Story Angles" and
  "Messaging Framework & Strategic Recommendations" sections deserve their
  own dedicated wiki pages (`product/mechanism-and-science.md`,
  expanded `marketing/voice-of-customer.md`) — only partially synthesized
  in this pass to keep Phase 0 scoped.
- Prior chat-history knowledge (Figma label work, sales-page React
  implementation decisions, JSX deployment lesson about double-quoting
  strings) should be ingested into the wiki in a follow-up session so it
  isn't only living in Claude's memory system.

## [2026-06-29] decision | Payment flow correction + design tooling

- Anton confirmed Phase 0 architecture overall, with two corrections:
  1. **No Stripe** — high-risk product category, mainstream processors
     don't work. Phase 1 checkout is a manual-confirmation flow: customer
     fills a form, gets a Resend confirmation email, ops follows up by
     email to arrange payment manually. High-risk offshore merchant
     account is being researched in parallel by Anton (no provider chosen
     yet). Recorded as ADR 0005, with full operational detail in new page
     `architecture/manual-payment-flow.md`. Updated `tech-stack.md`,
     `data-model.md` (`orders` status enum, new `order_notes` table),
     `roadmap.md` (Phase 4 redefined), and added a hard constraint to root
     `CLAUDE.md` (no Stripe / no card fields / no "Pay Now" button).
  2. **Resend** added as the email provider (transactional order-received
     + internal new-order notifications).
- Anton wants top-tier UI/UX and will use **Claude Design** for visual
  direction. Recorded as ADR 0006, with a new brand design brief at
  `design/brand-design-brief.md` (synthesized from the avatar/positioning
  knowledge already in the wiki + the `frontend-design` skill's design
  process, explicitly steering away from generic AI-design defaults and
  toward the "Restore, Don't Stimulate" steady-line/spike-line motif as a
  content-grounded signature element).
- Confirmed: Phase 0 scaffold has been deployed to Vercel. Roadmap updated
  to mark Phase 0 done, Phase 1 current.

## [2026-06-29] ingest | Claude Design pass #1 results reviewed — copy rewritten

- Anton reviewed Claude Design's two output directions (light "Baseline"
  + dark "Calibration") for the home/mission page. **Design: approved as
  strong** — palette, steady/spike motif (used as hero chart + recurring
  divider, not just one hero moment), and Space Grotesk/JetBrains Mono
  typography all landed as directed.
- **Copy: rejected as generic.** Root cause identified: Claude Design's
  project only contained `brand-design-brief.md` — it had no access to
  `product/avatar.md`, `product/beliefs-and-objections.md`, or
  `marketing/messaging-angles.md`, and was explicitly instructed (by the
  Design pass #1 calibration answers) to invent "plausible placeholder
  copy." The result was competent but interchangeable with any calm-tech
  brand — no bromantane, no mechanism specifics, no voice-of-customer
  language.
- Wrote grounded replacement copy in
  [`marketing/home-page-copy-v1.md`](./marketing/home-page-copy-v1.md),
  same section structure as the locked design, sourced from the avatar/
  beliefs/messaging-angles pages.
- **Process lesson for future Claude Design passes:** hand it the
  relevant `docs/wiki/product/` and `docs/wiki/marketing/` pages
  alongside the design brief, not the design brief alone — otherwise
  copy generation has nothing to ground in and defaults to generic.
  Apply this before the next page (product template / checkout) goes
  through a design pass.

## [2026-06-29] decision | Design locked, Claude Design retired, NORA brand confirmed

- Anton confirmed: lock the Claude Design composition as the permanent
  design system; Claude Design is done for this project, all further
  implementation happens in Claude Code only (ADR 0007).
- **Brand hierarchy corrected:** the platform brand is **NORA
  (Nootropics Research Alliance)**; NeuroDrive is product #1 under it
  (confirmed by Anton, matches the "Nootropic Research Alliance"
  endorsement line already on the physical label). New page
  `product/brand-hierarchy.md`. This explains exactly why
  `home-page-copy-v1.md` felt wrong — it spoke at the NeuroDrive/
  bromantane level on a page that should speak as NORA.
- Decoded and cleaned the raw Claude Design HTML bundle into a real,
  viewable reference file:
  `docs/raw/design/home-design-pass-1.html` (real Google Fonts swapped
  in for the embedded base64 font blobs, fake wrapper tags unwrapped
  into valid HTML).
- Wrote `design/design-system.md` — the locked, implementation-ready
  spec (color tokens for light+dark mode as a proper elevation system,
  typography scale, spacing/radius rules, 7 named components, and the
  generalized meaning of the steady/spike motif at the NORA platform
  level vs. the NeuroDrive product level).
- Wrote `marketing/home-page-copy-v2.md` — home page copy correctly
  scoped to NORA (v1 marked superseded, kept per append-only convention).
- Wrote `phase-1-implementation-plan.md` — 7 atomic tasks for Claude
  Code (tokens → layout shell → reusable components → NORA home page →
  product template → checkout shell → nav/deploy), explicitly excluding
  the NeuroDrive advertorial and Phase 2+ work.
- Recorded ADR 0007 tying all of this together; updated root `CLAUDE.md`
  with the design-lock-in and brand-voice hard constraints.

## [2026-06-29] decision | Design & build sequencing: non-advertorial first

- Anton corrected sequencing: both the Claude Design pass and the Phase 1
  Claude Code build should start with everything **except** the
  NeuroDrive advertorial — home/mission, product page template, checkout
  shell — and do the advertorial last, once the design system is proven.
- Updated `design/brand-design-brief.md` (re-ordered "where this gets
  used," removed the old "advertorial = highest priority" framing) and
  `roadmap.md` Phase 1 (advertorial moved to the end of the phase list).
- Gave Anton a directional answer key for Claude Design's clarifying-
  questions flow for the home/mission pass (first surface, output type,
  number of directions, motif literalism, color temperature, typography,
  copy approach) — recorded as a "Design pass #1 — calibration answers"
  addendum in `design/brand-design-brief.md`. Not yet a locked ADR;
  finalize once Anton reviews Claude Design's actual output.

## [2026-06-28] phase | Phase 1 Task 3 — Reusable content components

- Built six reusable components in `src/components/ui/`, all prop-driven, all
  working in light and dark mode via Task 1's token system:
  - `DividerMotif` — full-width SVG (exact path from raw HTML), ink stroke at
    45% opacity, accent-bright dot; no props
  - `MiniChart` — variant prop ("steady" | "jagged"); viewBox 300×120, shared
    baseline; steady has rising curve + teal endpoint dot, jagged has dashed
    zigzag; used inside ContrastCardPair
  - `StatChart` — full signature motif (680×300 viewBox); 6 props for caption,
    three curve labels, and legend text; renders as `<figure>` with bordered card
    and figcaption legend row; SVG strokes use `var(--color-*)` directly for
    dark mode without `dark:` overrides
  - `Hero` — eyebrow → H1 → subhead → CTA button, 2-col grid with chart slot;
    CTA uses `bg-ink text-page` which auto-inverts in dark mode via tokens
  - `ContrastCardPair` — `bg-raised` section, 2-card grid; eyebrowAccent bool
    controls `text-accent` vs `text-secondary` for us/them differentiation;
    accepts MiniChart variant per card
  - `MissionStatement` — centered large pull-quote, `body: React.ReactNode` so
    callers wrap accent words in `<span className="text-accent">`
  - `PrincipleGrid` — 3-col grid, always 3 principles, auto-numbered 01/02/03
    in JetBrains Mono, hairline `border-t` above the row
- Created throwaway `src/app/test-components/page.tsx` showing each component
  twice (different props) in a light/dark split layout; all verified visually.
  Delete by Task 4.

## [2026-06-28] phase | Phase 1 Task 2 — Shared layout shell

- Built `NavBar` (Server Component): two-dot accent logo mark + "NORA" wordmark
  (Space Grotesk 600) + three nav links (Science · Mission · Products) + outlined
  mono CTA pill "Read the mechanism →". Sticky, hairline `border-b border-border`.
- Built `Footer` (Server Component): `bg-raised` surface, logo+tagline column,
  RESEARCH and COMPANY link columns with mono uppercase headers, mono copyright line.
  Copy sourced exactly from `marketing/home-page-copy-v2.md`.
- Built `ThemeToggle` (Client Component): moon/sun icon toggle, reads
  `localStorage` on mount, toggles `.dark` on `<html>`, persists preference.
  Uses `mounted` guard to avoid icon flicker on first render.
- FOUC prevention: inline `<script>` at top of `<body>` reads `localStorage`
  synchronously before any content renders; `suppressHydrationWarning` on `<html>`.
- Updated `layout.tsx` to compose NavBar + `<main>` + Footer; updated marketing
  placeholder page to use design system tokens.
- Acceptance check passed: both modes correct visually, dark mode persists across
  reload with no flash, build clean.

## [2026-06-28] phase | Phase 1 Task 1 — Design tokens wired into Tailwind

- Replaced placeholder Geist fonts with **Space Grotesk** (400/500/600/700) and
  **JetBrains Mono** (400/500) via `next/font/google`; both exposed as CSS vars
  `--font-space-grotesk` / `--font-jetbrains-mono` and wired into Tailwind `@theme`
  as `--font-sans` / `--font-mono`.
- Rewrote `src/app/globals.css` with Tailwind v4 `@theme` block: all nine color
  tokens from `design-system.md` + `design-tokens.md` (page, raised, card, primary,
  ink, secondary, border, accent, accent-bright), radius scale capped at 1–3px
  everywhere, dark-mode custom variant via `@custom-variant dark`.
- `.dark {}` block carries the dark-mode overrides; class-based strategy means
  `dark:` Tailwind prefix works for any ancestor with `.dark`.
- Created throwaway `src/app/test-tokens/page.tsx` rendering both modes
  side-by-side (light half + `.dark`-wrapped dark half) — visually confirmed
  against `docs/raw/design/home-design-pass-1.html`; production build clean.

## [2026-06-29] ingest | Real brand assets — extracted authoritative color palette

- Anton provided the existing logo (`nora_logo_N.svg`) and a product
  shot of the printed NeuroDrive label
  (`product_shot_without_bg.jpeg`) — both copied into
  `docs/raw/design/`.
- Pixel-sampled the label photo and read exact hex values from the SVG
  to extract the real, already-approved color palette rather than
  guessing one: charcoal-teal ink (#2E3A3C), near-black body text
  (#242424), mint/teal accent (#1E9C78, confirmed against the SVG's
  exact authored value), a brighter highlight teal (#14B089) and mid-gray
  (#696C6D) both present in the SVG's shading layers, warm off-white
  paper (#FAFAF7), amber bottle glass (#7E4A12, sparing/optional use),
  true black (#0A0A0A).
- Wrote `design/design-tokens.md` as the new authoritative color source,
  explicitly superseding the earlier "cool/technical, instrument-panel
  blues" instinct given to Claude Design (that was a reasonable guess
  before real assets existed — it specified blue, the actual brand color
  is teal/mint, and the corrected page says so).
- Open item flagged for Anton: the SVG contains an apparent
  extruded/3D-shaded render of the logo (highlight + bevel layers) in
  addition to the flat 2-tone version seen on the label — needs a
  decision on whether the 3D version is used anywhere on the site.

## [2026-06-28] phase | Phase 1 Task 4 — NORA home / mission page

- Built `src/app/(marketing)/page.tsx` using all Task 3 components.
- Replaced Phase-0 placeholder with the full page structure:
  Hero → DividerMotif → ContrastCardPair → MissionStatement →
  DividerMotif → PrincipleGrid.
- StatChart re-captioned for NORA platform level: `FIG.01 — SIGNAL vs.
  NOISE`, labels VALIDATED / HYPED / FORGOTTEN, legend NORA / Hype cycles.
- MissionStatement body highlights "NORA" in `text-accent` (teal) as the
  sole color accent in the pull-quote, per design-system spec.
- ContrastCardPair eyebrows: `NORA — RESEARCH-LED` (accent) vs.
  `INDUSTRY — HYPE-LED` (neutral), both cards wired to MiniChart variants
  (steady / jagged).
- Section IDs `#science` and `#mission` added as wrapper divs for nav
  anchor links (full nav wiring comes in Task 7).
- All copy matches `marketing/home-page-copy-v2.md` exactly.
- Verified: page renders correctly in both light and dark mode; tsc
  --noEmit clean; 200 OK from running dev server.

## [2026-06-28] phase | Phase 1 Task 5 — Generic product page template

- Created `src/lib/copy/products.ts` with `ProductData` interface and
  `getProduct` / `getAllProductSlugs` helpers. NeuroDrive is the first
  (and currently only) entry — placeholder-but-structurally-correct copy
  with product-level (NeuroDrive) voice, not NORA-level.
- Created `src/app/(shop)/products/[slug]/page.tsx` as a fully
  data-driven async server component. Uses `await params` per Next.js
  16 API (params is a Promise). Calls `notFound()` for unknown slugs.
  `generateStaticParams` derived from the products list.
- Template structure mirrors the home page but with product framing:
  Hero (SUSTAINED vs. SPIKED chart) → DividerMotif → ContrastCardPair
  (SYNTHESIS-LED vs. RELEASE-LED) → MissionStatement (mechanism
  pull-quote) → DividerMotif → PrincipleGrid.
- No NeuroDrive-specific strings hardcoded in the template — all text
  comes from the data object keyed by slug.
- Acceptance check: `/products/neurodrive` renders correctly in dark
  mode; `/products/unknown-product` returns 404; tsc --noEmit clean.

## [2026-06-28] phase | Phase 1 Task 6 — Checkout shell (manual-confirmation, UI only)

- Created `src/app/(shop)/checkout/page.tsx` as a client component
  (interactive form state + confirmation toggle).
- All fields per `architecture/manual-payment-flow.md`: name, email,
  phone, address (line 1, line 2 optional, city, state, postal code,
  country), product/quantity select, optional note textarea.
- No payment fields, no DB wiring — form submission console.logs only,
  per Task 6 scope.
- Confirmation state replaces the form: NORA dot-pair accent, "Order
  received." heading, explicit "payment isn't processed yet" copy,
  order summary card (name, email, product, qty), mono footer line.
- Design: locked tokens throughout (bg-card inputs, border-border hairlines,
  2px radius, mono section labels, bg-ink submit button, Space Grotesk
  body). Section dividers are hairline border-t between Contact /
  Shipping / Your order / Note / Submit groups.
- Verified: form renders correctly in light mode; confirmation state
  shows after submit; tsc --noEmit clean.

## [2026-06-28] phase | Phase 1 Task 7 — Navigation wiring + deploy

- Added "Place an order" checkout CTA section to product page template
  (bottom of page, below PrincipleGrid), completing the
  home → products → checkout flow.
- Navigation wiring confirmed:
  - Home: NavBar "Products" → `/products/neurodrive` ✓
  - Home: NavBar "READ THE MECHANISM →" → `/products/neurodrive` ✓
  - Home: Hero CTA "See how we evaluate compounds" → `/#science` ✓
  - Product: Hero CTA "Read the mechanism" → `#mechanism` ✓
  - Product: "Place an order" → `/checkout` ✓
  - All pages: NORA wordmark → `/` ✓
  - Footer: RESEARCH / COMPANY links wired ✓
- Dark mode persists across all navigation (localStorage + inline script
  in layout.tsx prevents flash; verified on live Vercel URL).
- `npm run build` passed clean (8 static/SSG pages, no errors).
- Deployed to Vercel production: https://nora-lovat.vercel.app
  Project: isribs-projects/nora
- Live click-through verified: home → products/neurodrive → checkout →
  home (via logo), in dark mode throughout. No console errors.
- Roadmap updated: Phase 1 marked done, Phase 2 marked next.

## [2026-06-29] decision | Phase 1 done, deployed; Phase 1.5 inserted before the database layer
 
- Phase 1 (7 tasks) completed and pushed to `lnnemml/nootropics`. Anton's
  review: design system holds up well, but the site reads as "too
  generic, not a real e-commerce site yet" — correct assessment for a
  structural pass.
- Inserted **Phase 1.5 — Site completeness** before Phase 2 (database):
  product photo + price block (price explicitly blocked on Anton — not
  invented), a `useCart` hook with localStorage persistence (designed so
  Phase 4's DB-backed cart is a hook-internals swap, not a UI rewrite),
  About page, FAQ page (built directly from
  `product/beliefs-and-objections.md`'s objection map), and legal/
  technical pages (Terms, Privacy, Refund, Shipping — flagged explicitly
  as AI-drafted templates needing real legal review, not launch-ready
  as-is).
- Recorded as ADR 0008. New page
  [`phase-1.5-implementation-plan.md`](./phase-1.5-implementation-plan.md)
  with 6 atomic tasks. `roadmap.md` updated (Phase 1 marked done, Phase
  1.5 inserted — phases 2–7 not renumbered, to avoid breaking existing
  cross-references). `CLAUDE.md` updated with the no-invented-price and
  legal-templates-need-review constraints.

## [2026-06-29] decision | Phase 1.5 format corrected — open punch list, not fixed tasks 

- Anton corrected the execution structure of Phase 1.5: not a fixed
  atomic-task breakdown with acceptance checks (that was right for
  Phase 1's well-defined architectural scope, wrong here — he can't yet
  size "make this look finished," so a locked task list would be false
  precision).
- Rewrote `phase-1.5-implementation-plan.md` as an open, reorderable
  punch list: header → home page → product page → maybe starter
  articles → checkout → about → faq → legal pages, in *rough* order
  only. "Done" is Anton's subjective call that the site looks externally
  finished, not a checklist completion.
- Standing constraints carried over unchanged: never invent a real
  price, cart goes behind a `useCart` hook for the later DB swap, legal
  pages are templates not final text.
- Amended ADR 0008 with this correction (the underlying decision — finish
  the static site before the database layer — didn't change, only how
  rigidly it's planned). Updated `roadmap.md`'s Phase 1.5 section to
  match.

## [2026-06-29] phase | Nav shell hardening — mobile nav, responsive gutter, context CTA, root metadata

- **Mobile hamburger nav** (`NavBar.tsx`): below `md`, text links + CTA pill
  collapse into a hamburger-triggered overlay panel (`bg-page`, `border-border`,
  2px radius tokens). Logo + theme toggle remain always visible. Above `md`,
  desktop layout unchanged.
- **Responsive gutter** (`Container.tsx`): extracted a `Container` layout
  primitive at `src/components/layout/Container.tsx` with `px-4 sm:px-6
  md:px-[72px]` — applied to NavBar. A TODO comment in `Container.tsx` flags
  that Footer.tsx and the section components (Hero, ContrastCardPair,
  PrincipleGrid, MissionStatement, DividerMotif, product page checkout CTA)
  still use the hardcoded `px-[72px]` gutter and should migrate in a fast
  follow.
- **Context-aware CTA** (`NavBar.tsx`): "Read the mechanism →" pill is hidden
  on `/products/*` and `/checkout` routes via `usePathname` — now client
  component (`"use client"`). Visible everywhere else (home, future about/faq).
- **Root metadata** (`layout.tsx`): title changed to `"NORA — Nootropics
  Research Alliance"`. Product page (`(shop)/products/[slug]/page.tsx`) adds
  `generateMetadata` exporting `"${product.name} | NORA"` — confirms ADR 0007
  brand-hierarchy split down to the browser tab.
- `tsc --noEmit` clean.

## [2026-06-29] ingest | Commit 1 — Logo integration

- **`src/components/ui/Logo.tsx`** — new component, inline SVG of the NORA
  stacked lockup (`public/nora_logo.svg`, 39KB source). 5 layered paths,
  fills mapped to CSS tokens: `#2b3235` + `#334d48` → `var(--color-ink)`;
  `#696c6d` → `var(--color-secondary)`; accent teal values stay as hex
  (`#1E9C78`, `#14B089`). Accepts a `height` prop (nav: 38px, footer: 44px);
  viewBox crops to `"246 260 660 613"` so the logo renders tightly without
  the blank canvas margins from the Inkscape export.
- **`src/app/icon.svg`** — favicon, sourced from `neurodrive_logo_N.svg`
  (the N-mark only, not the full stacked lockup — better for 16-32px),
  viewBox cropped to `"365 270 430 440"`. Uses static hex fills since
  favicons don't support CSS variables. Resolves the open item in
  `design-tokens.md` about the extruded logo: layered lockup → header/footer;
  flat N-mark → favicon.
- **NavBar.tsx, Footer.tsx** — `LogoMark()` replaced with `<Logo />`.
- **`design/design-system.md`** — Logo section added to Components list.
- `tsc --noEmit` clean.

## [2026-06-29] phase | Commit 2 — Header nav restructure + placeholder pages

- **NavBar.tsx**: NAV_LINKS updated to Products / About / Journal / Contact.
  CTA pill changed from "Read the mechanism →" (→ `/products/neurodrive`)
  to "Order now →" (→ `/checkout`). Context-aware hide logic unchanged (pill
  hides on `/products/*` and `/checkout`).
- **`(marketing)/about/page.tsx`** — placeholder: mono eyebrow + H1 +
  muted body. Real content (from `product/overview.md` + `brand-hierarchy.md`)
  deferred to Phase 1.5 item 6.
- **`(marketing)/contact/page.tsx`** — minimal: heading + `hello@nora.so`
  mailto button. Added as Phase 1.5 item 7 in `phase-1.5-implementation-plan.md`.
- **`(blog)/blog/page.tsx`** — placeholder index: mono eyebrow + H1 + muted
  body. Article content deferred to Phase 1.5 item 4.
- **Footer.tsx COMPANY column**: "Mission" stays; "Contact" now links to
  `/contact` (was raw mailto); "About" added.
- `tsc --noEmit` clean.

## [2026-06-29] phase | Cart icon + mobile header layout

- **`src/lib/cart/useCart.ts`** — localStorage-backed cart hook. Shape:
  `[{ slug, qty }]`. Exposes `addItem` / `removeItem` / `setQty` /
  `itemCount` / `items`. Starts empty to match server render; populates
  from localStorage on mount (no hydration mismatch). All localStorage
  access isolated here — components never call it directly (per Phase 1.5
  standing constraint: hook internals are Phase 4's swap point).
- **`src/components/ui/CartIcon.tsx`** — outline bag icon (18×18, 1.4
  stroke, `currentColor`), accent-colored count badge (top-right, hidden
  when empty, "99+" cap). Wraps a Link to `/cart`.
- **NavBar.tsx** — removed `usePathname` + `showCta` + "Order now →" CTA
  entirely. Desktop right: ThemeToggle + CartIcon. Mobile right (always
  visible, outside hamburger): ThemeToggle + CartIcon + hamburger button.
  Mobile slide-down panel: 4 nav links only, no CTA duplicate.
- **`src/app/(shop)/cart/page.tsx`** — client component using `useCart`.
  Empty state: "Nothing here yet" + link to NeuroDrive. Non-empty: line
  items with qty stepper (± buttons via `setQty`) + remove button, plus
  "Proceed to checkout →" link stub. Checkout handoff wiring deferred to
  punch-list item 5.
- `tsc --noEmit` clean.

## [2026-06-29] phase | Logo patch — N icon-mark + text wordmark at nav size

- **Logo.tsx rewritten**: swapped from the 39KB full stacked lockup
  (`nora_logo.svg`) to the 5-path N icon-mark only (`neurodrive_logo_N.svg`),
  rendered as a 24×24 inline SVG with viewBox "365 270 430 440" (crops to
  the N content area). Same color-token mapping as before. "NORA" wordmark
  is now a plain text `<span>` (Space Grotesk 14px font-semibold text-ink)
  next to the icon — matches the original placeholder LogoMark() pattern,
  just with the real geometric mark in place of the CSS dots. `height` prop
  removed (fixed 24px icon, text scales with font).
- Full stacked lockup remains at `public/nora_logo.svg` for future
  large-size placements (About hero, OG image) — not deleted.
- NavBar.tsx and Footer.tsx updated: removed now-invalid `height` prop.
- Verified at 100% browser zoom: N mark crisp, wordmark readable, favicon
  N-mark visible in tab. `tsc --noEmit` clean.

## [2026-06-29] phase | Logo viewBox fix + path5 restore + cart redirect

- **Logo.tsx viewBox corrected**: changed from `"365 270 430 440"` to `"318 243
  338 333"` (artwork bounding box 322–652 x / 247–572 y from source SVG, +4px
  padding per side so strokes/dots aren't clipped). Previous viewBox was an
  eyeballed approximation that cropped the leftmost stroke of the N.
- **path5 `d` attribute restored**: the 3rd path (bevel-shadow layer,
  `fill:#1E9C78`) had a literal `"path5"` string as its `d` value — a
  copy/extraction error from the previous session. Pulled the real path data
  from `docs/raw/design/neurodrive_logo_N.svg` id="path5". All 5 layers now
  render.
- **CartIcon.tsx**: `href` changed from `/cart` to `/checkout`. The existing
  `src/app/(shop)/cart/page.tsx` remains in place but is currently dead code —
  not linked from anywhere, parked for a future cart-review step if one gets
  added to the roadmap.
- `tsc --noEmit` clean.

## [2026-06-30] fix | Container maxWidth double-shrink bug

**Bug:** `maxWidth` prop on Container (added in the mobile pass) was
double-shrinking text columns. Container's `md:px-[72px]` gutter applies
*inside* the max-width box, so `maxWidth="max-w-[760px]"` on the Hero
no-chart variant left only ~616px of usable text width.

**Fix:** removed the `maxWidth` prop from Container entirely. Narrower
text columns are now an inner `mx-auto max-w-[...]` div *inside* a
normal `<Container>` (gutter + max-w-7xl). Hero no-chart variant and
MissionStatement both use this pattern. No other component had the prop.

Subhead `max-w-[520px]` bumped to `max-w-[620px]` in Hero to match the
wider 860px text column (520px looked disproportionately narrow).

`tsc --noEmit` clean.

## [2026-06-30] phase | Mobile responsiveness pass — sitewide

All section components migrated to `Container` (`src/components/layout/Container.tsx`)
and given mobile-first breakpoint classes. `md` (768px) is the
mobile/desktop split, matching NavBar's existing hamburger breakpoint.

**Container changes:** `maxWidth` prop added (default `max-w-7xl`); TODO
comment removed.

**Per-component changes:**
- **Hero** — 2-col grid now `grid-cols-1 md:grid-cols-[1.05fr_1fr]`. H1
  `style={{fontSize:"clamp(...)"}}` replaced with `text-[36px] sm:text-[46px]
  md:text-[clamp(62px,5.5vw,74px)]` — clamp now only applies at `md+`, mobile
  gets explicit step sizes. `py-[80px]` → `py-12 md:py-[80px]`.
- **ContrastCardPair** — card grid `grid-cols-1 md:grid-cols-2`. Footnote
  row stacks vertically below `sm`. `py-[72px]` → `py-12 md:py-[72px]`.
  Section H2 `style={{fontSize:clamp(...)}}` → `text-[24px] md:text-[clamp(...)]`.
- **MissionStatement** — pull-quote `style={{fontSize:clamp(...)}}` →
  `text-[26px] sm:text-[30px] md:text-[clamp(34px,3vw,37px)]`. `py-[96px]` →
  `py-16 md:py-[96px]`.
- **PrincipleGrid** — `grid-cols-3` → `grid-cols-1 md:grid-cols-3`. `pb-[88px]`
  → `pb-10 md:pb-[88px]`. `pt-[44px]` → `pt-8 md:pt-[44px]`.
- **ReleaseCatalog** — grid `grid-cols-1 md:grid-cols-[1.7fr_1fr_1fr]`. Live
  card image col `88px` mobile, `100px` sm+. `py-[88px]` → `py-12 md:py-[88px]`.
- **DividerMotif** — hardcoded `px-[72px]` div replaced by `Container` wrapper.
- **Footer** — `grid-cols-[1fr_auto_auto]` → `grid-cols-1 sm:grid-cols-2
  md:grid-cols-[1fr_auto_auto]`. `px-[72px] py-16` moved into Container
  (`py-12 md:py-16`).
- **page.tsx (marketing) + products/[slug]/page.tsx** — inline CTA sections
  migrated from `px-[72px]` + `mx-auto max-w-7xl` to `Container`. CTA H2
  heading: `style={{clamp(...)}}` → `text-[22px] md:text-[clamp(28px,2.5vw,34px)]`.

Mobile breakpoint conventions documented in `design/design-system.md` under
new "Mobile breakpoints" section.

`tsc --noEmit` clean.

## [2026-06-30] phase | Home page v5 — section order, new H1, citation footnote, closing CTA

Four structural changes in one pass:

1. **New eyebrow + revised H1/subhead.** Eyebrow now names the platform
   explicitly ("NORA — Nootropics Research Alliance") — the old "Built for
   people who can't afford an off day" line now lives in the subhead where
   it has room to breathe. H1 revised from Anton's draft ("proven
   efficiency") to "a cited trial" — factually tighter and avoids an
   efficacy claim that conflicts with the footer's FDA disclaimer. Flagged
   in `home-page-copy-v5.md` so Anton can revert if he prefers his phrasing.

2. **Section order swapped.** ReleaseCatalog now comes before
   ContrastCardPair. The product appears first (the thing a visitor can
   actually buy), then the methodology section follows as the "why trust
   this" argument. Leads with the what before the how.

3. **Citation footnote on ContrastCardPair.** New optional `footnote` prop
   (citation tag + link). Home page passes the PMID 21322821 bromantane
   trial data and a "Read more on the Journal →" link to `/blog`. The
   `#science` anchor wrapper stays on the ContrastCardPair — nav links still
   resolve. Product page is unaffected (doesn't pass `footnote`).

4. **Closing CTA section.** Inline `<section>` (no new component — doesn't
   warrant one) before the footer: mono eyebrow "Ready when you are" + H2
   "Start with NeuroDrive" + product CTA button. Gives the page a landing-
   page-style exit ramp rather than ending on the PrincipleGrid.

**Files changed:**
- `src/components/ui/ContrastCardPair.tsx` — `footnote` prop added, `Link` import added
- `src/app/(marketing)/page.tsx` — v5 structure
- `docs/wiki/marketing/home-page-copy-v5.md` — new (supersedes v4)
- `docs/wiki/marketing/home-page-copy-v4.md` — superseded header added
- `docs/wiki/index.md` — v4 marked superseded, v5 added as current
- `docs/wiki/phase-1.5-implementation-plan.md` — item 10 added (mobile
  responsiveness pass, deferred by Anton until content is finalized)

## [2026-06-30] phase | Home page v4 — drop chart motif, add ReleaseCatalog

Anton reviewed v3 live in the browser. Feedback: chart motif "looks generic,
like fake data." Root cause: the steady/jagged curves earn their place on the
product page (they map to a real physiological dynamic — dopamine synthesis
rate vs. stimulant spike). Generalized to the platform level as SIGNAL vs.
NOISE they have no concrete referent and read as decorative infographic,
which undercuts the page's own evidence-over-hype claim.

**Changes:**

1. **Chart motif removed from home.** `Hero.chart` and
   `ContrastCardPair.cards[].chartVariant` made optional (backward compatible —
   product page compiles unchanged). Home page no longer passes either prop.
   ADR 0009 records the decision and flags the revisit trigger: product page
   polish pass (Phase 1.5 item 3) should evaluate whether the motif still
   earns its place there.

2. **FeaturedRelease replaced by ReleaseCatalog.** New component
   (`src/components/ui/ReleaseCatalog.tsx`): eyebrow + intro + asymmetric
   3-col grid. Slot 1 is the live product card (NeuroDrive, white-bg photo +
   CTA); slots 2–3 are dashed-border "in research" placeholders at 55%
   opacity. This signals platform ambition ("we're building a catalog") without
   inventing products — consistent with the "curated, not exhaustive" wedge
   from `competitive-landscape.md`.

3. **Product photo swapped.** `public/neurodrive-bottle.jpg` overwritten with
   `product_shot_white_bg.jpeg` (was the transparent-bg version).

**Files changed:**
- `src/components/ui/Hero.tsx` — `chart` prop made optional, layout conditional
- `src/components/ui/ContrastCardPair.tsx` — `chartVariant` made optional, MiniChart render guarded
- `src/components/ui/ReleaseCatalog.tsx` — new component
- `src/components/ui/FeaturedRelease.tsx` — deleted (superseded by ReleaseCatalog)
- `public/neurodrive-bottle.jpg` — overwritten with white-bg version
- `src/app/(marketing)/page.tsx` — v4 structure
- `docs/wiki/decisions/0009-retire-chart-motif-on-home.md` — new ADR
- `docs/wiki/design/design-system.md` — motif deprecated note + ReleaseCatalog in component list
- `docs/wiki/marketing/home-page-copy-v4.md` — new (supersedes v3)
- `docs/wiki/marketing/home-page-copy-v3.md` — superseded header added
- `docs/wiki/index.md` — v3 line marked superseded, v4 + ADR 0009 added

## [2026-06-30] phase | Home page v3 — proof point + FeaturedRelease teaser

Three problems fixed in one pass (Phase 1.5 punch-list item 2):

1. **Hero/Mission redundancy removed.** Both v2 sections said "mechanism
   we can name and a study we can cite." Mission body now focuses on
   NeuroDrive as proof of the standard, not a restatement of the platform
   pitch. Hero H1 sharpened to a direct claim ("We name the mechanism. Or
   we don't ship it.") and CTA now points to the product page, not `#science`.

2. **ContrastCardPair cards now prove the claim instead of asserting it.**
   NORA card names the actual mechanism: bromantane → tyrosine hydroxylase
   → dopamine synthesis rate. Industry card describes a realistic foil
   (twelve-ingredient blend, undisclosed doses, one study covering one
   component). The page earns its "no unproven claims" line rather than
   just making it.

3. **Product is now visible on the home page.** New `FeaturedRelease`
   component (eyebrow / product name / body / CTA + product photo in a
   `bg-card` card) sits between ContrastCardPair and MissionStatement.
   Uses only locked design-system tokens; no new colors, radii, or font
   sizes. Product photo reused from `docs/raw/design/product_shot_without_bg.jpeg`
   (same asset earmarked for the product page in item 3 — not new scope).

**Files changed:**
- `src/components/ui/FeaturedRelease.tsx` — new component
- `public/neurodrive-bottle.jpg` — product photo added
- `src/app/(marketing)/page.tsx` — replaced with v3 structure
- `docs/wiki/marketing/home-page-copy-v3.md` — new (supersedes v2)
- `docs/wiki/marketing/home-page-copy-v2.md` — superseded header added
- `docs/wiki/index.md` — v2 line marked superseded, v3 line added
- `docs/wiki/phase-1.5-implementation-plan.md` — item 2 marked done,
  item 3 price unblocked ($120 confirmed by Anton 2026-06-30)

## [2026-07-02] phase | Product page rebuild — ProductHero, PuritySection, FAQAccordion, NMR batch data

Full rewrite of `src/app/(shop)/products/[slug]/page.tsx` and its data
layer as Phase 1.5 item 3 (product page completeness).

**New components:**
- `src/components/ui/ProductHero.tsx` — Server Component. 2-col desktop
  (photo | details), 1-col mobile (photo first). Left: `<Image>` with
  `bg-raised` wrapper, `aspect-[3/2]` mobile / `aspect-[4/5]` desktop,
  `object-contain`, `rounded` (2px). Right: eyebrow → H1 "NeuroDrive" →
  one-liner subhead → attributes chip row → hairline divider → price →
  bg-ink CTA ("Place an order →" → `/checkout`) → secondary anchor link
  ("Read the mechanism ↓" → `#mechanism`). Props-driven; all content
  comes from `products.ts`.
- `src/components/ui/PuritySection.tsx` — Client Component (`"use client"`).
  `bg-raised` section. Centered header block (eyebrow + H2 "Verifiable by
  design." + description). 2-col NMR card grid — each card: header row
  (spectrum label + instrument + batch chip), click-to-lightbox image area
  (`cursor-zoom-in`), key-signals footer. Hardcoded Batch 01 data for ¹H
  (400 MHz CDCl₃, 6 signal groups) and ¹³C (100 MHz CDCl₃, 11 lines).
  FID download block with two outlined-pill links (`.zip` files served from
  `public/downloads/`). Lightbox: fixed overlay + Escape-key listener via
  `useEffect`.
- `src/components/ui/FAQAccordion.tsx` — Client Component. `border-t /
  border-b border-border` accordion. Chevron (`&#8964;`) rotates 180° when
  open (`transition-transform`). 6 FAQ items (safety, legality, vs.
  Adderall/modafinil, tolerance, sleep, awareness). Items with
  `journalLink: true` render a "Read more in the Journal →" link below
  the answer text.

**NMR assets copied to repo:**
- `public/nmr/bromantane-nmr-h1.png` — ¹H NMR spectrum image
- `public/nmr/bromantane-nmr-c13.png` — ¹³C NMR spectrum image
- `public/downloads/Bromantane-H1.zip` — raw FID data (¹H)
- `public/downloads/Bromantane-C13.zip` — raw FID data (¹³C)

**`src/lib/copy/products.ts` updated:**
- `hero.chart` block removed from `ProductData` interface.
- Added to `hero`: `imageSrc`, `imageAlt`, `attributes`, `price`.
- `hero.eyebrow` updated to "RELEASE 01 · SUBLINGUAL BROMANTANE DROPS".
- `hero.h1` changed to "NeuroDrive" (was the subhead; page structure now
  separates name from tagline).
- Added `formula` block: 3-row composition table + 3-step sublingual
  protocol + `journalHref`.
- Added `faq` array: 6 items with `journalLink` flags.
- `contrast.eyebrow` updated to "The mechanism" (was "The difference").
- Exported `FAQItem` type for use in `FAQAccordion`.

**`src/app/(shop)/products/[slug]/page.tsx` rewritten:**
Old structure: `Hero` (with StatChart) → DividerMotif → ContrastCardPair
(with chartVariant) → MissionStatement → DividerMotif → PrincipleGrid →
checkout CTA.
New structure: `ProductHero` → `ContrastCardPair` (with `footnote` prop,
no `chartVariant`) → Formula section (inline, 2-col composition +
protocol) → `PrincipleGrid` → `PuritySection` → `FAQAccordion` → purchase
CTA (with price + attributes).
- `Hero`, `StatChart`, `MissionStatement`, `DividerMotif` imports removed
  from this page only — components not deleted.
- `id="mechanism"` moved to wrap `ContrastCardPair` (was on
  `MissionStatement`).
- `footnote` passed to `ContrastCardPair`: PMID 21322821 citation +
  "Read more in the Journal →" link.

`tsc --noEmit` clean.

## [2026-07-02] phase | ProductHero — quantity selector, trust spec grid, checkout ?qty pre-fill

Follow-up to the product page rebuild in the same session. Replaced the
static price display in `ProductHero` with an interactive 3-option quantity
selector and wired the CTA through to checkout with a `?qty=N` param.

**`src/lib/copy/products.ts`:**
- Added `QuantityOption` interface (`qty`, `label`, `price`, `perUnit`,
  optional `saveTag`). Exported.
- Added `quantityOptions: QuantityOption[]` to `ProductData`.
- Populated `neurodrive` entry with 3 tiers: 1 bottle $120, 2 bottles $220
  (Save $20), 3 bottles $300 (Save $60).
- `hero.price` field retained — still referenced in the purchase CTA at
  the bottom of the product page.

**`src/components/ui/ProductHero.tsx` rewritten as `"use client"`:**
- Removed `price: string` prop. Added `quantityOptions: QuantityOption[]`.
- `useState(0)` tracks selected tier index; `selected` derives current option.
- Right column layout — 10 items top to bottom: eyebrow → H1
  (`text-[36px] md:text-[clamp(44px,4vw,56px)]`) → subhead
  (`max-w-[460px]` inner constraint) → attributes → trust spec grid →
  divider → quantity selector → selected price + per-unit → CTA → secondary
  anchor.
- Trust spec grid: 2-col (`auto auto`), 4 hardcoded rows (PURITY / LEGAL
  STATUS / CARRIER / DOSE). Uses `React.Fragment` with `key` so each row
  produces two grid cells without a wrapper div breaking the grid.
- Quantity selector: `grid-cols-3`, unselected (`border-border bg-card`) /
  selected (`border-ink bg-ink text-page`). `saveTag` at 9px,
  `text-accent` / `text-accent-bright` depending on selection state.
- CTA: hardcoded label "Order NeuroDrive →", href `${ctaHref}?qty=${selected.qty}`.

**`src/app/(shop)/products/[slug]/page.tsx`:**
- `<ProductHero>` call: removed `price` prop, added
  `quantityOptions={product.quantityOptions}`.

**`src/app/(shop)/checkout/page.tsx`:**
- `useSearchParams()` reads `?qty` param. Requires Suspense boundary —
  existing page logic moved into `CheckoutInner`; `CheckoutPage` export is
  now a Suspense wrapper with a mono "Loading..." fallback.
- `EMPTY` constant moved inside `CheckoutInner`; uses `initialQty`
  (whitelisted against `["1","2","3","4","5"]`, falls back to "1") so the
  quantity select pre-fills from the CTA link.

`tsc --noEmit` clean.

## [2026-07-03] decision | Legal pages — Terms, Privacy, Research Use Only, Disclaimer

Added four legal pages under `/legal/*` and a shared `LegalPageShell` component.

**Files created / updated:**
- `src/components/layout/Footer.tsx` — rewritten to two named columns
  (Company, Legal) replacing the old generic FOOTER_COLUMNS pattern.
  Legal column links to all four new pages.
- `src/components/layout/LegalPageShell.tsx` — new shared Server Component
  shell (eyebrow, h1, last-updated dateline, divider, prose wrapper with
  Tailwind arbitrary-property styles).
- `src/app/(marketing)/legal/terms/page.tsx`
- `src/app/(marketing)/legal/privacy/page.tsx`
- `src/app/(marketing)/legal/research-use/page.tsx`
- `src/app/(marketing)/legal/disclaimer/page.tsx`
- `docs/wiki/decisions/0011-legal-pages.md` — ADR recording key positions
  encoded (no card payment, minimal cookies, WADA note, GDPR/CCPA).

**⚠ All legal pages require legal review before launch** — flagged in ADR 0011
and in commit message. AI-drafted templates only.

## [2026-07-03] setup | Journal MDX pipeline — full stack implementation

Implemented the complete MDX pipeline for `/blog` (NORA Journal).

**Packages installed:** `gray-matter`, `next-mdx-remote`, `rehype-slug`, `reading-time`

**Files created:**
- `content/journal/mechanism/what-is-an-actoprotector.mdx` — first article (test content)
- `src/lib/journal.ts` — TypeScript library: recursive `.mdx` file walker, frontmatter parser, `getAllArticles()`, `getArticleBySlug()`, `getAllSlugs()`, `formatDate()`, `CATEGORY_LABELS`
- `src/components/journal/StudyCite.tsx` — MDX component for inline study citations with PubMed links
- `src/components/journal/ForumVoice.tsx` — MDX component for forum/community quotes
- `srctml/components/journal/mdx-components.tsx` — central MDX component registry
- `src/app/(blog)/blog/[slug]/page.tsx` — dynamic article page; `compileMDX` from `next-mdx-remote/rsc`; `rehype-slug`; `generateStaticParams`; OG metadata

**Files updated:**
- `src/app/(blog)/blog/page.tsx` — article listing with category badge, date, read-time, description

Build clean: 18 static pages including `/blog` and `/blog/what-is-an-actoprotector`.

## [2026-07-03] phase | Phase 1.5 closed — all items complete

Phase 1.5 ("Site completeness") is done. Anton called it externally
presentable. Final state of all items:

| Item | Status |
|------|--------|
| Header (SVG logo, nav restructure, cart icon) | ✅ Done |
| Home page (ReleaseCatalog, ContrastCardPair, citation footnote, CTA) | ✅ Done |
| Product page (ProductHero, quantity selector, trust signals, PuritySection, FAQAccordion) | ✅ Done |
| Checkout (two-column layout, payment method selector, dynamic pricing, promo stub) | ✅ Done |
| About page | ✅ Done |
| Contact page | ✅ Done |
| Footer (Company + Legal columns) | ✅ Done |
| Legal pages × 4 (LegalPageShell, /legal/terms, /legal/privacy, /legal/research-use, /legal/disclaimer) | ✅ Done ⚠ legal review required (ADR 0011) |
| Journal MDX pipeline | ✅ Done |
| Journal writing rules | ✅ Done |
| Journal articles (8) | ✅ Done |
| Mobile responsiveness pass | ✅ Done |

**Phase 2 begins next session.**

## [2026-07-03] setup | Phase 2 planning — wiki scaffolded

- Created `docs/wiki/phase-2-implementation-plan.md` — 5-task breakdown
  for Phase 2 (DB, checkout action, email, NowPayments, admin panel).
- Created ADR 0012 — confirms Neon + Drizzle choice.
- Updated `docs/wiki/roadmap.md` — Phase 1.5 marked done; Phases 2/3/4
  merged into a single Phase 2 "Backend MVP"; Phase numbering updated.
- Updated `docs/wiki/architecture/data-model.md` — Phase 2 MVP schema
  documented; future normalized schema demoted to Phase 3+ planning section.
- Updated `docs/wiki/index.md` — planning section updated.
- Updated `CLAUDE.md` — active task pointer changed from Phase 1.5 to Phase 2.

**Already done before Phase 2 coding begins:**
- Resend domain `noraalliance.com` verified (us-east-1 region).
- `RESEND_API_KEY` in Vercel env (Production + Preview + Development).

**Not done — Anton's prerequisites before certain tasks:**
- SPF/DKIM DNS records on Namecheap (needed before Task 2.3 email
  delivery can be tested).
- NowPayments account + `NOWPAYMENTS_API_KEY` (needed before Task 2.4).
- `POSTGRES_URL` + `POSTGRES_URL_NON_POOLING` copied to `.env.local`
  (needed before Task 2.1 — auto-created by Vercel Neon integration).

## [2026-07-03] phase | Task 2.1 — Neon + Drizzle foundation

- Installed: drizzle-orm, @neondatabase/serverless, drizzle-kit, nanoid
- Created src/lib/db/schema.ts — orders table with status + payment_method enums
- Created src/lib/db/index.ts — Neon HTTP driver, POSTGRES_URL
- Created drizzle.config.ts — uses POSTGRES_URL_NON_POOLING for migrations
- Added db:push and db:studio scripts to package.json (node --env-file=.env.local
  prefix — drizzle-kit doesn't auto-load .env.local, Node 22 --env-file handles it
  without adding dotenv-cli)
- Updated .env.local — added POSTGRES_URL / POSTGRES_URL_NON_POOLING aliases
  pointing at existing Neon connection strings (DATABASE_URL / DATABASE_URL_UNPOOLED)
- Created .env.local.example
- npm run db:push — orders table + enums created in Neon
- tsc --noEmit clean

## [2026-07-03] phase | Task 2.1 deviation — db scripts use node --env-file

drizzle-kit doesn't auto-load .env.local (only .env). Scripts use
`node --env-file=.env.local node_modules/.bin/drizzle-kit push` instead
of bare drizzle-kit push. Uses Node 22's native --env-file flag, no
dotenv-cli needed. Intent of the plan preserved.

## [2026-07-03] phase | Task 2.2 — Checkout Server Action + order persistence

- Created src/app/actions/submitOrder.ts — validates form, inserts order
  to DB via Drizzle, redirects to /checkout/success?ref=[id]
- Prices canonical on server (QUANTITY_PRICES map in cents), never trusted from client
- Crypto discount (10%) calculated server-side
- Created src/app/(shop)/checkout/success/page.tsx
- Wired checkout form action={submitOrder}; removed dead handleSubmit +
  Confirmation component; added hidden qty/paymentMethod inputs; added
  name="promoCode" to promo input
- submitOrder return type is Promise<void> (void on validation failure,
  redirect() on success) — required by form action prop type; HTML
  required attributes handle client-side validation

## [2026-07-03] phase | Task 2.2 deviation — submitOrder returns void

Server Action typed as (formData: FormData) => Promise<void> to satisfy
Next.js form action prop typing. Early-return validation objects omitted;
HTML required attributes guard normal users. useActionState in Task 2.5
will add proper error feedback.

## [2026-07-03] phase | Task 2.3 — Resend email templates

- Installed: resend
- Created src/lib/email/templates.ts — customer confirmation + ops alert HTML
- Created src/lib/email/send.ts — sendOrderEmails() via Promise.allSettled
- Wired into submitOrder.ts after DB insert (before redirect)
- ADMIN_EMAIL env var already in .env.local; add to Vercel env
  (Production + Preview + Development) before deploying
- Note: emails won't deliver reliably until SPF/DKIM DNS records are live
  on Namecheap (prerequisite documented in phase-2-implementation-plan.md)

## [2026-07-03] lint | Fix env var names in Phase 2 plan — Vercel Neon naming

Corrected NEON_DATABASE_URL → POSTGRES_URL / POSTGRES_URL_NON_POOLING
throughout phase-2-implementation-plan.md to match what Vercel's Neon
integration actually creates. Added RESEND_API_KEY to .env.local.example.
No other files changed.

## [2026-07-04] phase | Task 2.3b — order number + UTM tracking

- Schema: added order_number (unique, NR-XXXXXXXX format), utm_source,
  utm_medium, utm_campaign, utm_content, utm_term, traffic_type columns
- src/lib/order-number.ts: generateOrderNumber() via nanoid custom alphabet,
  deriveTrafficType() → "paid" | "referral" | "direct"
- src/components/UTMCapture.tsx: client component, reads searchParams,
  stores to sessionStorage on any page with UTM params
- src/app/layout.tsx: UTMCapture wrapped in Suspense, rendered before NavBar
- Checkout page reads sessionStorage UTM on mount, passes via hidden inputs
- submitOrder.ts: generates order number + traffic type server-side,
  stores all UTM fields in DB; redirect now includes ?order= param
- Email templates: order number prominent in customer email (below h1 +
  first summary table row); ops email shows traffic type (colour-coded)
  + full UTM breakdown; ops subject includes order number
- UTM convention: utm_campaign=campaign, utm_content=ad set, utm_term=creative

## [2026-07-04] phase | Task 2.4 — NowPayments crypto invoice integration

- Created src/lib/nowpayments.ts — createInvoice() via NowPayments REST API
- submitOrder.ts: crypto path creates invoice after DB insert + emails,
  updates order with invoice_id + payment_url, redirects to hosted page
- Redirect error re-thrown in catch block (Next.js redirect() throws internally)
- Fallback: if NowPayments API fails, order is already saved + ops alerted —
  falls through to normal success page, ops arranges manually
- NEXT_PUBLIC_BASE_URL env var added for success/cancel URL construction
- Webhook (IPN) for automated status update → deferred to post-Phase 2

## [2026-07-04] fix | NowPayments webhook — ipn_callback_url + recursive HMAC sort

Bug 1: ipn_callback_url was missing from createInvoice() body — NowPayments
requires it per-invoice (dashboard URL alone is not sufficient for Invoice API).
Added to createInvoice params and wired from submitOrder.ts using NEXT_PUBLIC_BASE_URL.

Bug 2: HMAC signature verification used shallow Object.entries sort instead of
recursive sortObject as specified in NowPayments docs. Fixed with sortObjectRecursive().

## [2026-07-04] phase | Task 2.5 — Auth.js + admin panel

- Installed: next-auth@beta, bcryptjs
- src/lib/auth.ts — NextAuth v5, Credentials provider, bcrypt verify,
  JWT sessions, supports comma-separated ADMIN_EMAIL
- src/app/api/auth/[...nextauth]/route.ts — handlers export
- proxy.ts (project root) — protects /admin/* routes (Next.js 16: middleware.ts
  renamed to proxy.ts), redirects unauthenticated requests to /admin/login
- src/app/(admin)/admin/login/page.tsx — client login form
- src/app/(admin)/admin/page.tsx — orders list table, sign out
- src/app/(admin)/admin/orders/[id]/page.tsx — order detail + status update
- src/app/actions/updateOrderStatus.ts — Server Action with revalidatePath
- New env vars: NEXTAUTH_SECRET, NEXTAUTH_URL, ADMIN_PASSWORD_HASH
- docs/wiki/roadmap.md — Phase 2 marked done

## [2026-07-07] decision | Task 2.5 fix — middleware naming bug

Root cause: In Next.js 16, `proxy.ts` is the network-boundary Node.js proxy file —
NOT for auth/redirects. Auth interception belongs in `middleware.ts` (Vercel Routing
Middleware, platform-level, Edge-compatible). The original proxy.ts was using the
wrong file type for auth. Additionally fixed two matcher bugs: `/admin/:path*` did not
protect the `/admin` index route, and `/admin/login` was matched causing an infinite
redirect loop. New matcher: `["/admin", "/admin/((?!login$).*)"]`. AUTH_SECRET
documented in .env.local.example. Admin auth now functional. Phase 2 complete.

## [2026-07-07] fix | Admin login debugging session — three bugs fixed, auth confirmed working

Three separate issues diagnosed and resolved in one session:

**Bug 1 — Login page freeze on password field (Chrome only)**
Root cause: `"use client"` + `signIn` from `next-auth/react` initialises
client-side session polling without a SessionProvider present in the tree.
Browser password-manager detection on the password field tipped the pending
async work into a visible freeze. Firefox was unaffected (different
extension/clipboard handling). Fix: converted login/page.tsx to a Server
Component + Server Action using `signIn` from `@/lib/auth` — same pattern
already used in admin/page.tsx for signOut. Zero client-side auth JS remains.

**Bug 2 — Marketing shell loaded on admin pages**
NavBar (with CartIcon/useCart), UTMCapture (useSearchParams), and Footer
were rendering on every /admin/* page because no (admin)/layout.tsx existed.
Fix: created MarketingShell client component that checks usePathname() and
skips rendering Nav/Footer/UTMCapture when pathname starts with /admin.
Live DOM confirmed: 39 total nodes on login page, no injected extension nodes.

**Bug 3 — ADMIN_PASSWORD_HASH mismatch / silent login failure**
Root cause diagnosed via live browser test: wrong creds → ?error=invalid
(proving NEXTAUTH_SECRET + full auth path work); therefore real-login
failure was a credential-value mismatch. Two hardening fixes added to
authorize() in auth.ts: (a) hash is .trim()'d — a trailing newline/space
pasted into Vercel env vars makes bcrypt.compare() silently return false;
(b) email match is now case-insensitive (both sides lowercased). Correct
ADMIN_PASSWORD_HASH generated via bcryptjs in project node_modules,
pasted into Vercel Production env, redeployed. Login now works.

## [2026-07-07] decision | Task 3.2b — Customer auth switched to email + password

Magic-link (Resend Email provider + custom Drizzle adapter) replaced with
Credentials + bcrypt. `customer-auth-adapter.ts` deleted — Credentials provider
needs no adapter. `verificationTokens` repurposed for password reset tokens
(one-time, 1-hour expiry). `users.passwordHash` column added (nullable), `db:push`
clean. Auth emails now from `auth@noraalliance.com`. Pages: `/auth/signin` (updated
with password field + forgot-password link), `/auth/register`, `/auth/reset-password`,
`/auth/reset-password/[token]`. `verify-request` page deleted. ADR 0013 updated.

## [2026-07-07] phase | Task 3.2 — Customer auth: magic link via Resend

Separate NextAuth instance (`basePath: /api/auth/customer`, custom cookie
`nora-customer-session` — prevents overwriting admin's `next-auth.session-token`).
Resend Email provider with branded magic-link HTML email. Custom Drizzle adapter
(`src/lib/customer-auth-adapter.ts`) — no `@auth/drizzle-adapter` to avoid schema
mismatch; adapter interface met directly via `emailVerified` + `image` property names
on users table. Schema: `emailVerifiedAt` → `emailVerified` property rename (no DB
diff) + `image` column added, `db:push` clean. Sign-in page at `/auth/signin`,
verify-request at `/auth/verify-request`. Session type augmented in
`src/types/next-auth.d.ts`. ADR 0013 written.

## [2026-07-07] phase | Task 3.1 — Customer accounts DB schema

Added: `users` table (id nanoid PK, email unique, name, email_verified_at,
created_at), `verification_tokens` table (identifier, token unique, expires —
Auth.js Email provider compatibility), and `user_id` nullable FK column on
`orders` (references users.id — guest checkout stays supported; enables soft
link between guest order and later-created account by same email). `db:push`
verified clean — three changes applied against Neon DB.

## [2026-07-09] phase | Task 3.3 — Email verification, auth redirect fixes, account button

Email verification on registration: `verificationTokens` reused with `verify:` prefix
on the identifier to distinguish from password-reset tokens. `registerCustomer` and
`resetPassword` no longer auto sign-in — both redirect to `/auth/signin` with
contextual banners (`registered=1`, `reset=1`, `verified=1`). New `verifyEmail`
and `resendVerificationEmail` server actions. New route `/auth/verify-email/[token]`
— server component that calls `verifyEmail` and immediately redirects. Sign-in page
now pre-checks `emailVerified` before calling `customerSignIn` and shows a resend
form on `EMAIL_NOT_VERIFIED`. `AccountButton` added to NavBar (both desktop and
mobile) — user icon with accent dot when logged in, plain icon linking to signin when
logged out; invisible placeholder during session load prevents layout shift.
`CustomerSessionProvider` wraps the layout so `useSession` works client-side with
`basePath=/api/auth/customer`.

## [2026-07-09] phase | Task 3.4 — Sign-in popover on AccountButton

AccountButton now renders an inline sign-in popover when not authenticated.
`signIn()` from `next-auth/react` uses the `SessionProvider` basePath
(`/api/auth/customer`) automatically — no manual basePath needed at the call
site. `redirect: false` returns a result object for in-place error handling
without a full-page navigation. The standalone `/auth/signin` page is retained
as a fallback for status banners (registered, verified, reset).

## [2026-07-09] phase | Task 3.5 — Customer account pages

`/account`, `/account/orders`, `/account/orders/[id]` implemented under the
`(customer)` route group. Auth gate in `account/layout.tsx` — unauthenticated
requests redirect to `/auth/signin?callbackUrl=/account`. Orders matched by
`session.user.email` so guest orders placed before account creation are visible
once a user registers with the same email. Ownership check on the detail page
(`WHERE id = ? AND email = ?`) prevents cross-user access. `STATUS_LABELS` and
`STATUS_COLORS` extracted to `src/lib/order-status.ts` and shared across all
three pages.

## [2026-07-09] phase | Task 3.6 — Edge middleware protection for /account/* routes

`authorized` callback in `auth.config.ts` scoped to admin routes only (was:
all matched routes) — prevents unauthenticated `/account` visitors being
redirected to `/admin/login`. `middleware.ts` switched from bare `auth` export
to `auth(handler)` form so customer-session check runs inside the same function.
`/account/*` now protected via `getToken` against the `nora-customer-session`
cookie. Matcher expanded to include `/account` and `/account/:path*`.

Also migrated `middleware.ts` → `proxy.ts` per Next.js 16 deprecation (`edge`
runtime dropped; proxy defaults to Node.js). Default export from `auth(handler)`
is valid per proxy.ts file convention.

## [2026-07-09] phase | Task 3.7 — Post-checkout account upsell + order-user linking

`submitOrder` now calls `customerAuth()` and sets `userId` on the order row
when a session exists. `registerCustomer` extracts the nanoid into `newUserId`
and runs a bulk `UPDATE orders SET user_id = ? WHERE email = ? AND user_id IS NULL`
immediately after user creation — retroactively linking all guest orders placed
with that email. Checkout success page now branches on session: guests see a
"Create account" upsell card; signed-in users see a "View in my orders" link.
Phase 3 complete. Roadmap updated.

## [2026-07-10] phase | Phase 4 — Fulfilment & checkout validation complete

Six tasks completed across multiple Claude Code sessions:

**Task 4.1** — Schema: added `trackingNumber`, `trackingCarrier`, `shippedAt`,
`followUpSentAt` columns to orders table. `db:push` clean.

**Task 4.2** — Admin shipping: carrier dropdown (Укрпошта default) + tracking
number input on admin order detail page. `markOrderShipped` Server Action sets
status to `fulfilled`, saves tracking data, sends shipping confirmation email
via Resend (from orders@noraalliance.com) with tracking link.

**Task 4.3** — Customer tracking card on `/account/orders/[id]` — shows carrier,
tracking number (with copy button), external tracking link, shipped date.
Rendered only when trackingNumber is set.

**Task 4.4** — Phone validation at checkout using `libphonenumber-js`. Country
calling code prefix displayed. Validates on blur against selected country.

**Task 4.5** — Country dropdown (primary markets first, then alphabetical) +
postal code regex validation per country + conditional State/Province field.

**Task 4.6** — Google Places Autocomplete for checkout address. Uses
`PlaceAutocompleteElement` (new API, March 2025+). Lazy-loaded via
`@googlemaps/js-api-loader`. Auto-fills city, state, postal code, country on
place selection. Required enabling both Maps JavaScript API and Places API (New)
in Google Cloud Console.

**Hotfix** — Migrated from deprecated `google.maps.places.Autocomplete` to
`PlaceAutocompleteElement` after discovering new API keys (post March 2025) are
blocked from using the legacy Autocomplete class. Also fixed RefererNotAllowed
error by correcting HTTP referrer restrictions in Google Cloud Console.

**Scope decisions:**
- AfterShip webhook integration removed from scope (overkill at launch volume)
- Post-delivery follow-up cron deferred (Vercel free plan, no community)
- `followUpSentAt` column added proactively to avoid future migration

ADRs 0014 (manual tracking approach), 0015 (Google Places), 0016 (follow-up
cron deferred) recorded. Roadmap updated: old Phase 4 (referral system) pushed
to Phase 5; growth/optimization pushed to Phase 6.

## [2026-07-11] phase | Phase 5 Task 5.1 — Referral schema

Schema additions only — no UI or logic.

**New tables:**
- `referral_codes` — one row per user; `code` unique ("NORA-XXXXXX"); `active` bool.
- `discount_ledger` — reward/credit lifecycle per user; `source` ("referral_reward" | "promo"); `status` ("available" | "redeemed" | "expired"); `expires_at` nullable; `discount_pct` int.
- `referrals` — junction: referral_code → referred order → referrer reward. `referrer_reward_id` set when reward entry created on `paid`.

**New `orders` columns:** `referral_code_used` (text snapshot), `referral_discount_pct` (int), `discount_ledger_id` (FK → discount_ledger.id).

**Import:** added `boolean` to `drizzle-orm/pg-core` imports.

`drizzle-kit push` run clean against Neon. ADR 0017 recorded (symmetrical 10%/10% model, no customer_tiers at launch). Data model wiki updated. Roadmap updated.

## [2026-07-11] decision | Phase 5 Task 5.2 — Referral code generation on registration

- `src/lib/referral.ts` — `generateReferralCode()` produces "NORA-XXXXXX" codes from a 32-char alphabet (I/O/0/1 excluded to avoid visual ambiguity).
- `registerCustomer` (customerAuth.ts) — after user insert, generates a code with up to 5 collision retries and inserts into `referral_codes`. One code per user, created at registration time.
- `scripts/backfill-referral-codes.ts` — one-time script to generate codes for existing users; run with `npx tsx --env-file=.env.local scripts/backfill-referral-codes.ts`.
- Removed `src/lib/referrals/.gitkeep` (placeholder from Phase 0 scaffold).
- TypeScript: clean (no errors).

## [2026-07-11] decision | Phase 5 Task 5.3 — Capture ?ref= param to sessionStorage

Extended `UTMCapture.tsx` to also read `?ref=` from the URL and store it in
`sessionStorage` as `nora_referral_code`. Three lines added to the existing
`useEffect` — same pattern as UTM capture. No validation on capture; validation
happens at checkout (Task 5.4). No new files or components.

## [2026-07-11] decision | Phase 5 Task 5.4 — Checkout referral discount

- `src/app/api/referral/validate/route.ts` — `GET ?code=&email=` returns `{ valid: boolean }`. No auth required. Checks `referral_codes.active=true`, rejects self-referral via email comparison against code owner.
- `checkout/page.tsx` — reads `nora_referral_code` from sessionStorage on mount; validates via API route on email blur; shows "Referral discount (10%)" line in `OrderSummary` when valid; shows "Invalid referral code" when invalid. Hidden input sends code only when `referralValid === true`.
- `submitOrder.ts` — server-side re-validates code against DB (self-referral check via session `userId`); computes `referralDiscount = pricing.total * 10%`; stores `referralCodeUsed` and `referralDiscountPct` on order. Referrer reward creation deferred to Task 5.5.
- TypeScript: clean.

## [2026-07-11] decision | Phase 5 Task 5.5 — Referrer reward on order payment

- `src/lib/referral-reward.ts` — `createReferrerReward(orderId)`: looks up `referralCodeUsed` on order, finds code record, checks idempotency via `referrals.referredOrderId`, then inserts `discount_ledger` entry (10%, "available", no expiry) and `referrals` record. Returns early if already processed.
- `updateOrderStatus.ts` — calls `createReferrerReward` with a catch guard when status transitions to "paid" or "fulfilled". Admin setting fulfilled directly (skipping paid) also triggers reward.
- `nowpayments/route.ts` — `createReferrerReward` added to `Promise.allSettled` alongside the confirmation emails. Failures are swallowed and don't block webhook response.
- Referrer notification email deferred (outside Phase 5 scope).
- TypeScript: clean.

## [2026-07-11] decision | Phase 5 Task 5.6 — Auto-apply referrer reward at checkout

- `src/app/api/referral/rewards/route.ts` — `GET /api/referral/rewards` returns available `discount_ledger` entries for the logged-in customer (empty list for guests).
- `checkout/page.tsx` — fetches rewards on mount (separate `useEffect`); stores first available reward as `availableReward` state; shows "Referral reward (10%)" line in `OrderSummary` when applicable; hidden input `rewardId` sent only when reward is active and no referral discount applies (mutual exclusivity). `rewardDiscount = 10% of basePrice`, drops to 0 when `referralValid === true`. Total stays stable during email-blur referral validation.
- `submitOrder.ts` — reads `rewardId`; server-validates against DB (ownership + status="available"); marks ledger "redeemed" with `redeemedOrderId` BEFORE order insert; applies `rewardDiscount = discountPct% of pricing.total`; saves `discountLedgerId` on order row.
- Stacking: crypto + (referral XOR reward) = max 20%. Referral takes precedence if both present.
- TypeScript: clean.

## [2026-07-11] phase | Phase 5 complete — Referral System

All seven tasks shipped in one session:

**5.1** Schema — `referral_codes`, `referrals`, `discount_ledger` tables + three `orders` columns. `db:push` clean.
**5.2** Code generation — `generateReferralCode()` (NORA-XXXXXX, 32-char unambiguous alphabet); hooked into `registerCustomer`; backfill script for existing users.
**5.3** Capture — `UTMCapture.tsx` extended to write `?ref=` to `sessionStorage["nora_referral_code"]`.
**5.4** Checkout discount — `/api/referral/validate` route; email-blur validation; 10% discount line in `OrderSummary`; server-side re-validation + `referralCodeUsed`/`referralDiscountPct` saved on order.
**5.5** Referrer reward — `createReferrerReward()` idempotent; fires on `paid`/`fulfilled` via `updateOrderStatus` and NowPayments webhook (`Promise.allSettled`).
**5.6** Reward auto-apply — `/api/referral/rewards` route; auto-applied at checkout; ledger marked "redeemed" before insert; mutual exclusivity with referral discount enforced client + server.
**5.7** Dashboard — `/account/referrals`: code + share link with copy buttons, how-it-works steps, available rewards, referral history table (masked emails, order/reward status). `CopyButton` client component. Referral card added to `/account`.

## [2026-07-12] lint | Phase 5 post-audit hotfix

Five issues found and fixed in one session:

1. **Dynamic reward %** (`checkout/page.tsx`) — `rewardDiscount` was hardcoded to `10%`; now uses `availableReward.discountPct / 100`. Reward label in `OrderSummary` updated to `{availableReward?.discountPct ?? 10}%`.
2. **Race condition on direct `?ref=` nav** (`checkout/page.tsx`) — added URL fallback in mount `useEffect`: if `sessionStorage["nora_referral_code"]` is empty (UTMCapture parent effect hasn't run yet), reads `ref` directly from `searchParams`.
3. **Collision retry exhaustion** (`customerAuth.ts`) — `db.insert(referralCodes)` moved inside the retry loop; a `codeInserted` flag guards the error log path. Previously the last colliding code was inserted unconditionally, causing a unique constraint violation.
4. **Email discount breakdown** (`templates.ts`) — `orderConfirmationCustomer` now conditionally renders a "Referral discount" row and a "Reward applied" row before Total. `orderAlertOps` gets "Referral code" and "Reward used" rows after the promo code row.
5. **Atomicity gap** (`submitOrder.ts`) — reward ledger is now marked `redeemed` AFTER `db.insert(orders)` succeeds, preventing reward loss on order-insert failure.

Phase 5 marked complete in roadmap. CLAUDE.md updated to Phase 6.

## [2026-07-13] phase | Phase 6A — Analytics infrastructure complete

- Installed Vercel Analytics + Speed Insights
- Added GTM, Microsoft Clarity, Meta Pixel client-side scripts to root layout
  via `next/script` with `afterInteractive` strategy
- Created `src/lib/analytics/client.ts` — unified `trackEvent()` for GTM dataLayer +
  fbq + Clarity custom tags
- Created `src/lib/analytics/server.ts` — `trackServerEvent()` for Meta CAPI +
  GA4 Measurement Protocol, integrated into `submitOrder` and NowPayments webhook
- Created `src/lib/analytics/types.ts` — Window interface extensions for fbq/clarity/dataLayer
- Added `app/sitemap.ts` (dynamic, all public routes) and `app/robots.ts`
- Six new env vars: `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_CLARITY_ID`,
  `NEXT_PUBLIC_META_PIXEL_ID`, `META_CAPI_ACCESS_TOKEN`, `GA4_MEASUREMENT_ID`, `GA4_API_SECRET`
- ADR 0018 recorded

## [2026-07-13] phase | Phase 6B — DR landing page `/go` initial build

- Created 17-section DR landing page at `app/go/` with custom layout (no NavBar/Footer)
- Sections S00–S16: TopBar, Hero, SocialProofBar, PainSection (PAS framework),
  UgcProof, BenefitIcons, ValueProp1-3, Mechanism, SocialProof3-4,
  Differentiators, TrustBar, FAQ, FinalCTA, Footer
- Shared components: HeroCarousel, CtaButton, LpSection, FaqAccordion,
  StickyMobileCta, BenefitIcon, ImagePlaceholder, VideoPlaceholder
- All CTAs fire `trackEvent('cta_click', { location })` via analytics client
- Approved hero headline: "Stop Running on Empty and Feel Mentally Clear All Day..."
- No money-back guarantee (research chemicals standard)
- ADR 0019 recorded

## [2026-07-14] phase | Phase 6B — Landing page asset integration

- Integrated 11 generated images into `public/go/`: hero carousel (4 slides),
  before/after card, mechanism diagrams (2), comparison table, product detail,
  final CTA background, desk bottle
- Rewrote S02 (SVG badge icons), S05 (SVG benefit icons), S08 (diagram images),
  S10 (comparison table image), S11 (SVG trust badges), S15 (background image + overlay)
- HTML/CSS reference assets converted to Tailwind JSX (quote cards, badge strips, icon bars)
- UGC video slots remain as VideoPlaceholder — production pending

## [2026-07-14] phase | Phase 6B — Evidence visuals replace lifestyle photos

- S06: caffeine-vs-bromantane daily cognitive profile timeline (full-width)
- S07: product documentary shot (desk-bottle.png, dark moody aesthetic)
- S12: dual-action mechanism diagram (pro-cognitive + anxiolytic pathways)
- Decision: evidence-based visuals over lifestyle photos for target audience
  (rational optimizers trust data > stock photos)

## [2026-07-14] phase | Phase 6B — Landing page amplification pass

- S01 Hero: carousel enlarged (55/45 grid, 4:5 aspect), images changed to object-contain
- S03: text enlarged (text-lg/xl), bold emphasis lines scaled up, before/after image full-width
- S06, S12: changed from side-by-side grid to full-width image above text (data-heavy visuals
  need full width for readability)
- S07: grid rebalanced to 50/50, image in fixed-height container with object-cover
- S04, S09, S13: all quote sections changed from 3-col grid to single-column full-width cards
  with text-lg/xl — social proof must bombard, not whisper

## [2026-07-15] phase | Phase 6B — Premium visual redesign of `/go`

- Claude Design (Fable model) connected to GitHub repo, produced full redesign
  mockup with Tailwind handoff spec
- Desktop mockup: `docs/raw/design/Redesign.dc.html`
- Mobile mockup: `docs/raw/design/Redesign Mobile.dc.html`
- Handoff spec: `docs/raw/design/handoff-spec.md` (237 lines, exact Tailwind
  classes for every section + component, desktop and mobile)
- Design direction: bold premium (Aesop/Seed/Eight Sleep/Linear level)
- Key visual additions: noise grain textures, gradient CTAs with hover lift,
  glass-frame image mounts, teal radial glow accents, poster-frame video
  placeholders with glass play button, CSS grid-rows FAQ animation,
  140px section rhythm, offset teal outline on S07 product photo
- Custom CSS utilities added to globals.css: noise-overlay, cta-gradient,
  teal-glow, teal-hairline, image-frame, image-frame-teal, cta-outline-dark,
  quote-card, section-heading-dash
- ADR 0020 recorded
- Implementation prompt prepared for Claude Code (10-commit rollout per
  handoff spec commit order)

## [2026-07-15] decision | Claude Design re-enters workflow for `/go`

- ADR 0007 ("Claude Design retired") superseded for `/go` page only
- Claude Design used for visual design passes, Claude Code for implementation
- Main site design system remains locked and unchanged

## [2026-10-21] decision | NORA joins shared nootropics video channel (ADR 0021)

- Cross-project decision made in the isrib-next session (canonical: isrib-next ADR 0022).
  NORA mirrored as [ADR 0021](./decisions/0021-shared-nootropics-video-channel.md).
- One faceless channel, The Synthesis Lab ("nootropics through a chemist's eyes"), covering
  nootropics broadly. Platforms carry no shop links. A neutral-domain email opt-in feeds an
  interest-tagged list, and the soft CTA to NORA lives in emails only.
- NORA guardrails carry over: ADR 0003 (no Soviet origin as primary hook), the six beliefs,
  "restore, don't stimulate". Added: no sports-performance angle, mandatory affiliation
  disclosure. Site/journal voice unchanged; no platform scope change (ADR 0004 intact).
- Open: the bromantane routing rule (isrib.shop also sells bromantane); the UTM convention.

## [2026-10-22] decision | Shared channel named NeuroBench; moved to own project

- Channel = **NeuroBench**; canonical docs now in `~/Documents/NeuroBench` (ADR 0005/0006 there). NORA ADR 0021 updated with a pointer. No NORA platform change.

## [2026-11-01] decision | NeuroDrive formulation updated (ADR 0022)

- New formulation: bromantane 80 mg/ml, peppermint oil 0.15% (was 0.1%), Tween 80 0.1% (new), in MCT oil. Recorded in [ADR 0022](./decisions/0022-formulation-peppermint-tween80.md).
- Updated the product page composition table (`src/lib/copy/products.ts`), `product/overview.md` and `docs/go-v2-claims-to-confirm.md`. Bromantane concentration and dosing are unchanged.
- Live `/go` badge "One Ingredient" changed to "Single compound" with Anton's approval, matching `/go-v2`.

## [2026-11-18] ingest | Launch sales strategy created

- Created [`marketing/sales-strategy-launch.md`](./marketing/sales-strategy-launch.md) —
  comprehensive salesmaxxing playbook for first batch launch.
- Covers: pre-launch hype (waitlist + Reddit seeding), paid traffic (Reddit Ads primary,
  Google Search secondary, Meta retargeting only), email automation sequences (abandoned
  checkout, post-purchase onboarding, win-back), referral system activation, NeuroBench
  channel integration, pricing/offer psychology, budget allocation ($25/day split), and
  conversion funnel metrics.
- Quick-wins list prioritized by effort-to-impact ratio.
- Updated wiki index with the new page.
- **Revised** after Anton's input: Reddit Ads removed (not available), waitlist
  removed (go straight to sales). Meta Ads promoted to primary channel, Google Search
  secondary. Affiliate program (ported from ISRIB ADR 0025) added as a core sales
  pillar: 35% commission, 15% buyer discount, partner portal, Telegram notifications.

## [2026-11-18] decision | Affiliate program ported from isrib-next (ADR 0023)

- Ported isrib-next's affiliate program: 6 new tables + 6 nullable `orders` columns,
  `src/lib/affiliate/*`, `/api/affiliate/click`, `/admin/affiliates` (+ `[id]`), `/partner`
  (magic-link login, dashboard, CSV), Telegram transport. Recorded in
  [ADR 0023](./decisions/0023-affiliate-program.md) with a table of what differs from isrib.
- Checkout: affiliate orders get the best of affiliate % vs crypto 10% and drop referral/reward;
  non-affiliate pricing unchanged. The promo field's Apply button (previously a no-op TODO) now
  validates codes. Commission is claimed on all three paid paths.
- Fixed in passing: `/go` never ran `UTMCapture`, so UTM params and `?ref=` from paid traffic
  were lost (orders would record as "direct"). `MarketingShell` now captures on every non-admin page.
- `db:push` run on production Neon the same day (with Anton's go-ahead) after a `--strict` preview
  showed additive statements only (1 enum, 6 tables, 6 nullable columns, FKs, indexes); a second
  push reports no diff and `next build` passes. Code not yet committed or deployed.
- Verified on a local `next start` of the production build: `/admin` and `/partner` gated,
  `/go?ref=` sets `nora_ref`. Checkout shows an invalid code correctly.
- Full QA the same day against production Neon (Anton approved), on a local `next start` build
  with Meta Pixel / GTM / Clarity / GA4 / CAPI blanked so no test events left the machine:
  QA affiliate `QATEST` → `/go?ref=qatest` (cookie set, 1 click, reload deduped) → self-purchase
  email rejected → 3 bottles, manual: $300 → $255, `attribution_source=link`, commission $89.25
  → signed NowPayments "finished" IPN sent twice → paid, commission claimed and emailed exactly
  once, no referral reward → partner magic link (GET doesn't consume, replay = 410), dashboard +
  CSV masked (`NR-******UJ`) → order cancelled → VOID, balance $0 → affiliate deactivated,
  code invalid, partner session cut. QA order `NR-BJC2XVUJ` stays in the DB as cancelled;
  `QATEST` stays inactive (affiliates are never deleted).
- Dev-only quirk (pre-existing, not fixed): under `next dev` the root `middleware.ts` compiles but
  never runs, so locally `/admin` serves the orders table without a session. Production is gated.
  Likely tied to the deprecated `middleware.ts` name/location in Next 16 (`src/proxy.ts`
  migration).
- Fixed: `updateOrderStatus` and `markOrderShipped` didn't re-check the admin session. Server
  Actions are reachable by direct POST, and order status now drives commission, so both now
  require `isAdminAuthed()`.
- Flagged, not fixed: `/admin` (orders list) is statically prerendered at build time, and
  `submitOrder` doesn't revalidate it, so new orders may not show there until a status change or
  redeploy.

## [2026-11-18] decision | Admin panel ported from isrib-next (ADR 0024)

- Anton asked to port isrib's admin panel and chose the full version: campaigns included, and the
  login switched to isrib's single password + signed jose cookie. Recorded in
  [ADR 0024](./decisions/0024-admin-panel-port.md).
- Auth: `src/lib/admin/auth.ts` (`ADMIN_PASSWORD`, `ADMIN_AUTH_SECRET`, cookie
  `nora_admin_session`); admin NextAuth removed; root `middleware.ts` replaced by `src/proxy.ts`,
  which fixes the dev-only gap where the gate never ran. Customer NextAuth unchanged.
- Dashboard: 30-day KPIs, revenue by month + MTD pace, attribution (traffic, UTM, affiliate,
  country), top products, orders with inline status / Mark paid / shipping, customers with LTV.
  Now `force-dynamic` (fixes the frozen, build-time order list). `updateOrderStatus` replaced by
  `setStatus`; payment-confirmed emails no longer always say "crypto".
- Campaigns: `marketing_contacts` table, contacts added on every order + a backfill button,
  broadcasts listed/tested/sent only if bound to NORA's own Resend segment (the account is shared
  with isrib.shop, whose segment isrib's code uses as a default — NORA has no default).
- Verified locally on a `next start` build: every `/admin/*` route redirects without a session,
  a forged cookie is rejected, wrong password rejected, right password signs in, all sections
  render, inline status change persisted (QA order, then reverted), log out clears the session.
  `/api/auth/session` is 404, the customer gate still redirects.
- Then, with Anton's go-ahead: `db:push` added `marketing_contacts` (one CREATE TABLE, no remaining
  diff), and a Resend segment "NORA customers" was created (id
  `7ebe3ba7-eb6a-4946-b784-7358acfb0d1a`, now `RESEND_SEGMENT_ID` in `.env.local`).
  `/admin/campaigns` renders locally: 0 contacts, 0 NORA broadcasts, 2 broadcasts on other
  segments hidden. Not run: "Sync contacts from orders" (adds real customers to Resend — Anton's
  call) and any campaign send.

## [2026-11-26] phase | NeuroDrive box photo added to the product page

- The retail box stock photo is now the first image in the product hero, with the bottle second.
  Thumbnails under the main image switch between them.
- The supplied JPG had a fake checkerboard baked in as its "transparent" background. The box was
  cut out locally with a convex-hull mask, and the edges were eroded 3px to drop a light
  background fringe. The result is `public/neurodrive-box.png`.
- The first mockup Anton supplied had wrong label data (CAS, formula, IUPAC name, "HFLC"). It was
  replaced by a corrected render: CAS 87913-26-6, C16H20BrN, 306.25 g/mol, HPLC.
- `ProductHero` now takes `images: {src, alt}[]` (`hero.images` in `src/lib/copy/products.ts`)
  instead of a single `imageSrc`/`imageAlt`.
- Flagged, not fixed: the box says purity "≥ 99.2 % (HPLC)", while the site says
  "≥98% · NMR-verified". Anton needs to pick the number the lab results support.

## [2026-11-26] decision | Public site redesign: "Dark Bento" (ADR 0025)

- **How it was chosen.** Three directions were mocked up on a design canvas: A Dark Lab,
  B Editorial Light, C Bento Modern (https://claude.ai/artifact/489mEZp9xCdgGkfwqEYeQs). Anton
  picked the A + C mix.
- **Anton's choices:**
  - the headline "Nootropics you can fact-check.";
  - dark by default, with the toggle kept;
  - the whole public site in one pass.
  - Recorded in [ADR 0025](./decisions/0025-dark-bento-redesign.md).
- **Foundation:**
  - new tokens: `--color-tile`, `--radius-card` (16px) and `--radius-control` (10px); admin keeps
    the 1–3px scale;
  - motion utilities behind `prefers-reduced-motion`;
  - the theme script defaults public pages to dark, while `/go`, `/admin` and `/partner` keep
    following the OS setting;
  - `Container size="wide"`.
- **New components:** `Tile`, `Button`, `Pill`, `Ticker`, `DayCurveChart` (Day 1 / Week 4
  toggle, scrolls below 600px, labelled as a schematic), `PathwayDiagram` and `TrialWaffle`.
- **Removed components:** `Hero`, `MissionStatement`, `DividerMotif`, `ReleaseCatalog`,
  `MiniChart`, `StatChart`, and the throwaway `/test-components` page.
- **Pages:**
  - Home was rebuilt in NORA voice: a bento hero, ticker, two methods, a trial teaser, mission,
    principles and a photo CTA.
  - The product page was rebuilt: gallery stage, buy tile, mechanism charts, 76% evidence,
    formula with protocol steps, and tiles for principles, NMR and FAQ.
  - About, contact, legal, journal, cart, checkout and its success page, account and auth were
    restyled. These were class changes only, with no logic touched.
- **Fixed along the way.** The Google Places widget renders as `<gmp-place-autocomplete>`, which
  the old CSS selector never matched. It stayed white in dark mode and now follows the theme
  through `color-scheme`.
- **Verified locally:**
  - `tsc`, and `next build` passes;
  - lint shows the same 9 pre-existing problems as before, none new;
  - home and product at 1440 and 375, dark and light, with no horizontal scroll;
  - the supply selector updates the price and `?qty=`; the gallery, chart toggle, FAQ, NMR
    lightbox (incl. Esc) and mobile menu all work;
  - checkout renders in dark, with no order submitted;
  - `/go` and `/admin/login` are unchanged and still follow the OS setting.
- **Not verified:** reduced motion in a real browser. The rules are static CSS, but there is no
  emulation in the preview tool.
- **Open item:** the purity number. The box says ≥99.2% HPLC, the site says ≥98% NMR.

## [2026-11-26] phase | Purity set to ≥99.2%, scroll-in reveal, formula blocks aligned

- **Purity.** Anton set the purity claim to the box label's number. The product hero and the
  checkout summary now say "≥99.2% (HPLC) · NMR-verified" (previously "≥98%"). This closes the
  open item in ADR 0025.
- **Scroll reveal.** `src/components/layout/RevealObserver.tsx`, mounted in `MarketingShell`.
  - Every `Tile` (opt out with `reveal={false}`), plus section headings, NMR cards, the FAQ and
    journal items, now fades and slides in when its top passes 92% of the viewport. Blocks
    arriving together are staggered by 90ms.
  - Blocks that are already on screen at load are never hidden, so there's no flicker and no LCP
    delay.
  - The waffle cells and the chart draw-in stay paused until their tile is revealed.
  - Skipped with reduced motion or without JS.
  - It is driven by scroll position, not IntersectionObserver. The first version used IO and
    left 21 blocks hidden after a jump to the bottom of the page, because IO never fires for
    elements skipped in a single jump. The scroll check reveals everything above the line,
    including anything that was skipped.
- **Formula layout.** The product formula section now has matching label rows ("Composition" /
  "Sublingual protocol"). The composition tile stretches to the height of the protocol steps
  (verified: both columns start and end at the same height).
- **Verified:**
  - `next build` passes;
  - lint is clean on the changed files;
  - home and product at 1440 and 375, with no horizontal scroll;
  - jump-to-bottom and partial-scroll reveal behave correctly.
- **Not verified:** the visual feel in a real foreground browser. The preview pane was hidden,
  so scroll events were dispatched by hand.

## [2026-11-26] phase | Box photo: light lid-edge lines painted out

- **What was fixed.** The box render had thin light highlight lines along both folded lid edges.
  They stood out against the dark site. They were painted over with the local box colour: each
  pixel much brighter than its 15px median, in the lid area only, takes that median colour. The
  white N logo, the teal dots and the "Compound data" label are masked off, and the darker fold
  crease is kept.
- **File renamed.** The image is now `public/neurodrive-box-v2.png`, so image caches (dev and
  Vercel's `/_next/image`) can't keep serving the old version. References are updated in
  `src/lib/copy/products.ts` and on the home page.

## [2026-11-26] phase | Order emails ported from isrib-next, with payment details

- **What changed.** NORA's customer order emails now follow isrib-next's transactional
  templates: the same copy, structure and payment blocks, in NORA's light palette with
  NeuroDrive branding. Files: `src/lib/email/templates.ts`, `send.ts`, plus the new
  `payment-details.ts` and `rates.ts`.
  - **Manual order → "Your NORA order — payment details inside".** Contents:
    - items table, with one row per discount;
    - shipping address;
    - USDT (TRC-20) address with the exact amount and a wrong-network warning;
    - BTC and LTC addresses with live CoinGecko equivalents, falling back to "check current
      rate";
    - "Prefer PayPal, SEPA, SWIFT, or Western Union? Reply to this email";
    - a closing line asking for a screenshot or transaction ID.
    Before this, the email had no payment details and said a person would get in touch within
    one business day.
  - **Crypto order → "Complete your NORA payment".** It carries the NowPayments invoice link and
    is sent once the invoice exists. Before this, it said an invoice "will be sent", which was
    wrong: the buyer is redirected to it. If invoice creation fails, the buyer gets the manual
    email, so they can still pay.
  - **Payment confirmed / shipped.** Both now use the isrib layout: address panel and "reply to
    correct" for payment confirmed; tracking panel for shipped. Payment confirmed no longer
    says "crypto".
  - **All customer mail** has `replyTo: ORDERS_INBOX`. `confirmation_email_sent_at` is stamped
    only after a send succeeds. Buyer-typed text is HTML-escaped.
  - **The items table** carries the purity line "≥99.2% (HPLC) · NMR-verified".
- **Payment details (Anton's decision, 2026-11-26).**
  - NORA uses the **same USDT-TRC20 / BTC / LTC wallets as isrib-next**: `TDRnCa…W5re`,
    `bc1q4u…h07m`, `ltc1q27…ewk7`.
  - Customer replies go to **noraalliance@protonmail.com**.
  - Both are set only in `payment-details.ts`.
  - isrib-next has no bank/IBAN/account-holder details; PayPal, SEPA, SWIFT and Western Union
    are arranged by reply.
- **Deliberately kept NORA-specific.**
  - Dispatch "within 24 hours of confirmed payment" and delivery "7–21 business days" (NORA
    terms §5 and success page), not isrib's 1–3 / 5–12.
  - No `/how-to-pay-crypto` link (NORA has no such page).
  - No abandoned-checkout emails (isrib uses QStash; NORA has none).
- **Copy aligned.** The checkout success page and the "Manual arrangement" option description now
  say the payment details come by email.
- **Not changed (flag).** The Terms page §4 still says "We will contact you … within one business
  day" for manual payment. It needs updating together with legal review.
- **Verified:**
  - `tsc` and `next build` pass;
  - the four customer emails were rendered with sample orders and checked in headless Chrome
    (manual, crypto with discount, crypto with affiliate, paid, shipped).
  - No real email was sent.

## [2026-11-26] decision | Delivery angle "Pre-Dissolved Lipid Delivery" (ADR 0026)

- **Ask (Anton).** Position the MCT + Tween 80 formula as "micellar", a unique mechanism.
- **Science check (PubMed).**
  - At 0.1%, Tween 80 is above its CMC (~0.0015%) once diluted in saliva, so micelles do
    form. Anton was right on that point.
  - But ~1 mg Tween 80 per 80 mg bromantane gives ~340 drug molecules per surfactant molecule.
    Micelles can hold ~0.03% of a dose at most.
  - In the bottle the formula is an oil solution, effectively Pouton Type I. SEDDS carry
    20–60% surfactant.
  - Result: "micellar formula" is rejected. The honest micelles are the ones digestion and
    bile build from the MCT.
- **Approved positioning.** "Pre-Dissolved Lipid Delivery": the formula arrives already
  dissolved. It sits under synthesis-led as *how it gets there*, never above it.
- **Code.**
  - `products.ts`: principle card 3 is now "Arrives already dissolved", replacing "Sublingual
    delivery" and its first-pass claim. Composition rows gained an optional `role`, rendered
    on the product page.
  - `/go` FAQ: added "Why drops in oil, not capsules?".
  - Home page unchanged (NORA voice).
- **Wiki.** ADR 0026 written; `overview.md`, `messaging-angles.md`, ADR 0022 (follow-up note)
  and `index.md` updated.
- **Flags.**
  - Confirm bromantane is fully dissolved (not suspended) at 80 mg/ml.
  - Older sublingual claims remain on `/go` (S01 "the only sublingual bromantane formula",
    "onset 15–30 minutes") and on `/go-v2` ("crosses the mucosa directly"). They were not
    changed here.
- **Verified.** Product page and `/go` FAQ checked in the browser preview at desktop and 375px
  (no horizontal scroll, no console errors). `next build` passes.

