# ADR 0025 — "Dark Bento" redesign of the public site

**Date:** 2026-11-26
**Status:** Accepted (Anton chose the A + C mix, "Nootropics you can fact-check.", dark by
default with the toggle kept, and the whole public site in one pass)
**Supersedes:** the "locked" status of [`design-system.md`](../design/design-system.md) (ADR 0007)
for the public site; the chart/motif retirement in
[ADR 0009](./0009-retire-chart-motif-on-home.md) (the old abstract curves are replaced by real,
labelled charts)
**Relates to:** ADR 0019/0020 (`/go` keeps its own design), ADR 0024 (admin keeps the old scale)

## Decision

Before launch, the public site moves to a livelier, more modern look.

**How it was chosen.** Three directions were mocked up on a design canvas
(https://claude.ai/artifact/489mEZp9xCdgGkfwqEYeQs):
- A: Dark Lab
- B: Editorial Light
- C: Bento Modern

Anton picked a mix of A and C, the "A + C — Dark Bento" artboard.

**What stays.** The palette (paper/ink/teal) and the fonts (Space Grotesk + JetBrains Mono) are
unchanged.

**What changes:**

- **Dark by default.** A new visitor sees dark mode. The sun/moon toggle stays and the choice is
  remembered. `/go`, `/admin` and `/partner` keep following the OS setting, as they did before
  (see the inline script in `src/app/layout.tsx`).
- **Bento tiles.** Sections are built from rounded tiles (`Tile`, `rounded-card` = 16px).
  Buttons, inputs and chips use `rounded-control` (10px). The original 1–3px `--radius-*` scale
  is unchanged, so admin keeps its sharp corners.
- **New surface token.** `--color-tile` is `#131717` in dark mode and `#FFFFFF` in light mode.
- **Primary action is teal.** The `Button` component: `accent-bright` with near-black text.
- **Motion.** A ticker strip, a pulsing status dot, a floating product box, chart draw-in,
  waffle cells filling in, and tiles that lift on hover. All of it sits behind
  `prefers-reduced-motion: no-preference`.
- **New headline.** The home hero reads "Nootropics you can fact-check." The previous promise
  becomes the subhead.
- **Charts with real axes.** They replace `MiniChart` / `StatChart` / `DividerMotif`:
  - `DayCurveChart`: a 12-hour day relative to the reader's own baseline, with a Day 1 / Week 4
    toggle. It is labelled on the page as a schematic, not trial data.
  - `PathwayDiagram`: tyrosine → TH ▲ → L-DOPA → dopamine, against forced release.
  - `TrialWaffle`: 76 of every 100 patients, 728-patient RCT, PMID 21322821.
- **Copy.** Unchanged everywhere except the hero headline. Per
  [`brand-hierarchy.md`](../product/brand-hierarchy.md), the mechanism charts live on the product
  page. Home shows only a trial teaser.

## Context

Anton wanted the site "livelier, prettier, more modern-looking" before the final launch. The
locked system worked, but it read as static. The pages were mostly text on paper, with 2px
corners and abstract curves that had no axes or scale.

The NeuroDrive box photo (added the same day) and the `/go` photography gave enough real imagery
to build a more visual, product-forward layout without inventing assets.

## Consequences

- **Pages rebuilt or restyled:** home, product, about, contact, legal, journal, cart, checkout
  and its success page, account, and auth. Checkout changed in styling only; its logic,
  `trackEvent` calls and the manual-payment flow were not touched.
- **Components removed:** `Hero`, `MissionStatement`, `DividerMotif`, `ReleaseCatalog`,
  `MiniChart`, `StatChart`, plus the throwaway `/test-components` showcase that only rendered
  them.
- **Fix that came with it.** Google Places renders as `<gmp-place-autocomplete>`, but the CSS
  targeted the old `gmp-placeautocomplete` tag name. It now follows the theme through
  `color-scheme`.
- **Purity number, resolved 2026-11-26.** The box label said "≥ 99.2 % (HPLC)" while the site
  said "≥98% · NMR-verified". Anton chose ≥99.2%, so the site now reads "≥99.2% (HPLC) ·
  NMR-verified" in the product hero and the checkout summary.

## Revisit if

- Paid-traffic data shows the dark default hurting conversion on the product page. That could be
  A/B tested via the theme default.
- A second product launches. Check that the tile and chart components generalise beyond
  NeuroDrive, since `DayCurveChart` and `PathwayDiagram` are NeuroDrive-specific today.
