"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Strategy", href: "/strategy" },
  { label: "Resume", href: "/resume" },
  { label: "Intellectual Capital", href: "/intellectual-capital" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-gray-200">
      <a
        href="#main-content"
        className="absolute -top-20 left-6 z-[60] px-4 py-2 bg-accent text-white text-sm font-medium transition-[top] focus:top-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        style={{ transitionDuration: "var(--home-motion-fast, 180ms)" }}
      >
        Skip to main content
      </a>
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <nav
          className="flex items-center justify-between h-14 md:h-16"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="font-medium text-foreground hover:text-accent transition-colors"
            style={{ transitionDuration: "var(--home-motion-fast, 180ms)" }}
          >
            Jaxson Robson
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-6 md:gap-8">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative text-sm pb-0.5 transition-colors hover:text-accent ${
                    active
                      ? "text-accent font-medium"
                      : "text-foreground/80"
                  }`}
                  style={{ transitionDuration: "var(--home-motion-fast, 180ms)" }}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-accent transition-transform origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                    style={{
                      width: "100%",
                      transitionDuration: "var(--home-motion-medium, 280ms)",
                      transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.25, 1)",
                    }}
                    aria-hidden
                  />
                </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 -mr-2 text-foreground hover:text-accent transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 rounded"
            style={{ transitionDuration: "var(--home-motion-fast, 180ms)" }}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
          >
            <span className="sr-only">
              {mobileMenuOpen ? "Close menu" : "Open menu"}
            </span>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile nav dropdown */}
        <div
          id="mobile-nav"
          aria-hidden={!mobileMenuOpen}
          className={`md:hidden overflow-hidden transition-all ease-out ${
            mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
          style={{ transitionDuration: "var(--home-motion-medium, 280ms)" }}
        >
          <ul className="py-4 border-t border-gray-200 space-y-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  className={`block py-3 px-2 text-sm transition-colors rounded ${
                    active
                      ? "text-accent font-medium bg-accent/5"
                      : "text-foreground/80 hover:text-accent hover:bg-gray-50"
                  }`}
                  style={{ transitionDuration: "var(--home-motion-fast, 180ms)" }}
                >
                  {item.label}
                </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </header>
  );
}
