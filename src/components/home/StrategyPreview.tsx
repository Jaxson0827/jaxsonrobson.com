import Link from "next/link";
import { strategyEntries } from "@/content/strategy";

const featuredCount = 3;

export default function StrategyPreview() {
  const featured = strategyEntries.slice(0, featuredCount);

  return (
    <section className="py-16 md:py-20 border-t border-gray-200">
      <span className="text-xs font-medium text-foreground-muted uppercase tracking-wider">
        Thinking
      </span>
      <h2 className="mt-2 text-2xl font-semibold text-foreground">
        How I think
      </h2>
      <p className="mt-3 text-foreground/70 max-w-2xl">
        Strategic breakdowns and operational analyses that show how I evaluate
        tradeoffs and make execution-focused decisions.
      </p>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {featured.map((entry) => (
          <Link
            key={entry.slug}
            href={`/strategy/${entry.slug}`}
            className="group block border border-gray-200 p-6 bg-white hover:border-accent/40 hover:shadow-sm transition-all duration-200"
          >
            <span className="text-xs font-medium text-foreground-muted uppercase tracking-wider">
              {entry.category}
            </span>
            <h3 className="mt-2 font-semibold text-foreground group-hover:text-accent transition-colors duration-200">
              {entry.title}
            </h3>
            <p className="mt-2 text-sm text-foreground/70 leading-relaxed line-clamp-2">
              {entry.excerpt}
            </p>
            <span className="mt-4 inline-block text-sm font-medium text-accent border-b border-transparent group-hover:border-accent transition-colors duration-200">
              Read analysis
            </span>
          </Link>
        ))}
      </div>
      <Link
        href="/strategy"
        className="mt-8 inline-block text-accent font-medium border-b border-accent hover:border-accent/70 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
      >
        View all analyses
      </Link>
    </section>
  );
}
