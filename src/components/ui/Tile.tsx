import Image from "next/image";
import type { ReactNode } from "react";

// Bento tile (ADR 0025). Variants map to the token surfaces so light mode works too.
const VARIANTS = {
  tile: "bg-tile border border-border text-primary",
  raised: "bg-ink text-page border border-border dark:bg-raised dark:text-primary",
  accent: "bg-accent-bright text-[#0A0A0A]",
  photo: "relative isolate overflow-hidden text-[#FAFAF7] border border-border",
  outline: "border border-dashed border-border text-secondary",
} as const;

export type TileVariant = keyof typeof VARIANTS;

export function Tile({
  children,
  variant = "tile",
  glow = false,
  lift = true,
  reveal = true,
  image,
  shade = "bottom",
  as: Tag = "div",
  className,
  id,
}: {
  children: ReactNode;
  variant?: TileVariant;
  /** Teal radial glow in the top-right corner */
  glow?: boolean;
  /** Hover lift (disabled under reduced motion by the CSS) */
  lift?: boolean;
  /** Scroll-in reveal (RevealObserver); off for tiles that must never be hidden */
  reveal?: boolean;
  /** Background image for the `photo` variant; a dark gradient is laid over it for legibility */
  image?: string;
  /** Gradient direction over the photo: bottom (caption at the foot) or left (copy on the left) */
  shade?: "bottom" | "left";
  as?: "div" | "article" | "section" | "figure";
  className?: string;
  id?: string;
}) {
  return (
    <Tag
      id={id}
      data-reveal={reveal ? "" : undefined}
      className={[
        "rounded-card",
        VARIANTS[variant],
        glow ? "glow-corner" : "",
        lift ? "tile-lift" : "",
        className ?? "",
      ].join(" ")}
    >
      {variant === "photo" && image && (
        <>
          <Image src={image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-10 object-cover" />
          <div
            aria-hidden="true"
            className={`absolute inset-0 -z-10 ${
              shade === "left"
                ? "bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/60 to-[#0A0A0A]/20"
                : "bg-gradient-to-b from-[#0A0A0A]/10 via-[#0A0A0A]/30 to-[#0A0A0A]/85"
            }`}
          />
        </>
      )}
      {children}
    </Tag>
  );
}
