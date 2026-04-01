"use client";

import { useRef } from "react";
import Link from "next/link";
import { experience } from "@/content/resume";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const previewCount = 2;

export default function ExperiencePreview() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  const featured = experience.slice(0, previewCount);

  return (
    <section ref={sectionRef} className="home-section home-section-bordered">
      <div className="home-section-inner">
        <span className="scroll-reveal home-eyebrow" data-reveal>Experience</span>
        <h2 className="scroll-reveal home-heading" data-reveal>Where this played out</h2>
        <p className="scroll-reveal home-copy" data-reveal>
          Systems built, workflows improved, and teams coordinated — across
          consulting, operations, and cross-functional delivery.
        </p>
        <div className="mt-10 space-y-8">
          {featured.map((entry) => (
            <div key={`${entry.role}-${entry.company}`} className="scroll-reveal" data-reveal>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <div>
                  <h3 className="font-semibold text-foreground">{entry.role}</h3>
                  <p className="text-foreground/80">{entry.company}</p>
                </div>
                <span className="text-sm text-foreground/60 shrink-0">
                  {entry.dateRange}
                </span>
              </div>
              {entry.bullets && entry.bullets.length > 0 && (
                <ul className="mt-3 space-y-1 pl-4 list-disc text-sm text-foreground/80 leading-relaxed">
                  {entry.bullets.slice(0, 3).map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        <Link
          href="/resume"
          className="scroll-reveal home-cta-primary mt-8 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          data-reveal
        >
          View full resume
        </Link>
      </div>
    </section>
  );
}
