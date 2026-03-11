import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStrategyBySlug } from "@/content/strategy";
import { strategyArticleContent } from "@/content/strategyContent";
import { ArticleJsonLd } from "@/components/JsonLd";
import { getSiteUrl } from "@/lib/site";
import { parseDateToISO, renderArticleContent } from "@/lib/articleContent";

type Props = {
  params: Promise<{ slug: string }>;
};

const siteUrl = getSiteUrl();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getStrategyBySlug(slug);
  if (!entry) return { title: "Not Found" };
  const canonicalUrl = `${siteUrl}/strategy/${slug}`;
  const publishedTime = entry.date
    ? parseDateToISO(entry.date)
    : undefined;
  return {
    title: `${entry.title} | Jaxson Robson`,
    description: entry.excerpt,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${entry.title} | Jaxson Robson`,
      description: entry.excerpt,
      url: canonicalUrl,
      type: "article",
      publishedTime,
      authors: ["Jaxson Robson"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${entry.title} | Jaxson Robson`,
      description: entry.excerpt,
    },
  };
}

export default async function StrategyArticlePage({ params }: Props) {
  const { slug } = await params;
  const entry = getStrategyBySlug(slug);
  const articleContent = strategyArticleContent[slug];

  if (!entry) notFound();

  const canonicalUrl = `${siteUrl}/strategy/${slug}`;
  const datePublished =
    (entry.date ? parseDateToISO(entry.date) : undefined) ?? "2024-01-01";

  return (
    <article className="max-w-4xl mx-auto py-20">
      <ArticleJsonLd
        headline={entry.title}
        description={entry.excerpt}
        datePublished={datePublished}
        url={canonicalUrl}
        author="Jaxson Robson"
      />
      <Link
        href="/strategy"
        className="text-sm text-foreground/70 hover:text-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
      >
        ← Back to Strategy
      </Link>
      <header className="mt-8">
        <span className="text-xs font-medium text-foreground-muted uppercase tracking-wider">
          {entry.category}
        </span>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">
          {entry.title}
        </h1>
        {entry.date && (
          <p className="mt-2 text-sm text-foreground/60">{entry.date}</p>
        )}
      </header>
      <div className="mt-10 prose prose-gray max-w-none">
        {articleContent ? (
          <div className="space-y-0">
            {renderArticleContent(articleContent.content, { enableTables: true })}
          </div>
        ) : (
          <p className="text-foreground/80">Full analysis coming soon.</p>
        )}
      </div>
    </article>
  );
}
