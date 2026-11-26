import Link from "next/link";
import type { ReactNode } from "react";

const VARIANTS = {
  // Teal on near-black text — the one primary action per view
  primary: "bg-accent-bright text-[#0A0A0A] font-semibold hover:brightness-110",
  // Quiet secondary action on any surface
  ghost: "border border-border bg-primary/5 text-primary hover:bg-primary/10",
  // Solid ink/paper, for use on photo tiles
  light: "bg-[#FAFAF7] text-[#0A0A0A] font-semibold hover:bg-white",
} as const;

const SIZES = {
  md: "px-6 py-3.5 text-[15px]",
  lg: "px-8 py-4 text-[17px]",
  sm: "px-4 py-2.5 text-[14px]",
} as const;

type Common = {
  children: ReactNode;
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  className?: string;
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: Omit<Common, "children">) {
  return [
    "inline-flex items-center justify-center gap-2 rounded-control font-sans transition-[transform,filter,background-color] duration-200 hover:-translate-y-px motion-reduce:hover:translate-y-0 disabled:opacity-50 disabled:pointer-events-none",
    VARIANTS[variant],
    SIZES[size],
    className ?? "",
  ].join(" ");
}

export function Button({
  href,
  onClick,
  type = "button",
  disabled,
  ...rest
}: Common & {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const cls = buttonClasses(rest);
  if (href) {
    return (
      <Link href={href} onClick={onClick} className={cls}>
        {rest.children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {rest.children}
    </button>
  );
}
