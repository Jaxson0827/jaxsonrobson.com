import type { Metadata } from "next";
import Link from "next/link";
import { strategyEntries } from "@/content/strategy";
import PageHeader from "@/components/layout/PageHeader";
import SectionBlock from "@/components/layout/SectionBlock";
import { buildPageMetadata } from "@/lib/metadata";

const title = "Strategy | Jaxson Robson";
const description =
  "Strategy analyses, market research, and operational case studies demonstrating executive thinking.";

export const metadata: Metadata = buildPageMetadata({
  pathname: "/strategy",
  title,
  description,
});

export default function StrategyPage() {
  return (
    <article className="page-shell">
      <PageHeader
        title="Strategy"
        description="Analyses and case studies that demonstrate how I think about business strategy, market dynamics, and operational improvement."
      />

      <SectionBlock className="space-y-0">
        {strategyEntries.map((entry) => (
          <div
            key={entry.slug}
            className="border-b border-gray-200 py-8 first:pt-0 last:border-b-0"
          >
            <span className="eyebrow-text">
              {entry.category}
            </span>
            <h2 className="mt-2 font-semibold text-foreground">
              {entry.title}
            </h2>
            {entry.date && (
              <p className="meta-text mt-1">{entry.date}</p>
            )}
            <p className="mt-2 text-foreground/80 leading-relaxed">
              {entry.excerpt}
            </p>
            <Link
              href={`/strategy/${entry.slug}`}
              className="mt-4 inline-block text-accent font-medium border-b border-accent hover:border-accent/70 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              Read analysis
            </Link>
          </div>
        ))}
      </SectionBlock>
    </article>
  );
}
