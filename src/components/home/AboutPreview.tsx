"use client";

import { useRef } from "react";
import Link from "next/link";
import { aboutContent } from "@/content/about";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function AboutPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  return (
    <section ref={sectionRef} className="home-section home-section-bordered">
      <div className="home-section-inner">
        <span className="scroll-reveal home-eyebrow" data-reveal>About</span>
        <h2 className="scroll-reveal home-heading" data-reveal>Operator perspective</h2>
        <div className="max-w-2xl mt-6">
          <p className="scroll-reveal leading-relaxed text-foreground/80" data-reveal>
            {aboutContent.mission}
          </p>
          <Link
            href="/about"
            className="scroll-reveal home-link-inline mt-6 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            data-reveal
          >
            How I approach operations
          </Link>
        </div>
      </div>
    </section>
  );
}
