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
        className="absolute -top-20 left-6 z-[60] px-4 py-2 bg-accent text-white text-sm font-medium transition-[top] duration-200 focus:top-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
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
            className="font-medium text-foreground hover:text-accent transition-colors duration-200"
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
                  className={`text-sm transition-colors duration-200 hover:text-accent ${
                    active
                      ? "text-accent font-medium"
                      : "text-foreground/80"
                  }`}
                >
                  {item.label}
                </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 -mr-2 text-foreground hover:text-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 rounded"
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
          className={`md:hidden overflow-hidden transition-all duration-200 ease-out ${
            mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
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
                  className={`block py-3 px-2 text-sm transition-colors duration-200 rounded ${
                    active
                      ? "text-accent font-medium bg-accent/5"
                      : "text-foreground/80 hover:text-accent hover:bg-gray-50"
                  }`}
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
