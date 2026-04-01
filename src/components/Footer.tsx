import { contactDetails } from "@/content/contact";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-12">
        <div className="flex flex-col gap-6 text-sm text-foreground/70">
          <div>
            <p className="font-medium text-foreground">Jaxson Robson</p>
            <p className="mt-0.5">
              Strategy-focused business leader developing expertise in corporate
              growth, operations, and competitive advantage.
            </p>
          </div>
          <div className="flex gap-6">
            <a
              href={`mailto:${contactDetails.email}`}
              className="hover:text-accent transition-colors rounded focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              style={{ transitionDuration: "var(--home-motion-fast, 180ms)" }}
            >
              Email
            </a>
            <a
              href={contactDetails.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors rounded focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              style={{ transitionDuration: "var(--home-motion-fast, 180ms)" }}
            >
              LinkedIn
            </a>
          </div>
          <p className="text-foreground/50 text-xs mt-2">
            © {currentYear} Jaxson Robson
          </p>
        </div>
      </div>
    </footer>
  );
}
