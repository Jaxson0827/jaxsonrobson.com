import Link from "next/link";
import { profile } from "@/content/profile";

const navItems = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];

const linkStyle =
  "inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-scribe/85 transition-colors hover:text-white";

export default function Header() {
  return (
    <header className="bg-layout text-scribe">
      <a
        href="#main-content"
        className="absolute -top-20 left-6 z-50 bg-white px-4 py-3 font-semibold text-layout focus:top-3"
      >
        Skip to main content
      </a>
      <nav
        className="page-width flex items-start justify-between gap-3 py-4 sm:items-center md:py-6"
        aria-label="Main navigation"
      >
        {/* Two by two on phones, so all four links fit beside the LinkedIn button. */}
        <ul className="grid grid-cols-[auto_auto] gap-x-5 sm:flex sm:gap-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={linkStyle}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <a
          href={profile.linkedIn}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 shrink-0 items-center border border-scribe/50 px-3 text-[0.9375rem] font-semibold text-white transition-colors hover:border-white hover:bg-layout-deep sm:px-4"
        >
          <span className="hidden sm:inline">Connect on&nbsp;</span>LinkedIn
        </a>
      </nav>
    </header>
  );
}
