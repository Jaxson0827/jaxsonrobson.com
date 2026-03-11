import Link from "next/link";
import { aboutContent } from "@/content/about";

export default function AboutPreview() {
  return (
    <section className="py-14 md:py-16 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <span className="text-xs font-medium text-foreground-muted uppercase tracking-wider">
          About
        </span>
        <h2 className="mt-2 text-2xl font-semibold text-foreground">
          Operator perspective
        </h2>
        <div className="max-w-2xl mt-6">
          <p className="text-foreground/80 leading-relaxed">
            {aboutContent.mission}
          </p>
          <Link
            href="/about"
            className="mt-6 inline-flex items-center text-accent font-medium border-b border-accent hover:border-accent/70 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            How I approach operations
          </Link>
        </div>
      </div>
    </section>
  );
}
