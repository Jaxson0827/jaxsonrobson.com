import { profile, projects } from "@/content/profile";

const columns = [
  {
    heading: "This Site",
    links: [
      { label: "Back to Top", href: "#top" },
      { label: "Projects", href: "/#projects" },
      { label: "Things I Do", href: "/#things-i-do" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    heading: "Also by Jaxson",
    links: projects
      .filter((project) => project.name !== "Yeti Welding")
      .map((project) => ({ label: project.name, href: project.url, external: true })),
  },
  {
    heading: "Elsewhere",
    links: [
      { label: "LinkedIn", href: profile.linkedIn, external: true },
      { label: "Email", href: `mailto:${profile.email}` },
    ],
  },
];

export default function Footer() {
  return (
    <footer data-bg="#252222" className="bg-ink text-cream">
      <div className="page-width pb-12 pt-24 md:pt-32">
        <div className="grid gap-12 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.heading}>
              <h2 className="font-serif text-xl font-semibold">{column.heading}</h2>
              <ul className="mt-5 space-y-1">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...("external" in link && link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="inline-flex min-h-11 items-center font-serif text-xl font-semibold text-dust transition-colors hover:text-cream"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-20 font-sans text-sm text-dust md:mt-28">
          © {new Date().getFullYear()} {profile.name}, {profile.location}
        </p>
      </div>
    </footer>
  );
}
