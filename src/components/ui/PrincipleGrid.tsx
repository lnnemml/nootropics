import { Container } from "@/components/layout/Container";
import { Tile } from "./Tile";

interface Principle {
  heading: string;
  body: string;
}

interface PrincipleGridProps {
  principles: [Principle, Principle, Principle];
}

export function PrincipleGrid({ principles }: PrincipleGridProps) {
  return (
    <section className="pb-16 md:pb-24">
      <Container size="wide">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {principles.map((p, i) => (
            <Tile key={i} className="flex flex-col gap-4 p-7">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-control bg-accent-bright/15 font-mono text-[13px] text-accent-bright"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-sans text-[20px] font-semibold leading-snug tracking-[-0.01em] text-ink">
                {p.heading}
              </h3>
              <p className="m-0 font-sans text-[15px] leading-relaxed text-secondary">{p.body}</p>
            </Tile>
          ))}
        </div>
      </Container>
    </section>
  );
}
