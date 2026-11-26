import { Fragment } from "react";

// Marquee strip of short facts. Decorative: the same facts appear elsewhere on the page.
// Under reduced motion the track simply sits still (see .ticker-track in globals.css).
export function Ticker({ items }: { items: string[] }) {
  const row = (copy: number) =>
    items.map((item, i) => (
      <Fragment key={`${copy}-${i}`}>
        <span className="pr-12">{item}</span>
        <span className="pr-12 text-accent-bright">●</span>
      </Fragment>
    ));

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden whitespace-nowrap border-y border-border py-4 font-mono text-[12px] uppercase tracking-[0.14em] text-secondary"
    >
      <div className="ticker-track">
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}
