"use client";

import { type RefObject, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealOptions {
  stagger?: number;
  start?: string;
}

const DEFAULTS: Required<ScrollRevealOptions> = {
  stagger: 0.1,
  start: "top 85%",
};

export function useScrollReveal(
  sectionRef: RefObject<HTMLElement | null>,
  options?: ScrollRevealOptions
) {
  const { stagger, start } = { ...DEFAULTS, ...options };

  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((child) => {
        child.style.opacity = "1";
        child.style.transform = "none";
      });
      return;
    }

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll("[data-reveal]");
      if (!targets.length) return;

      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
        onComplete: () => {
          targets.forEach((t) => {
            (t as HTMLElement).style.willChange = "auto";
          });
        },
      });
    }, el);

    return () => ctx.revert();
  }, [sectionRef, stagger, start]);
}
