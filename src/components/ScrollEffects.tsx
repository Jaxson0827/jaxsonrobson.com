"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { scroller } from "@/lib/scroller";

/**
 * All scroll-driven motion on the page, set up from data attributes so the
 * page itself stays plain server-rendered HTML:
 *
 *   data-bg="#hex"          section: the page color shifts to this as it scrolls in
 *   data-hero               the headline drifts back and fades as you scroll away
 *   data-reveal="words"     text brightens word by word as it scrolls through
 *   data-reveal="up"        element (or each child, with data-stagger) rises in once
 *   data-parallax="0.3"     element moves at a different speed from the page
 *   data-stack              sticky cards: each one sinks back as the next covers it
 *
 * Nothing runs for visitors who prefer reduced motion.
 */
export default function ScrollEffects() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const mm = gsap.matchMedia();
    let cancelled = false;

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const root = document.documentElement;
      root.classList.add("motion");

      const lenis = new Lenis({ anchors: true, lerp: 0.1 });
      scroller.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Page color follows the section in the middle of the screen.
      const sections = gsap.utils.toArray<HTMLElement>("[data-bg]");
      if (sections[0]) gsap.set(document.body, { backgroundColor: sections[0].dataset.bg });
      sections.forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive) {
              gsap.to(document.body, {
                backgroundColor: section.dataset.bg,
                duration: 0.7,
                ease: "power2.out",
                overwrite: "auto",
              });
            }
          },
        });
      });

      const hero = document.querySelector<HTMLElement>("[data-hero]");
      if (hero) {
        gsap.to(hero, {
          scale: 0.9,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax) || 0.2;
        gsap.fromTo(
          el,
          { yPercent: speed * 60 },
          {
            yPercent: -speed * 60,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="up"]').forEach((el) => {
        const targets = el.hasAttribute("data-stagger") ? Array.from(el.children) : [el];
        gsap.from(targets, {
          y: 48,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // Split text into words only after the fonts load, so the words measure right.
      const splits: SplitText[] = [];
      document.fonts.ready.then(() => {
        if (cancelled) return;
        gsap.utils.toArray<HTMLElement>('[data-reveal="words"]').forEach((el) => {
          const split = SplitText.create(el, { type: "words", aria: "auto" });
          splits.push(split);
          gsap.fromTo(
            split.words,
            { opacity: 0.16 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 62%", scrub: true },
            }
          );
        });
        ScrollTrigger.refresh();
      });

      return () => {
        splits.forEach((split) => split.revert());
        gsap.ticker.remove(tick);
        lenis.destroy();
        scroller.lenis = null;
        root.classList.remove("motion");
        gsap.set(document.body, { clearProps: "backgroundColor" });
      };
    });

    // The stacked cards only pin on tall desktop windows (the `stack` screen in
    // tailwind.config.ts), so their sink-back effect only runs there too.
    mm.add(
      "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (min-height: 700px)",
      () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack] > *");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          // Explicit start values: GSAP can't tween a filter up from "none".
          gsap.fromTo(
            card,
            { scale: 1, filter: "brightness(1)" },
            {
              scale: 0.92,
              filter: "brightness(0.55)",
              ease: "none",
              scrollTrigger: { trigger: next, start: "top bottom", end: "top 15%", scrub: true },
            }
          );
        });
      }
    );

    return () => {
      cancelled = true;
      mm.revert();
    };
  }, []);

  return null;
}
