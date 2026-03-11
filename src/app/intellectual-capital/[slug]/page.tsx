import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getIntellectualCapitalBySlug } from "@/content/intellectualCapital";
import { intellectualCapitalArticleContent } from "@/content/intellectualCapitalContent";
import { ArticleJsonLd } from "@/components/JsonLd";
import { getSiteUrl } from "@/lib/site";
import { parseDateToISO, renderArticleContent } from "@/lib/articleContent";

type Props = {
  params: Promise<{ slug: string }>;
};

const siteUrl = getSiteUrl();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getIntellectualCapitalBySlug(slug);
  if (!entry) return { title: "Not Found" };
  const canonicalUrl = `${siteUrl}/intellectual-capital/${slug}`;
  const publishedTime = parseDateToISO(entry.date);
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

export default async function IntellectualCapitalArticlePage({
  params,
}: Props) {
  const { slug } = await params;
  const entry = getIntellectualCapitalBySlug(slug);
  const articleContent = intellectualCapitalArticleContent[slug];

  if (!entry) notFound();

  const canonicalUrl = `${siteUrl}/intellectual-capital/${slug}`;
  const datePublished = parseDateToISO(entry.date) ?? "2024-01-01";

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
        href="/intellectual-capital"
        className="text-sm text-foreground/70 hover:text-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
      >
        ← Back to Intellectual Capital
      </Link>
      <header className="mt-8">
        <span className="text-xs font-medium text-foreground-muted uppercase tracking-wider">
          {entry.category}
        </span>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">
          {entry.title}
        </h1>
        <p className="mt-2 text-sm text-foreground/60">{entry.date}</p>
      </header>
      <div className="mt-10">
        {articleContent ? (
          <div className="space-y-0">
            {renderArticleContent(articleContent.content)}
          </div>
        ) : (
          <p className="text-foreground/80">Full content coming soon.</p>
        )}
      </div>
    </article>
  );
}
