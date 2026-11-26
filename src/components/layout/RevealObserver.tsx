"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Scroll-in reveal for every element marked `data-reveal` (ADR 0025).
// Elements already on screen at load are left alone (no flicker, no LCP delay);
// everything below the fold fades/slides in once its top enters the viewport,
// with a short stagger between neighbours revealed together. Driven by scroll
// position rather than IntersectionObserver so that jumps (anchor links, fast
// flings, End key) can never leave a block hidden above the viewport.
// Animations inside a pending element (waffle cells, chart draw-in) wait for it.
// Without JS or with reduced motion, nothing is ever hidden.

const STAGGER_MS = 90;
const TRIGGER = 0.92; // reveal when the top passes 92% of the viewport height

export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pending: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * TRIGGER) return;
      el.classList.add("reveal-pending");
      pending.push(el);
    });
    if (pending.length === 0) return;

    function reveal(el: HTMLElement, delay: number) {
      el.style.transitionDelay = `${delay}ms`;
      el.classList.add("reveal-in");
      el.classList.remove("reveal-pending");
      el.addEventListener(
        "transitionend",
        () => {
          el.classList.remove("reveal-in");
          el.style.transitionDelay = "";
        },
        { once: true },
      );
    }

    function check() {
      const line = window.innerHeight * TRIGGER;
      const counts = new Map<Element | null, number>();
      for (let i = pending.length - 1; i >= 0; i--) {
        if (pending[i].getBoundingClientRect().top >= line) continue;
        pending.splice(i, 1);
      }
      // Re-walk in DOM order so the stagger runs top-to-bottom, left-to-right
      document.querySelectorAll<HTMLElement>(".reveal-pending").forEach((el) => {
        if (pending.includes(el)) return;
        const n = counts.get(el.parentElement) ?? 0;
        counts.set(el.parentElement, n + 1);
        reveal(el, n * STAGGER_MS);
      });
      if (pending.length === 0) stop();
    }
    // Called straight from scroll/resize (a couple of dozen rect reads at most),
    // not via requestAnimationFrame, which pauses in hidden or background views.
    function stop() {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    }

    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    check();

    return () => {
      stop();
      // Leave nothing hidden if the page changes before these were reached
      document.querySelectorAll(".reveal-pending").forEach((el) => el.classList.remove("reveal-pending"));
    };
  }, [pathname]);

  return null;
}
