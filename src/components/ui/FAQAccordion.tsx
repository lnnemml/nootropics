"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

interface FAQItem {
  q: string;
  a: string;
  journalLink?: boolean;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 md:py-24">
      <Container size="wide" className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2fr] lg:gap-12">
        <div data-reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-secondary mb-3">
          Common questions
        </p>
        <h2 className="font-sans font-semibold tracking-[-0.02em] text-ink text-[28px] md:text-[clamp(28px,2.5vw,34px)]">
          {"Before you order."}
        </h2>
        </div>

        <div data-reveal className="rounded-card border border-border bg-tile px-5 md:px-8">
          {items.map((item, i) => (
            <div key={i} className="border-b border-border last:border-b-0">
              <button
                className="w-full flex justify-between items-center gap-4 py-5 min-h-11 cursor-pointer text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
              >
                <span className="font-sans text-[16px] font-medium text-ink pr-4">
                  {item.q}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-[18px] leading-none text-accent-bright transition-transform duration-200 ${
                    openIndex === i ? "rotate-45" : ""
                  }`}
                  aria-hidden="true"
                >
                  {"+"}
                </span>
              </button>
              {openIndex === i && (
                <div className="pb-5">
                  <p className="font-sans text-[15px] text-secondary leading-relaxed">
                    {item.a}
                  </p>
                  {item.journalLink && (
                    <Link
                      href="/blog"
                      className="inline-block mt-3 font-sans text-[14px] text-accent-bright underline-offset-2 hover:underline"
                    >
                      {"Read more in the Journal →"}
                    </Link>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
