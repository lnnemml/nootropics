# ADR 0026 — "Pre-Dissolved Lipid Delivery": a second mechanism angle, not "micellar"

**Date:** 2026-11-26
**Status:** Accepted (Anton)

## Decision

NeuroDrive gets a second unique-mechanism angle built on its formulation
([ADR 0022](./0022-formulation-peppermint-tween80.md)): **Pre-Dissolved Lipid Delivery**.

- **Promise:** bromantane barely dissolves in water, so a capsule or powder has to dissolve
  in the gut before any of it can absorb. NeuroDrive arrives already dissolved in MCT oil.
  Digesting that oil forms the micelles that carry it in.
- **Proof chain:**
  1. Bromantane is lipophilic and poorly water-soluble.
  2. A poorly soluble compound given as a crystalline solid absorbs at a rate limited by
     dissolution (Pouton 2006,
     [doi:10.1016/j.ejps.2006.04.016](https://doi.org/10.1016/j.ejps.2006.04.016)).
  3. NeuroDrive is 80 mg/ml in solution in MCT oil, with Tween 80 as an emulsifier.
  4. Lipase digestion of the oil plus bile salts forms mixed micelles that solubilize
     lipophilic drugs in the gut (Porter 2007,
     [doi:10.1038/nrd2197](https://doi.org/10.1038/nrd2197); Williams 2013,
     [doi:10.1124/pr.112.005660](https://doi.org/10.1124/pr.112.005660)).
- **Ranking:** synthesis-led vs release-led stays the primary mechanism. It answers *what the
  molecule does* (beliefs 2–3). Pre-dissolved delivery answers *how it gets there*. It
  supports belief 5 ("genuinely different") and belief 6 ("a brand that explains every
  ingredient"). It never headlines above the synthesis story.

## Context

Anton asked to position the formula as "effectively micellar, because of the Tween 80". We
checked that against colloid chemistry before writing copy.

- **Concentration is not the problem.** Tween 80's CMC in water is about 0.012–0.015 mM
  (~0.0015%, ~15 mg/L; batch-dependent, Braun 2015,
  [doi:10.1016/j.ejpb.2014.12.015](https://doi.org/10.1016/j.ejpb.2014.12.015)). At 0.1%,
  once the dose meets saliva, Tween 80 micelles do form. (Anton pointed this out; the
  first-pass "too little" framing was imprecise.)
- **Capacity is the problem.** A 1 ml dose holds ~1 mg Tween 80 (~0.76 µmol, M ≈ 1310) and
  80 mg bromantane (~261 µmol, M ≈ 306): about 340 bromantane molecules per surfactant
  molecule. Even at a generous molar solubilization ratio of 0.1, micelles could hold ~0.02 mg.
  That is ~0.03% of the dose. More than 99.9% stays in the oil droplets.
- **In the bottle there are no micelles.** The continuous phase is oil, and a CMC is
  defined in water. By Pouton's lipid formulation classification this is effectively a Type I
  oil solution. Self-(micro/nano)emulsifying systems carry roughly 20–60% surfactant
  (Pouton 2006; Gursoy & Benita 2004,
  [doi:10.1016/j.biopha.2004.02.001](https://doi.org/10.1016/j.biopha.2004.02.001)).
- So "micellar formula" is not defensible. The honest micellar story happens in the gut, made
  by digestion and bile.

## Consequences

- **Product page.** In `src/lib/copy/products.ts`, the third principle card "Sublingual
  delivery" became "Arrives already dissolved". The composition rows gained an optional
  `role`, rendered under each ingredient in `src/app/(shop)/products/[slug]/page.tsx`:
  - MCT oil: "holds the bromantane fully dissolved";
  - Tween 80: "helps the oil disperse in saliva";
  - peppermint oil: "flavor".
- **Removed claim.** The old card's "bypasses first-pass liver metabolism … less compound lost
  in transit" is gone. The protocol is "hold 60 s, then swallow", so most of a dose is
  swallowed, and MCT is absorbed via the portal route rather than the lymph.
- **`/go`.** New FAQ in `src/app/go/_sections/S14Faq.tsx`: "Why drops in oil, not capsules?"
- **Home page unchanged.** It speaks as NORA, and the formulation is a product detail
  ([brand hierarchy](../product/brand-hierarchy.md)).
- **Words not to use without our own data:**
  - "micellar formula", "nano", "self-emulsifying";
  - "X× bioavailability", "faster than capsules", "fully absorbed";
  - "the only bromantane in oil".
- **Assumption to confirm:** bromantane is fully *dissolved* at 80 mg/ml in MCT, not
  suspended. A batch COA or a clarity check should confirm it. If it is a suspension, this
  angle falls.
- **Still open, not changed here:**
  - `/go` S01 hero says "the only sublingual bromantane formula";
  - `/go` FAQ and the how-it-works image say "sublingual onset 15–30 minutes";
  - `/go-v2` says the compound "crosses the mucosa directly".

  These are older sublingual claims of the same kind as the removed first-pass line.

## Revisit if

- The Tween 80 level changes materially. At ≥20% surfactant, a self-emulsifying claim could
  be tested by droplet-size measurement (DLS).
- We obtain our own PK or absorption data.
- A competitor ships bromantane in a lipid vehicle and the "already dissolved" contrast
  weakens.
