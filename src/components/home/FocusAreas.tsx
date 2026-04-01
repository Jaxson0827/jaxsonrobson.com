"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { experience } from "@/content/resume";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import ConnectorLines from "./ConnectorLines";

export default function FocusAreas() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  useScrollReveal(sectionRef, { stagger: 0.08 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || revealed) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setRevealed(true), 800);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [revealed]);

  const primaryRole = experience[0];
  const secondRole = experience[1];
  const thirdRole = experience[2];

  const proofCards = [
    {
      title: "Documentation systems",
      description:
        secondRole?.bullets?.[1] ??
        "Built documentation and repeatable planning systems for team execution.",
    },
    {
      title: "Process optimization",
      description:
        thirdRole?.bullets?.[0] ??
        "Improved workflow speed and coordination through structured process changes.",
    },
    {
      title: "Cross-functional delivery",
      description:
        primaryRole?.bullets?.[0] ??
        "Led cross-functional teams and owned delivery from planning to execution.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="home-section border-y border-gray-200"
    >
      <div className="home-section-inner">
        <span className="scroll-reveal home-eyebrow" data-reveal>
          Execution proof
        </span>
        <h2 className="scroll-reveal home-heading" data-reveal>
          Real operating work, measurable outcomes
        </h2>
        <div ref={gridRef} className="home-grid-cards connector-grid">
          {proofCards.map((card, i) => (
            <article
              key={card.title}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={`scroll-reveal home-surface-card connector-card ${
                hoveredIndex !== null && hoveredIndex !== i
                  ? "connector-card--dimmed"
                  : ""
              } ${
                hoveredIndex === i ? "connector-card--active" : ""
              }`}
              data-reveal
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => setHoveredIndex(i)}
              onBlur={() => setHoveredIndex(null)}
              tabIndex={0}
            >
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                {card.title}
              </h3>
              <p className="mt-3 text-sm text-foreground/75 leading-relaxed">
                {card.description}
              </p>
            </article>
          ))}
          <ConnectorLines
            gridRef={gridRef}
            cardRefs={cardRefs}
            hoveredIndex={hoveredIndex}
            revealed={revealed}
          />
        </div>
        <Link
          href="/resume"
          className="scroll-reveal home-link-inline mt-8 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          data-reveal
        >
          See full execution record
        </Link>
      </div>
    </section>
  );
}
