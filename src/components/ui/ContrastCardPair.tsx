import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Tile } from "./Tile";

interface CardDef {
  eyebrow: string;
  /** The "our side" card: ink tile with a teal edge */
  eyebrowAccent: boolean;
  body: string;
}

interface ContrastCardPairProps {
  eyebrow: string;
  heading: string;
  cards: [CardDef, CardDef];
  footnote?: {
    citation: string;
    linkLabel: string;
    linkHref: string;
  };
}

export function ContrastCardPair({ eyebrow, heading, cards, footnote }: ContrastCardPairProps) {
  return (
    <section className="py-16 md:py-24">
      <Container size="wide">
        <div data-reveal className="mb-8 flex max-w-[760px] flex-col gap-3 md:mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-bright">{eyebrow}</p>
          <h2 className="font-sans font-semibold leading-[1.05] tracking-[-0.03em] text-ink text-[32px] md:text-[clamp(36px,3.6vw,52px)]">
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {cards.map((card, i) => (
            <Tile
              key={i}
              variant={card.eyebrowAccent ? "raised" : "tile"}
              className={`flex flex-col gap-4 p-7 md:p-9 ${card.eyebrowAccent ? "border-accent-bright/40!" : ""}`}
            >
              <p
                className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                  card.eyebrowAccent ? "text-accent-bright" : "text-secondary"
                }`}
              >
                {card.eyebrow}
              </p>
              <p className={`m-0 font-sans text-[16px] md:text-[17px] leading-relaxed ${card.eyebrowAccent ? "" : "text-secondary"}`}>
                {card.body}
              </p>
            </Tile>
          ))}
        </div>

        {footnote && (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <span className="inline-block self-start rounded-full border border-border bg-tile px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-secondary">
              {footnote.citation}
            </span>
            <Link
              href={footnote.linkHref}
              className="font-sans text-[14px] text-accent-bright underline-offset-2 hover:underline"
            >
              {footnote.linkLabel}
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}
