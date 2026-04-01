"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { heroContent } from "@/content/hero";

export default function Hero() {
  const {
    name,
    positioningStatement,
    focusAreas,
    credibilityHighlights,
    photoUrl,
  } = heroContent;

  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: () => {
          sectionRef.current
            ?.querySelectorAll<HTMLElement>(".hero-reveal, .hero-reveal-lg")
            .forEach((el) => { el.style.willChange = "auto"; });
        },
      });

      tl.to("[data-hero='photo']", {
        opacity: 1,
        y: 0,
        duration: 0.7,
      })
        .to(
          "[data-hero='title']",
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.55"
        )
        .to(
          "[data-hero='name']",
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.45"
        )
        .to(
          "[data-hero='statement']",
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.35"
        )
        .to(
          "[data-hero='tags']",
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.06 },
          "-=0.3"
        )
        .to(
          "[data-hero='cta']",
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
          "-=0.25"
        )
        .to(
          "[data-hero='cred']",
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.07 },
          "-=0.2"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="home-section relative flex min-h-[80vh] items-center overflow-hidden bg-white pt-16 md:pt-24"
    >
      <div className="home-section-inner flex w-full flex-col gap-10 md:flex-row md:items-start md:gap-16">
        <div className="hero-reveal shrink-0" data-hero="photo">
          {photoUrl ? (
            <Image
              src={photoUrl}
              alt={`${name} professional headshot`}
              width={200}
              height={260}
              className="object-cover border border-gray-200"
              priority
            />
          ) : (
            <div
              className="w-[200px] h-[260px] border border-gray-300 bg-gradient-to-br from-gray-100 to-gray-200"
              aria-label={`${name} profile image placeholder`}
            >
              <div className="w-full h-full flex items-end p-4">
                <span className="text-xs uppercase tracking-widest text-foreground/60">
                  Profile
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="max-w-2xl">
          <h1
            className="hero-reveal-lg text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl"
            data-hero="title"
          >
            Turning Strategy Into Execution
          </h1>
          <p
            className="hero-reveal mt-2 text-base md:text-lg text-foreground/80 font-medium"
            data-hero="name"
          >
            {name}
          </p>
          <div className="mt-4 w-12 h-px bg-foreground/20" aria-hidden />
          <p
            className="hero-reveal mt-4 text-xl md:text-2xl text-foreground-muted font-medium leading-snug"
            data-hero="statement"
          >
            {positioningStatement}
          </p>
          {focusAreas && focusAreas.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {focusAreas.map((area) => (
                <span
                  key={area}
                  className="hero-reveal inline-block px-3 py-1 text-sm text-foreground/80 border border-gray-300 bg-white"
                  data-hero="tags"
                >
                  {area}
                </span>
              ))}
            </div>
          )}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/resume"
              className="hero-reveal home-cta-primary focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              data-hero="cta"
            >
              See my execution record
            </Link>
            <Link
              href="/strategy"
              className="hero-reveal home-cta-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              data-hero="cta"
            >
              How I think
            </Link>
          </div>
          {credibilityHighlights && credibilityHighlights.length > 0 && (
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-foreground/75">
              {credibilityHighlights.map((highlight) => (
                <li
                  key={highlight}
                  className="hero-reveal border border-gray-200 bg-white px-3 py-2"
                  data-hero="cred"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
