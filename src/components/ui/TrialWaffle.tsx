// 10×10 waffle: 76 of every 100 patients responded (728-patient RCT, PMID 21322821).
const RESPONDED = 76;

export function TrialWaffle({ className }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-4 ${className ?? ""}`}>
      <div
        role="img"
        aria-label={`${RESPONDED} of every 100 patients responded`}
        className="grid max-w-[360px] grid-cols-10 gap-[5px]"
      >
        {Array.from({ length: 100 }, (_, i) => (
          <span
            key={i}
            className={`anim-cell block aspect-square rounded-[3px] ${i < RESPONDED ? "bg-accent-bright" : "bg-primary/25"}`}
            style={{ animationDelay: `${i * 12}ms` }}
          />
        ))}
      </div>
      <p className="m-0 flex gap-4 font-sans text-[14px] text-secondary">
        <span className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-[2px] bg-accent-bright" />
          {"Responded"}
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-[2px] bg-primary/25" />
          {"Did not"}
        </span>
      </p>
    </div>
  );
}
