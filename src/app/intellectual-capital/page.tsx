import type { Metadata } from "next";
import Link from "next/link";
import { intellectualCapitalEntries } from "@/content/intellectualCapital";
import PageHeader from "@/components/layout/PageHeader";
import SectionBlock from "@/components/layout/SectionBlock";
import { buildPageMetadata } from "@/lib/metadata";

const title = "Intellectual Capital | Jaxson Robson";
const description =
  "Personal frameworks, leadership notes, book synthesis, and strategy memos.";

export const metadata: Metadata = buildPageMetadata({
  pathname: "/intellectual-capital",
  title,
  description,
});

export default function IntellectualCapitalPage() {
  return (
    <article className="page-shell">
      <PageHeader
        title="Intellectual Capital"
        description="Frameworks, notes, and synthesis from reading and experience. How I think about strategy, leadership, and execution."
      />

      <SectionBlock className="space-y-0">
        {intellectualCapitalEntries.map((entry) => (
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
            <p className="meta-text mt-1">{entry.date}</p>
            <p className="mt-2 text-foreground/80 leading-relaxed">
              {entry.excerpt}
            </p>
            <Link
              href={`/intellectual-capital/${entry.slug}`}
              className="mt-4 inline-block text-accent font-medium border-b border-accent hover:border-accent/70 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              Read note
            </Link>
          </div>
        ))}
      </SectionBlock>
    </article>
  );
}
