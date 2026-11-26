"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "./Button";
import { Pill } from "./Pill";
import type { QuantityOption } from "@/lib/copy/products";

interface ProductHeroProps {
  eyebrow: string;
  name: string;
  subhead: string;
  attributes: string;
  quantityOptions: QuantityOption[];
  ctaHref: string;
  images: { src: string; alt: string }[];
}

const SPECS = [
  ["PURITY", "≥99.2% (HPLC) · NMR-verified"],
  ["LEGAL STATUS", "Non-scheduled · US · CA · EU"],
  ["CARRIER", "Pharmaceutical-grade MCT"],
  ["DOSE", "40–80 mg · calibrated dropper"],
] as const;

export function ProductHero({
  eyebrow,
  name,
  subhead,
  attributes,
  quantityOptions,
  ctaHref,
  images,
}: ProductHeroProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [imageIdx, setImageIdx] = useState(0);
  // Fade only when the shopper switches images, never on first paint (keeps LCP immediate)
  const [switched, setSwitched] = useState(false);
  const selected = quantityOptions[selectedIdx];
  const image = images[imageIdx];

  return (
    <section className="pt-4 md:pt-6">
      <Container size="wide">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Left: product image + thumbnails */}
          <div className="relative flex min-h-[420px] flex-col items-center justify-center gap-5 overflow-hidden rounded-card border border-border bg-ink p-6 dark:bg-raised md:min-h-[600px]">
            <div aria-hidden="true" className="glow-radial absolute h-[70%] w-[70%] rounded-full" />
            <div className="relative h-[340px] w-full md:h-[480px]">
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className={`object-contain ${switched ? "anim-fade" : ""}`}
                preload
              />
            </div>
            {images.length > 1 && (
              <div className="relative flex justify-center gap-2">
                {images.map((img, i) => {
                  const isActive = i === imageIdx;
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => {
                        setImageIdx(i);
                        setSwitched(true);
                      }}
                      aria-label={`Show image ${i + 1}: ${img.alt}`}
                      aria-pressed={isActive}
                      className={[
                        "relative h-16 w-16 cursor-pointer overflow-hidden rounded-control border bg-[#0A0A0A]/30 transition-colors",
                        isActive ? "border-accent-bright" : "border-[#FAFAF7]/20 hover:border-[#FAFAF7]/50",
                      ].join(" ")}
                    >
                      <Image src={img.src} alt="" fill sizes="64px" className="object-contain p-1.5" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: details */}
          <div className="flex flex-col rounded-card border border-border bg-tile p-7 md:p-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-secondary">{eyebrow}</p>

            <h1 className="mt-4 font-sans font-semibold tracking-[-0.035em] text-ink text-[44px] md:text-[clamp(52px,4.6vw,68px)] leading-none">
              {name}
            </h1>

            <p className="mt-4 max-w-[460px] font-sans text-[17px] md:text-[19px] text-primary/85 leading-[1.5]">
              {subhead}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {attributes.split(" · ").map((a) => (
                <Pill key={a}>{a}</Pill>
              ))}
            </div>

            <dl className="mt-6 grid gap-x-8 gap-y-2.5" style={{ gridTemplateColumns: "auto 1fr" }}>
              {SPECS.map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-secondary pt-0.5">{label}</dt>
                  <dd className="m-0 font-mono text-[12px] text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="my-6 h-px bg-border" />

            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.1em] text-secondary">{"Supply"}</p>
            <div className="grid grid-cols-3 gap-2">
              {quantityOptions.map((opt, i) => {
                const isSelected = i === selectedIdx;
                return (
                  <button
                    key={opt.qty}
                    type="button"
                    onClick={() => setSelectedIdx(i)}
                    aria-pressed={isSelected}
                    className={[
                      "flex min-h-11 cursor-pointer flex-col items-center gap-1 rounded-control border px-2 py-3 text-center transition-colors",
                      isSelected
                        ? "border-ink bg-ink text-page"
                        : "border-border bg-transparent hover:border-ink/40",
                    ].join(" ")}
                  >
                    <span className={`font-mono text-[10px] uppercase tracking-[0.08em] ${isSelected ? "text-page/70" : "text-secondary"}`}>
                      {opt.label}
                    </span>
                    <span className={`font-sans text-[16px] font-semibold ${isSelected ? "text-page" : "text-ink"}`}>
                      {opt.price}
                    </span>
                    {opt.saveTag && (
                      <span className={`font-mono text-[10px] ${isSelected ? "text-accent-bright" : "text-accent"}`}>
                        {opt.saveTag}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-sans font-semibold leading-none tracking-[-0.03em] text-ink text-[44px] md:text-[52px]">
                  {selected.price}
                </p>
                <p className="mt-1 font-mono text-[12px] text-secondary">{selected.perUnit}</p>
              </div>
              <Button href={`${ctaHref}?qty=${selected.qty}`} size="lg">
                {"Order NeuroDrive →"}
              </Button>
            </div>

            <a
              href="#mechanism"
              className="mt-5 self-start font-sans text-[13px] text-secondary underline-offset-2 hover:text-primary hover:underline"
            >
              {"Read the mechanism ↓"}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
