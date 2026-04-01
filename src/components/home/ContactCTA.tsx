"use client";

import { useRef } from "react";
import Link from "next/link";
import { contactDetails } from "@/content/contact";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function ContactCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef, { stagger: 0.08 });

  return (
    <section ref={sectionRef} className="home-section home-section-bordered">
      <div className="home-section-inner">
        <h2 className="scroll-reveal max-w-2xl text-2xl font-semibold tracking-tight text-foreground" data-reveal>
          Let&apos;s talk operations and strategy.
        </h2>
        <p className="scroll-reveal mt-4 max-w-xl text-foreground/70" data-reveal>
          Whether you&apos;re improving process execution, building team systems, or
          hiring for an operations-focused role — I respond within 24 hours.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="scroll-reveal home-cta-primary focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            data-reveal
          >
            Discuss a role
          </Link>
          <Link
            href="/resume"
            className="scroll-reveal home-cta-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            data-reveal
          >
            View experience
          </Link>
          <a
            href={contactDetails.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="scroll-reveal home-cta-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            data-reveal
          >
            Connect on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
