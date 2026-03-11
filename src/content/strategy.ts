import { assertUniqueSlugs } from "@/content/types";

export type StrategyCategory =
  | "Company Strategy"
  | "Market Analysis"
  | "Operational Case Study"
  | "Consulting Breakdown";

export interface StrategyEntry {
  title: string;
  category: StrategyCategory;
  excerpt: string;
  slug: string;
  date?: string;
  wordCount?: number;
  hasCharts?: boolean;
}

const strategyEntriesData = [
  {
    title: "Building Operating Structure for a 25-Member Organization",
    category: "Operational Case Study",
    excerpt:
      "A practical breakdown of how planning systems, ownership structure, and documentation improved consistency in team execution.",
    slug: "student-org-operations",
    date: "January 2024",
    wordCount: 900,
    hasCharts: false,
  },
  {
    title: "Why Netflix Defeated Blockbuster (Strategy Analysis)",
    category: "Company Strategy",
    excerpt:
      "How Netflix's shift from DVD-by-mail to streaming, combined with content investment and data-driven personalization, created an insurmountable competitive advantage.",
    slug: "netflix-vs-blockbuster",
    date: "March 2024",
    wordCount: 1200,
    hasCharts: true,
  },
  {
    title: "Costco vs Walmart Business Model Comparison",
    category: "Company Strategy",
    excerpt:
      "A structured analysis of two retail giants: membership economics vs. scale economics, and how each model drives profitability differently.",
    slug: "costco-vs-walmart",
    date: "February 2024",
    wordCount: 1500,
    hasCharts: true,
  },
] satisfies readonly StrategyEntry[];

assertUniqueSlugs(strategyEntriesData, "strategy entries");

export const strategyEntries: readonly StrategyEntry[] = strategyEntriesData;

export function getStrategyBySlug(slug: string): StrategyEntry | undefined {
  return strategyEntries.find((e) => e.slug === slug);
}
