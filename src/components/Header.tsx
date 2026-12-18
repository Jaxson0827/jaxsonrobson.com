"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { scroller } from "@/lib/scroller";

const navItems = [
  { label: "Projects", href: "/#projects" },
  { label: "Things I do", href: "/#things-i-do" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    scroller.lenis?.stop();
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      scroller.lenis?.start();
      toggle?.focus();
    };
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <a
        href="#main-content"
        className="absolute -top-20 left-6 z-50 bg-ink px-4 py-3 font-sans text-cream focus:top-3"
      >
        Skip to main content
      </a>
      <div className="page-width flex items-center justify-between py-6 md:py-9">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-serif text-lg font-bold tracking-tight md:text-xl"
        >
          {profile.name}
        </Link>
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(true)}
          className="inline-flex min-h-11 items-center font-serif text-lg font-semibold md:text-xl"
        >
          Menu
        </button>
      </div>

      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
        className="fixed inset-0 z-50 overflow-y-auto bg-ink text-cream"
      >
        <div className="page-width flex min-h-full flex-col py-6 md:py-9">
          <div className="flex items-center justify-between">
            <span className="inline-flex min-h-11 items-center font-serif text-lg font-bold md:text-xl">
              {profile.name}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 items-center font-serif text-lg font-semibold md:text-xl"
            >
              Close
            </button>
          </div>
          <nav aria-label="Main navigation" className="my-auto py-16">
            <ul className="space-y-2 md:space-y-4">
              {navItems.map((item, i) => (
                <li key={item.href}>
                  <Link
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="inline-block font-serif text-[2.6rem] font-bold leading-tight text-cream/90 transition-colors hover:text-cream md:text-7xl"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-wrap gap-x-10 gap-y-3 font-serif text-lg">
            <a href={`mailto:${profile.email}`} className="underline-link inline-flex min-h-11 items-center text-dust hover:text-cream">
              {profile.email}
            </a>
            <a
              href={profile.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-link inline-flex min-h-11 items-center text-dust hover:text-cream"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
