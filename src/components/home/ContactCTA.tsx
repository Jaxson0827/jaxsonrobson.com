import Link from "next/link";
import { contactDetails } from "@/content/contact";

export default function ContactCTA() {
  return (
    <section className="py-14 md:py-16 border-t border-gray-200">
      <h2 className="text-2xl font-semibold text-foreground max-w-2xl">
        Open to operations and strategy conversations.
      </h2>
      <p className="mt-4 text-foreground/70 max-w-xl">
        If you are improving process execution, building team systems, or hiring
        for an operations-focused role, I would be glad to connect.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-3.5 bg-accent text-white text-sm font-medium border border-accent hover:bg-accent/90 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          Discuss a role
        </Link>
        <Link
          href="/resume"
          className="inline-flex items-center justify-center px-8 py-3.5 border border-gray-300 text-foreground text-sm font-medium hover:border-accent hover:text-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          View experience
        </Link>
        <a
          href={contactDetails.linkedIn}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-8 py-3.5 border border-gray-300 text-foreground text-sm font-medium hover:border-accent hover:text-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          Connect on LinkedIn
        </a>
      </div>
    </section>
  );
}
