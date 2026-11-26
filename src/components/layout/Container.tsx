import type { ReactNode } from "react";

const SIZES = {
  // Text-led sections: the original 72px desktop gutter
  default: "max-w-7xl px-4 sm:px-6 md:px-[72px]",
  // Bento tile grids (ADR 0025): wider content, tighter gutter
  wide: "max-w-[1344px] px-4 sm:px-6 md:px-8",
} as const;

export function Container({
  children,
  className,
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: keyof typeof SIZES;
}) {
  return (
    <div className={`mx-auto ${SIZES[size]} ${className ?? ""}`}>
      {children}
    </div>
  );
}
