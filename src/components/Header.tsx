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
        className="page-width flex items-center justify-between py-4 md:py-6"
        aria-label="Main navigation"
      >
        <ul className="flex w-full justify-between sm:w-auto sm:gap-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className={linkStyle}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={profile.linkedIn}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden min-h-11 items-center border border-scribe/50 px-4 text-[0.9375rem] font-semibold text-white transition-colors hover:border-white hover:bg-layout-deep sm:inline-flex"
        >
          Connect on LinkedIn
        </a>
      </nav>
    </header>
  );
}
