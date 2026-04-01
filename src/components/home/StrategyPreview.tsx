"use client";

import { useRef } from "react";
import Link from "next/link";
import { strategyEntries } from "@/content/strategy";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const featuredCount = 3;

export default function StrategyPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef, { stagger: 0.08 });

  const featured = strategyEntries.slice(0, featuredCount);

  return (
    <section ref={sectionRef} className="home-section home-section-bordered">
      <div className="home-section-inner">
        <span className="scroll-reveal home-eyebrow" data-reveal>Analysis</span>
        <h2 className="scroll-reveal home-heading" data-reveal>Strategic thinking in practice</h2>
        <p className="scroll-reveal home-copy" data-reveal>
          Strategic breakdowns and operational analyses that show how I evaluate
          tradeoffs and make execution-focused decisions.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {featured.map((entry) => (
            <Link
              key={entry.slug}
              href={`/strategy/${entry.slug}`}
              className="scroll-reveal home-surface-card group block"
              data-reveal
            >
              <span className="home-eyebrow">{entry.category}</span>
              <h3
                className="mt-2 font-semibold text-foreground transition-colors group-hover:text-accent"
                style={{ transitionDuration: "var(--home-motion-fast, 180ms)" }}
              >
                {entry.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-foreground/70">
                {entry.excerpt}
              </p>
              <span
                className="mt-4 inline-block border-b border-transparent text-sm font-medium text-accent transition-colors group-hover:border-accent"
                style={{ transitionDuration: "var(--home-motion-fast, 180ms)" }}
              >
                Read analysis
              </span>
            </Link>
          ))}
        </div>
        <Link
          href="/strategy"
          className="scroll-reveal home-link-inline mt-8 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          data-reveal
        >
          View all analyses
        </Link>
      </div>
    </section>
  );
}
