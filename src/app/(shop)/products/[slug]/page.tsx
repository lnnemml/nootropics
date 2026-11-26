import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getAllProductSlugs } from "@/lib/copy/products";
import { ProductHero } from "@/components/ui/ProductHero";
import { PrincipleGrid } from "@/components/ui/PrincipleGrid";
import { PuritySection } from "@/components/ui/PuritySection";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Container } from "@/components/layout/Container";
import { Tile } from "@/components/ui/Tile";
import { Button } from "@/components/ui/Button";
import { Ticker } from "@/components/ui/Ticker";
import { DayCurveChart } from "@/components/ui/DayCurveChart";
import { PathwayDiagram } from "@/components/ui/PathwayDiagram";
import { TrialWaffle } from "@/components/ui/TrialWaffle";

const eyebrow = "font-mono text-[11px] uppercase tracking-[0.14em]";

export function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name} | NORA`,
    description: product.hero.subhead,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) notFound();

  return (
    <>
      <ProductHero
        eyebrow={product.hero.eyebrow}
        name={product.hero.h1}
        subhead={product.hero.subhead}
        attributes={product.hero.attributes}
        quantityOptions={product.quantityOptions}
        ctaHref="/checkout"
        images={product.hero.images}
      />

      <div className="mt-10 md:mt-14">
        <Ticker
          items={[
            "Synthesis-led, not release-led",
            "NMR-verified every batch",
            "Non-scheduled · US · CA · EU",
            "PMID 21322821",
            "Sublingual · 40–80 mg",
          ]}
        />
      </div>

      {/* Mechanism */}
      <section id="mechanism" className="scroll-mt-24 py-16 md:py-24">
        <Container size="wide" className="flex flex-col gap-8">
          <div data-reveal className="flex max-w-[760px] flex-col gap-3">
            <p className={`${eyebrow} text-accent-bright`}>{product.contrast.eyebrow}</p>
            <h2 className="font-sans font-semibold text-ink tracking-[-0.03em] leading-[1.05] text-[32px] md:text-[clamp(36px,3.6vw,52px)]">
              {product.contrast.heading}
            </h2>
          </div>
          <Tile lift={false} className="p-6 md:p-9">
            <DayCurveChart />
          </Tile>
          <PathwayDiagram />
        </Container>
      </section>

      {/* Evidence */}
      <section className="pb-16 md:pb-24">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Tile className="flex flex-col gap-5 p-7 md:p-9">
              <span className={`${eyebrow} text-secondary`}>{"The trial we cite"}</span>
              <TrialWaffle />
            </Tile>
            <Tile variant="raised" glow className="flex flex-col justify-between gap-8 p-7 md:p-9">
              <div className="flex flex-col gap-3">
                <span className="font-sans font-semibold leading-[0.9] tracking-[-0.05em] text-accent-bright text-[80px] md:text-[112px]">
                  {"76%"}
                </span>
                <span className="font-sans text-[20px] md:text-[22px] font-medium leading-snug">
                  {"response rate in a 728-patient randomized controlled trial."}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-current/15 pt-5">
                <span className="font-mono text-[12px] opacity-75">{"Bromantane · PMID 21322821"}</span>
                <Link href="/blog" className={`${eyebrow} text-accent-bright hover:underline`}>
                  {"Read it in the Journal →"}
                </Link>
              </div>
            </Tile>
          </div>
        </Container>
      </section>

      {/* Formula */}
      <section className="pb-16 md:pb-24">
        <Container size="wide" className="flex flex-col gap-8">
          <div data-reveal className="flex flex-col gap-3">
            <p className={`${eyebrow} text-accent-bright`}>{"Formula"}</p>
            <h2 className="font-sans font-semibold text-ink tracking-[-0.03em] leading-[1.05] text-[32px] md:text-[clamp(36px,3.6vw,52px)]">
              {"Exactly what’s in the bottle."}
            </h2>
          </div>
          {/* Two columns with matching label rows; the composition tile stretches to the steps' height */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.4fr]">
            <div className="flex flex-col gap-3">
              <p className={`${eyebrow} text-secondary`}>{"Composition"}</p>
              <Tile className="flex flex-1 flex-col divide-y divide-border px-6 py-2 md:px-7">
                {product.formula.composition.map((row) => (
                  <div key={row.name} className="flex flex-1 items-center justify-between gap-4 py-3.5">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-sans text-[15px] text-ink">{row.name}</span>
                      {row.role && (
                        <span className="font-sans text-[13px] leading-snug text-secondary">{row.role}</span>
                      )}
                    </div>
                    <span className="font-mono text-[13px] text-secondary">{row.value}</span>
                  </div>
                ))}
              </Tile>
            </div>
            <div className="flex flex-col gap-3">
              <p className={`${eyebrow} text-secondary`}>{"Sublingual protocol"}</p>
              <div className="flex flex-col gap-3">
                {product.formula.protocol.map((step, i) => (
                  <Tile key={step.text} className="flex items-center gap-5 px-6 py-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-accent-bright/15 font-mono text-[13px] text-accent-bright">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="m-0 font-sans text-[15px] leading-relaxed text-primary/85">{step.text}</p>
                  </Tile>
                ))}
              </div>
            </div>
          </div>
          <Link
            href={product.formula.journalHref}
            className="-mt-4 self-start font-sans text-[14px] text-accent-bright underline-offset-2 hover:underline"
          >
            {"Clinical dosing rationale → Journal"}
          </Link>
        </Container>
      </section>

      <PrincipleGrid principles={product.principles} />

      <PuritySection />

      <FAQAccordion items={product.faq} />

      {/* Purchase CTA */}
      <section>
        <Container size="wide">
          <Tile variant="photo" image="/go/final-cta-bg.png" shade="left" lift={false} className="flex flex-col items-start gap-5 px-7 py-16 md:px-12 md:py-24">
            <p className={`${eyebrow} text-accent-bright`}>{"Order"}</p>
            <h2 className="max-w-[640px] font-sans font-semibold tracking-[-0.035em] leading-none text-[36px] md:text-[clamp(44px,4.4vw,64px)]">
              {`${product.name} — ${product.hero.price}`}
            </h2>
            <p className="font-mono text-[12px] uppercase tracking-[0.12em] opacity-80">{product.hero.attributes}</p>
            <Button href="/checkout" size="lg">{"Order now →"}</Button>
          </Tile>
        </Container>
      </section>
    </>
  );
}
