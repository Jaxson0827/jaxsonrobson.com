import Link from "next/link";
import { profile } from "@/content/profile";
import ResumeDownloadLink from "@/components/ResumeDownloadLink";

const navItems = [
  { label: "Experience", href: "/#experience" },
  { label: "Education", href: "/#education" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="absolute -top-20 left-6 z-[60] bg-accent px-4 py-2 text-sm font-medium text-white transition-[top] duration-200 focus:top-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
      >
        Skip to main content
      </a>
      <nav
        className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-4 px-6 md:h-16"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="font-semibold text-foreground transition-colors duration-200 hover:text-accent"
        >
          {profile.name}
        </Link>
        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 sm:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-foreground/75 transition-colors duration-200 hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ResumeDownloadLink variant="compact" />
        </div>
      </nav>
    </header>
  );
}
