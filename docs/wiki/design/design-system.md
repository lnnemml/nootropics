# Design System — Dark Bento (ADR 0025)

> **Status: current, as of 2026-11-26.** See
> [ADR 0025](../decisions/0025-dark-bento-redesign.md). It supersedes the "locked" pass-1 system
> below for the public site.
>
> - The **palette and fonts are unchanged**.
> - **What changed:** dark by default, bento tiles, larger radii for public UI, teal primary
>   buttons, motion, and real charts.
> - **Where it applies:** build public pages from the components listed here, not with per-page
>   styling.
> - **Where it doesn't:** `/go` keeps its own extended language (bottom of this page), and
>   `/admin` keeps the sharp 1–3px scale.
>
> Mockups: https://claude.ai/artifact/489mEZp9xCdgGkfwqEYeQs (artboard "A + C — Dark Bento").

## Tokens added in ADR 0025 (`src/app/globals.css`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--color-tile` (`bg-tile`) | `#FFFFFF` | `#131717` | Bento tile surface |
| `--radius-card` (`rounded-card`) | 16px | 16px | Tiles, panels, nav bar, footer |
| `--radius-control` (`rounded-control`) | 10px | 10px | Buttons, inputs, chips, small cards |

All other color tokens keep their pass-1 values (table below). `.dark` also sets
`color-scheme: dark`, so native controls and the Google Places widget follow the theme.

**Theme default.** The inline script in `src/app/layout.tsx` adds `.dark` unless
`localStorage.theme === "light"`. `/go`, `/admin` and `/partner` keep following the OS setting.

## Components (`src/components/ui/`)

- **`Tile`** — bento tile. Variants:
  - `tile`: the default surface;
  - `raised`: ink, for "our side" and the product stage;
  - `accent`: teal fill, black text;
  - `photo`: `next/image` behind a bottom or left gradient (`shade`);
  - `outline`: dashed.

  Optional `glow` (teal corner glow); `lift` is on by default.
- **`Button`** — variants and sizes:
  - `primary`: teal, the one main action per view;
  - `ghost`: secondary;
  - `light`: on photo tiles.

  Sizes `sm`, `md` and `lg`. Renders `Link` or `<button>`. `buttonClasses()` exposes the classes
  for anything that isn't a plain link or button.
- **`Pill`** — mono chip, with an optional pulsing dot.
- **`Ticker`** — marquee of short facts. It is `aria-hidden` (the facts appear elsewhere) and
  stays still under reduced motion.
- **`DayCurveChart`** (client) — a 12-hour focus curve against the reader's own baseline, with a
  Day 1 / Week 4 toggle.
  - The baseline label sits in the right margin, so no curve crosses it.
  - Below 600px the chart scrolls inside its box rather than shrinking.
  - The caption says it is a schematic, not trial data. Keep that.
- **`PathwayDiagram`** — synthesis (tyrosine → TH ▲ → L-DOPA → dopamine) against forced release.
  It is two tiles.
- **`TrialWaffle`** — a 10×10 grid with 76 cells filled (728-patient RCT, PMID 21322821).
- **Restyled to tiles:** `ProductHero`, `ContrastCardPair`, `PrincipleGrid`, `PuritySection` and
  `FAQAccordion`.
- **`Container`** takes `size="wide"` (max 1344px, 32px gutter) for bento grids. The default
  (72px gutter) is still used for text-led pages.
- **Removed:** `Hero`, `MissionStatement`, `DividerMotif`, `ReleaseCatalog`, `MiniChart` and
  `StatChart`.

## Motion rules

- Every animation lives in `globals.css` inside `@media (prefers-reduced-motion: no-preference)`.
  The classes are `anim-pulse`, `anim-bob`, `anim-draw`, `anim-fade`, `anim-cell`, `anim-path`,
  `tile-lift` and `ticker-track`.
- Motion should signal life (a status dot, a floating product, data drawing in), never block
  reading. Don't animate body text.

## Layout patterns

- A page opens with a bento hero: a big text tile with `glow`, beside a product or visual tile.
  A row of smaller tiles follows.
- Section headings: a teal mono eyebrow, then an H2 at `clamp(36px,3.6vw,52px)`, weight 600,
  tracking −0.03em.
- Each page ends with a photo-tile CTA (`shade="left"`).

---

# History — pass-1 system (locked 2026-06, superseded for the public site by ADR 0025)


> **Status: locked.** This is the canonical visual system for the entire
> site. Claude Code should build every future page against these exact
> tokens/components — do not invent new colors, radii, or spacing scales
> per-page. The raw, viewable reference markup this was extracted from
> lives at
> [`docs/raw/design/home-design-pass-1.html`](../../raw/design/home-design-pass-1.html)
> (open it directly in a browser — real Google Fonts, no embedded blobs).
> Claude Design was used exclusively to synthesize this composition;
> from here on, all implementation happens in Claude Code, against this
> spec.

## Color tokens — light + dark mode

Both directions Claude Design produced aren't "pick one" — they're the
site's **light and dark mode**, same token names, different values. Use
a class-based dark mode strategy (e.g. Tailwind `dark:`), not separate
pages.

| Token | Light value | Dark value | Usage |
|---|---|---|---|
| `--bg-page` | `#FAFAF7` (paper) | `#0A0A0A` (black) | Page background |
| `--bg-raised` | `#F3F3EE` | `#2E3A3C` (ink) | Section-level "raised" surface (contrast section, footer) |
| `--bg-card` | `#FFFFFF` | `#0A0A0A` | Cards floating on a raised surface |
| `--text-primary` | `#242424` | `#FAFAF7` | Body text, headings |
| `--text-ink` | `#2E3A3C` | `#FAFAF7` | Brand graphic elements (wordmark, H1) — see nuance below |
| `--text-secondary` | `#696C6D` | `rgba(250,250,247,0.5–0.74)` | Eyebrows, captions, muted body |
| `--border` | `rgba(46,58,60,0.09–0.22)` | `rgba(250,250,247,0.1–0.28)` | All hairline borders — always tinted, never flat gray |
| `--accent` | `#1E9C78` | `#1E9C78` | Primary accent — logo dot 1, link/active states |
| `--accent-bright` | `#14B089` | `#14B089` | Secondary accent — logo dot 2, dark-mode CTA background, hover |

`--text-ink` vs `--text-primary` nuance (carried over from the original
label): ink is for *brand graphic* moments (logo wordmark, H1), primary
is for *reading* text. Don't collapse these into one "dark" value — see
[`design-tokens.md`](./design-tokens.md).

## Typography

- **Display/UI face:** Space Grotesk (400/500/600/700)
- **Data/label face:** JetBrains Mono (400/500) — used for: eyebrows
  (uppercase, `letter-spacing: 0.12–0.16em`, 11–12px), nav CTA pill text,
  chart captions/axis labels, numbered principle labels (`01`/`02`/`03`),
  footer column headers, copyright line
- **Scale** (Space Grotesk unless noted):
  - H1: 62–74px, weight 600, `line-height: ~1.0`, `letter-spacing: -0.025 to -0.03em`
  - H2 (section): 32–34px, weight 600, `letter-spacing: -0.02em`
  - Mission pull-quote: 34–37px, weight 500, `line-height: 1.3`, `letter-spacing: -0.015em`, centered
  - H3 (principle headers): 20–21px, weight 600
  - Body: 14px (nav links) / 15px (card body) / 18–19px (hero subhead)

## Spacing & shape

- Page horizontal gutter: **72px** desktop (scale down responsively, don't redesign the rhythm)
- Section vertical padding: 76–104px depending on section weight (hero/mission heaviest, nav/footer lightest)
- **Border-radius: 2–3px everywhere.** This is deliberate — "precision
  instrument," not the rounded-2xl SaaS default. Don't let a component
  library's default radius creep in.
- Borders are always 1px solid, low-opacity tinted color (never a flat
  `#e5e5e5`-style gray)

## Components

**Logo** — `src/components/ui/Logo.tsx`. Inline SVG of the NORA stacked lockup
(geometric N lettermark + NORA wordmark). Fill colors are mapped to CSS tokens
(`#2b3235` + `#334d48` → `var(--color-ink)`; `#696c6d` → `var(--color-secondary)`;
teal accents stay as hex). Accepts a `height` prop (nav: 38px, footer: 44px).
Favicon: `src/app/icon.svg` — the N-mark only (flat, cropped viewBox), no CSS vars.

All section components below use `Container` (`src/components/layout/Container.tsx`)
for horizontal gutter and max-width — see **Mobile breakpoints** section below.

1. **NavBar** — NORA logo lockup + 4 text links (Products/About/Journal/Contact)
   + one outlined mono CTA pill ("Order now →", hidden on /checkout). Hairline
   border-bottom. Collapses to hamburger below md.
2. **Hero** (`Container`) — eyebrow (mono, uppercase) → H1 (2 lines) → subhead
   (max-width constrained) → CTA row (solid button). `chart` prop optional: when
   present renders a 2-col grid with the chart slot; when absent renders single-
   column with `max-w-[760px]`. Built on Container.
3. **ContrastCardPair** (`Container`) — 2-col equal grid (stacks 1-col below md),
   each card = mono eyebrow + optional MiniChart + body paragraph. Optional
   `footnote` prop adds a citation tag + journal link below the cards. Built on
   Container.
4. **MissionStatement** (`Container maxWidth="max-w-[860px]"`) — centered, eyebrow
   + large pull-quote paragraph with 1–2 accent-colored words. Built on Container.
5. **PrincipleGrid** (`Container`) — 3-col grid (stacks 1-col below md), each = mono
   numbered label + H3 + body paragraph, hairline `border-top` above the whole row.
   Built on Container.
6. **DividerMotif** (`Container`) — thin full-width SVG: a steady line with one small
   deviation + an accent dot. Use between major sections sparingly — one or two per
   page. Built on Container.
7. **Footer** (`Container`) — raised-surface block: logo+tagline column + 2 link
   columns with mono uppercase headers, mono copyright line below. Grid collapses
   1-col → 2-col (sm) → 3-col (md). Built on Container.
8. **ReleaseCatalog** (`Container`) — eyebrow + intro paragraph + asymmetric 3-col
   grid (`1.7fr 1fr 1fr`, stacks 1-col below md): first slot is a `bg-card` card
   with product photo + name + body + CTA (status `"live"`), remaining slots are
   dashed-border placeholder cards at 55% opacity (status `"in-research"`). Built
   on Container.

## The signature motif — generalized meaning

> **As of ADR 0009 (2026-06-30): this motif is deprecated for new pages
> and has been removed from the home page.** It remains on the NeuroDrive
> product page pending its own polish pass (Phase 1.5 item 3). Do not add
> it to new pages — see ADR 0009 for the revisit trigger.

The steady-curve-vs-jagged-dashed-curve motif was designed for
NeuroDrive's "Restore, Don't Stimulate" claim, but it generalizes cleanly
to **NORA's** brand level as "evidence vs. hype" / "signal vs. noise" —
same exact visual, re-captioned per context:

- On NeuroDrive pages: dopamine/mechanism framing (as Claude Design built it)
- On NORA platform pages (home, mission, future product index): research-method
  framing — e.g. fig-caption `SIGNAL vs. NOISE`, curve labels `VALIDATED` /
  `HYPED` / `FORGOTTEN` instead of `SUSTAINED` / `SPIKE` / `CRASH`

Keep the SVG path shapes and component structure identical — only the
mono labels change. This is what "reusing the style for every page"
means in practice: same component, re-captioned per page's actual
subject, never a new motif invented per page.

## Mobile breakpoints

All section-level horizontal gutter goes through
`src/components/layout/Container.tsx` — **never hardcode `px-[72px]` directly
in a component**. Container provides `px-4 sm:px-6 md:px-[72px]` and a
configurable `maxWidth` (default `max-w-7xl`).

Rules for using Container:
- Don't pass a narrower max-width to Container itself for text-column
  purposes — its `md:px-[72px]` gutter applies *inside* that box and
  compounds, shrinking usable text width more than expected. Nest a
  `mx-auto max-w-[...]` div inside Container instead. See Hero's no-chart
  variant (`max-w-[860px]` inner div) and MissionStatement for the pattern.
- `md` (768px) is the mobile/desktop split, matching NavBar's existing
  `md:hidden`/`md:flex` convention. `sm` (640px) is available for intermediate
  tweaks where a binary mobile/desktop jump is too harsh — use it where
  genuinely helpful, not by default.
- Multi-column grids collapse to 1 column below `md` by default
  (`grid-cols-1 md:grid-cols-N`).
- Any `clamp()`-based heading size must live in a `md:text-[clamp(...)]`
  arbitrary-value class (never a bare inline `style` attribute) and define
  explicit smaller `text-[Npx]` / `sm:text-[Npx]` steps below `md`, so mobile
  doesn't fall through to the clamp's desktop-sized floor.

## `/go` Landing Page — Extended Design Language

The `/go` DR landing page has its own visual layer that extends the base design
system. It shares the locked palette, fonts, and border radius, but adds:

- Noise/grain texture overlays on dark sections
- Gradient CTA buttons (vs. flat on main site)
- Glass-border image frames with deep shadows
- Teal radial glow accents
- 140px section padding (vs. standard site spacing)
- Elevated quote cards with hover lift

These patterns are documented in the handoff spec at
`docs/raw/design/handoff-spec.md` and the CSS utilities live in
`src/app/globals.css` (search for "Landing Page Utilities").

This extended language applies ONLY to `/go` — the main site retains
the base design system defined above.

## Related pages

- [`design-tokens.md`](./design-tokens.md) — color extraction reasoning
- [`brand-design-brief.md`](./brand-design-brief.md) — original brief
- [`../product/brand-hierarchy.md`](../product/brand-hierarchy.md) — NORA vs. NeuroDrive
- [`home-page-copy-v2.md`](./home-page-copy-v2.md)
