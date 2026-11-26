import type { ReactNode } from "react";

export function Pill({ children, dot = false }: { children: ReactNode; dot?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-primary/5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-primary">
      {dot && <span className="anim-pulse inline-block h-[7px] w-[7px] rounded-full bg-accent-bright" />}
      {children}
    </span>
  );
}
