import { Fragment } from "react";
import { Tile } from "./Tile";

// Two pathways side by side: synthesis (NeuroDrive) vs forced release (stimulants).

type Node = { label: string; tone?: "plain" | "key" | "outcome" | "faded" };

function Arrow() {
  return (
    <svg width="22" height="12" viewBox="0 0 22 12" aria-hidden="true" className="shrink-0 text-secondary">
      <path d="M0 6 H18 M13 1 L19 6 L13 11" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

const TONE = {
  plain: "bg-current/10",
  key: "bg-accent-bright text-[#0A0A0A] font-semibold",
  outcome: "bg-current/10 border border-accent-bright",
  faded: "border border-dashed border-border text-secondary",
} as const;

function Flow({ nodes }: { nodes: Node[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {nodes.map((n, i) => (
        <Fragment key={n.label}>
          {i > 0 && <Arrow />}
          <span className={`rounded-control px-3 py-2.5 font-sans text-[14px] ${TONE[n.tone ?? "plain"]}`}>
            {n.label}
          </span>
        </Fragment>
      ))}
    </div>
  );
}

export function PathwayDiagram() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Tile variant="raised" className="flex flex-col gap-5 p-7 md:p-8 border-accent-bright/40!">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent-bright">
          {"NeuroDrive — builds supply"}
        </span>
        <Flow
          nodes={[
            { label: "Tyrosine" },
            { label: "TH enzyme ▲", tone: "key" },
            { label: "L-DOPA" },
            { label: "More dopamine, made by you", tone: "outcome" },
          ]}
        />
        <p className="m-0 font-sans text-[15px] leading-relaxed opacity-80">
          {"Bromantane upregulates tyrosine hydroxylase (TH) — the rate-limiting step in dopamine synthesis. The ceiling rises; nothing is drawn down."}
        </p>
      </Tile>
      <Tile className="flex flex-col gap-5 p-7 md:p-8">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-secondary">
          {"Stimulants — drain supply"}
        </span>
        <Flow
          nodes={[
            { label: "Stored dopamine" },
            { label: "Forced release" },
            { label: "Spike" },
            { label: "Reserves depleted", tone: "faded" },
          ]}
        />
        <p className="m-0 font-sans text-[15px] leading-relaxed text-secondary">
          {"Pushes existing reserves into the synapse faster. Feels strong, ends in a crash — and the next dose has less to work with."}
        </p>
      </Tile>
    </div>
  );
}
