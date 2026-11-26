"use client";

import { useState } from "react";

// Schematic of the "restore vs borrow" mechanism over a 12-hour day (ADR 0025).
// It illustrates the mechanism described in the copy; it is not measured data,
// and the caption says so.

const MONO = "var(--font-jetbrains-mono, monospace)";

const ND_PATH = "M40 170 C 110 168, 150 112, 230 104 S 480 94, 640 92";
const STIM_PATH = {
  day: "M40 170 C 70 170, 92 36, 132 34 C 170 32, 196 122, 246 204 C 288 228, 340 214, 400 196 S 540 176, 640 174",
  week: "M40 170 C 70 170, 92 100, 132 98 C 170 96, 196 150, 246 210 C 288 232, 340 220, 400 200 S 540 178, 640 176",
} as const;
const TICKS = [0, 2, 4, 6, 8, 10, 12];

const COPY = {
  day: {
    label:
      "Day 1: stimulant output spikes, then crashes below baseline; NeuroDrive rises gently to a steady plateau above baseline.",
    note: "Day 1. Stimulants spike, then pull you below where you started. NeuroDrive rises gently and holds — your output at hour six looks like hour one.",
    peak: "PEAK",
    peakY: 24,
  },
  week: {
    label:
      "Week 4: the stimulant peak is smaller and still dips below baseline; NeuroDrive holds the same plateau.",
    note: "Week 4. The stimulant peak shrinks as tolerance builds, and the crash is still there. NeuroDrive’s plateau holds without a bigger dose.",
    peak: "SMALLER PEAK (TOLERANCE)",
    peakY: 86,
  },
} as const;

export function DayCurveChart() {
  const [mode, setMode] = useState<"day" | "week">("day");
  const copy = COPY[mode];

  return (
    <figure className="m-0 flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="font-sans text-[20px] md:text-[22px] font-semibold tracking-[-0.01em] text-primary">
            {"Focus across a 12-hour day"}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-secondary">
            {"Relative to your own baseline"}
          </span>
        </div>
        <div
          role="group"
          aria-label="Time on protocol"
          className="flex gap-1 rounded-control border border-border bg-page p-1"
        >
          {(["day", "week"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              aria-pressed={mode === m}
              className={[
                "min-h-11 rounded-[8px] px-4 font-mono text-[12px] uppercase tracking-[0.06em] transition-colors",
                mode === m ? "bg-accent-bright text-[#0A0A0A]" : "text-secondary hover:text-primary",
              ].join(" ")}
            >
              {m === "day" ? "Day 1" : "Week 4"}
            </button>
          ))}
        </div>
      </div>

      {/* Below ~600px the labels get too small to read, so the chart keeps a minimum width and scrolls */}
      <div className="-mx-2 overflow-x-auto px-2">
      <svg viewBox="0 0 740 270" className="block h-auto w-full min-w-[600px]" role="img" aria-label={copy.label}>
        <defs>
          <linearGradient id="nd-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14B089" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#14B089" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Below-baseline zone */}
        <rect x="190" y="170" width="230" height="64" fill="currentColor" className="text-primary" opacity="0.05" />
        <text x="414" y="230" textAnchor="end" fontSize="10" letterSpacing="1.2" fill="var(--color-secondary)" style={{ fontFamily: MONO }}>
          {"BELOW BASELINE"}
        </text>

        {/* Baseline, labelled in the right margin so no curve crosses the label */}
        <line x1="40" y1="170" x2="640" y2="170" stroke="var(--color-secondary)" strokeOpacity="0.6" strokeWidth="1" strokeDasharray="2 4" />
        <text x="652" y="166" fontSize="10" letterSpacing="1.2" fill="var(--color-secondary)" style={{ fontFamily: MONO }}>
          {"YOUR"}
        </text>
        <text x="652" y="180" fontSize="10" letterSpacing="1.2" fill="var(--color-secondary)" style={{ fontFamily: MONO }}>
          {"BASELINE"}
        </text>

        {/* Curves */}
        <path d={`${ND_PATH} L 640 170 L 40 170 Z`} fill="url(#nd-area)" />
        <path
          className="anim-path anim-fade"
          d={STIM_PATH[mode]}
          fill="none"
          stroke="var(--color-secondary)"
          strokeWidth="2"
          strokeDasharray="6 5"
        />
        <path className="anim-draw" d={ND_PATH} fill="none" stroke="#14B089" strokeWidth="3" strokeLinecap="round" />
        <circle cx="640" cy="92" r="5" fill="#14B089" />

        <text x="104" y={copy.peakY} fontSize="10" letterSpacing="1.2" fill="var(--color-secondary)" style={{ fontFamily: MONO }}>
          {copy.peak}
        </text>
        <text x="470" y="82" fontSize="10" letterSpacing="1.2" fill="#14B089" style={{ fontFamily: MONO }}>
          {"STEADY PLATEAU"}
        </text>

        {/* Time axis */}
        <line x1="40" y1="240" x2="640" y2="240" stroke="var(--color-border)" strokeWidth="1" />
        {TICKS.map((h) => (
          <text key={h} x={40 + h * 50} y="260" textAnchor="middle" fontSize="10" fill="var(--color-secondary)" style={{ fontFamily: MONO }}>
            {`${h}h`}
          </text>
        ))}
      </svg>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
        <span className="max-w-[620px] font-sans text-[15px] leading-relaxed text-primary/80">{copy.note}</span>
        <span className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.08em]">
          <span className="flex items-center gap-2 text-primary">
            <span className="inline-block h-[3px] w-5 bg-accent-bright" />
            {"NeuroDrive"}
          </span>
          <span className="flex items-center gap-2 text-secondary">
            <span className="inline-block w-5 border-t-2 border-dashed border-secondary" />
            {"Stimulants"}
          </span>
        </span>
      </figcaption>
      <p className="m-0 font-mono text-[11px] text-secondary">
        {"Schematic illustration of mechanism — not measured trial data."}
      </p>
    </figure>
  );
}
