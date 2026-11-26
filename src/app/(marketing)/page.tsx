import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Tile } from "@/components/ui/Tile";
import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Pill";
import { Ticker } from "@/components/ui/Ticker";
import { TrialWaffle } from "@/components/ui/TrialWaffle";

// NORA voice (brand-hierarchy.md): NeuroDrive appears as Release 01, the mechanism
// detail lives on the product page. Layout: ADR 0025 (Dark Bento).

const PRINCIPLES = [
  {
    heading: "Mechanism over marketing",
    body: "Every claim traces back to a pathway we can name and a study we can cite. No proprietary fairy dust.",
  },
  {
    heading: "Built for skeptics",
    body: "You've tried things that didn't work. Good — that's the right instinct. We'd rather you read the research than take our word for it.",
  },
  {
    heading: "Curated, not exhaustive",
    body: "We'd rather release one compound we trust completely than fifty we're unsure about. Every addition to the catalog has to earn its place.",
  },
];

const eyebrow = "font-mono text-[11px] uppercase tracking-[0.14em]";

export default function HomePage() {
  return (
    <>
      {/* Bento hero */}
      <section className="pt-4 md:pt-6">
        <Container size="wide" className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">
            <Tile glow lift={false} className="flex min-h-[440px] flex-col justify-between gap-10 p-7 md:p-12">
              <div className="self-start">
                <Pill dot>{"NORA — Nootropics Research Alliance"}</Pill>
              </div>
              <div className="flex flex-col gap-5">
                <h1 className="font-sans font-semibold text-ink tracking-[-0.04em] leading-[0.98] text-[44px] sm:text-[56px] md:text-[clamp(60px,6vw,88px)]">
                  {"Nootropics you can "}
                  <span className="whitespace-nowrap text-accent-bright">{"fact-check."}</span>
                </h1>
                <p className="max-w-[540px] font-sans text-[17px] md:text-[19px] leading-[1.55] text-secondary">
                  {"A research alliance for people who can't afford an off day — not a supplement brand. Every release names its mechanism and cites its trial, or it doesn't ship."}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href="/products/neurodrive" size="lg">{"Meet Release 01 →"}</Button>
                <Button href="#evidence" variant="ghost" size="lg">{"See the evidence"}</Button>
              </div>
            </Tile>

            <Tile variant="raised" className="relative flex min-h-[440px] flex-col items-center justify-center gap-4 overflow-hidden p-6">
              <div aria-hidden="true" className="glow-radial absolute h-[380px] w-[380px] rounded-full" />
              <Image
                src="/neurodrive-box-v2.png"
                alt="NeuroDrive retail box"
                width={583}
                height={1149}
                preload
                sizes="200px"
                className="anim-bob relative h-[320px] w-auto md:h-[360px]"
              />
              <Link
                href="/products/neurodrive"
                className={`${eyebrow} relative opacity-80 transition-opacity hover:opacity-100`}
              >
                {"Release 01 · NeuroDrive →"}
              </Link>
            </Tile>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_2fr]">
            <Tile variant="accent" className="flex min-h-[220px] flex-col justify-between gap-6 p-7 md:p-8">
              <span className={eyebrow}>{"The standard"}</span>
              <span className="font-sans text-[26px] md:text-[30px] font-semibold leading-[1.1] tracking-[-0.02em]">
                {"1 mechanism."}
                <br />
                {"1 cited trial."}
                <br />
                {"Every release."}
              </span>
            </Tile>
            <Tile variant="photo" image="/go/desk-bottle.png" className="flex min-h-[220px] items-end p-7">
              <span className="font-sans text-[18px] font-medium">{"Built for the long day."}</span>
            </Tile>
            <Tile className="flex flex-col justify-between gap-5 p-7 md:p-8 sm:col-span-2 lg:col-span-1">
              <span className={`${eyebrow} text-secondary`}>{"What we're building"}</span>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <Link
                  href="/products/neurodrive"
                  className="flex flex-col gap-1.5 rounded-control bg-ink p-4 text-page transition-transform hover:-translate-y-0.5 dark:bg-raised dark:text-primary"
                >
                  <span className="font-mono text-[11px] text-accent-bright">{"01 · LIVE"}</span>
                  <span className="font-sans text-[18px] font-semibold">{"NeuroDrive"}</span>
                </Link>
                {["02", "03"].map((n) => (
                  <div key={n} className="flex flex-col gap-1.5 rounded-control border border-dashed border-border p-4">
                    <span className="font-mono text-[11px] text-secondary">{`${n} · IN RESEARCH`}</span>
                    <span className="font-sans text-[18px] font-semibold text-secondary">{"—"}</span>
                  </div>
                ))}
              </div>
              <p className="m-0 font-sans text-[15px] leading-relaxed text-secondary">
                {"The early shelf of a research-led catalog. Every addition gets evaluated the way NeuroDrive was."}
              </p>
            </Tile>
          </div>
        </Container>
      </section>

      <div className="mt-10 md:mt-14">
        <Ticker
          items={[
            "Named mechanism",
            "Cited trial",
            "NMR-verified every batch",
            "Non-scheduled · US · CA · EU",
            "PMID 21322821",
            "One compound per release",
          ]}
        />
      </div>

      {/* The two methods */}
      <section id="science" className="py-16 md:py-24">
        <Container size="wide" className="flex flex-col gap-8 md:gap-10">
          <div data-reveal className="flex max-w-[760px] flex-col gap-3">
            <p className={`${eyebrow} text-accent-bright`}>{"The two methods"}</p>
            <h2 className="font-sans font-semibold text-ink tracking-[-0.03em] leading-[1.05] text-[32px] md:text-[clamp(36px,3.6vw,52px)]">
              {"One method compounds. The other just trends."}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Tile variant="raised" className="flex flex-col gap-4 p-7 md:p-9 border-accent-bright/40!">
              <span className={`${eyebrow} text-accent-bright`}>{"NORA — research-led"}</span>
              <p className="m-0 font-sans text-[17px] md:text-[19px] leading-relaxed">
                {"Every release names a mechanism and cites a study. If it doesn't hold up, we don't ship it — no matter how well it would sell."}
              </p>
            </Tile>
            <Tile className="flex flex-col gap-4 p-7 md:p-9">
              <span className={`${eyebrow} text-secondary`}>{"Industry — hype-led"}</span>
              <p className="m-0 font-sans text-[17px] md:text-[19px] leading-relaxed text-secondary">
                {"Proprietary blends nobody can verify, reviews standing in for clinical evidence, a compound chosen because it's trending this quarter."}
              </p>
            </Tile>
          </div>
        </Container>
      </section>

      {/* Evidence teaser */}
      <section id="evidence" className="pb-16 md:pb-24">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Tile className="flex flex-col gap-5 p-7 md:p-9">
              <span className={`${eyebrow} text-secondary`}>{"What a cited trial looks like"}</span>
              <TrialWaffle />
            </Tile>
            <Tile variant="raised" glow className="flex flex-col justify-between gap-8 p-7 md:p-9">
              <div className="flex flex-col gap-3">
                <span className="font-sans font-semibold leading-[0.9] tracking-[-0.05em] text-accent-bright text-[80px] md:text-[112px]">
                  {"76%"}
                </span>
                <span className="font-sans text-[20px] md:text-[22px] font-medium leading-snug">
                  {"response rate in a 728-patient randomized controlled trial — the study behind Release 01."}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-current/15 pt-5">
                <span className="font-mono text-[12px] opacity-75">{"PMID 21322821"}</span>
                <Link href="/products/neurodrive#mechanism" className={`${eyebrow} text-accent-bright hover:underline`}>
                  {"See the mechanism →"}
                </Link>
              </div>
            </Tile>
          </div>
        </Container>
      </section>

      {/* Mission + principles */}
      <section id="mission" className="pb-16 md:pb-24">
        <Container size="wide" className="flex flex-col gap-10 md:gap-14">
          <div data-reveal className="mx-auto max-w-[900px] text-center">
            <p className={`${eyebrow} mb-5 text-secondary`}>{"Mission"}</p>
            <p className="font-sans font-medium text-ink tracking-[-0.015em] leading-[1.3] text-[24px] md:text-[clamp(30px,3vw,40px)]">
              <span className="text-accent-bright">{"NeuroDrive"}</span>
              {" is proof of the standard, not an exception to it — every product that follows gets evaluated the same way."}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <Tile key={p.heading} className="flex flex-col gap-4 p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-control bg-accent-bright/15 font-mono text-[13px] text-accent-bright">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-sans text-[20px] md:text-[21px] font-semibold text-ink">{p.heading}</h3>
                <p className="m-0 font-sans text-[15px] leading-relaxed text-secondary">{p.body}</p>
              </Tile>
            ))}
          </div>
        </Container>
      </section>

      {/* Closing CTA */}
      <section>
        <Container size="wide">
          <Tile variant="photo" image="/go/final-cta-bg.png" shade="left" lift={false} className="flex flex-col items-start gap-5 px-7 py-16 md:px-12 md:py-24">
            <p className={`${eyebrow} text-accent-bright`}>{"Built for skeptics"}</p>
            <h2 className="max-w-[640px] font-sans font-semibold tracking-[-0.035em] leading-none text-[36px] md:text-[clamp(44px,4.4vw,64px)]">
              {"Read the research. Then decide."}
            </h2>
            <div className="flex flex-wrap gap-3">
              <Button href="/products/neurodrive" size="lg">{"Start with NeuroDrive →"}</Button>
              <Button href="/blog" variant="light" size="lg">{"Open the Journal"}</Button>
            </div>
          </Tile>
        </Container>
      </section>
    </>
  );
}
