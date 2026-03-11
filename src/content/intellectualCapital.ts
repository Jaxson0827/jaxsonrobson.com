import { assertUniqueSlugs } from "@/content/types";

export type IntellectualCapitalCategory =
  | "Framework"
  | "Leadership Notes"
  | "Book Synthesis"
  | "Strategy Memo";

export interface IntellectualCapitalEntry {
  title: string;
  category: IntellectualCapitalCategory;
  excerpt: string;
  slug: string;
  date: string;
}

const intellectualCapitalEntriesData = [
  {
    title: "My Framework for Evaluating Competitive Advantage",
    category: "Framework",
    excerpt:
      "A structured approach to assessing moats, barriers to entry, and sustainable differentiation in business.",
    slug: "framework-competitive-advantage",
    date: "March 2024",
  },
  {
    title: "Lessons from Leading My First Team",
    category: "Leadership Notes",
    excerpt:
      "What I learned about accountability, delegation, and conflict resolution when leading a 6-person consulting team.",
    slug: "lessons-leading-first-team",
    date: "February 2024",
  },
  {
    title: "What Good Strategy/Bad Strategy Taught Me About Execution Discipline",
    category: "Book Synthesis",
    excerpt:
      "Application of Richard Rumelt's framework—not a summary, but how it changed my approach to strategy and execution.",
    slug: "good-strategy-bad-strategy",
    date: "January 2024",
  },
] satisfies readonly IntellectualCapitalEntry[];

assertUniqueSlugs(intellectualCapitalEntriesData, "intellectual capital entries");

export const intellectualCapitalEntries: readonly IntellectualCapitalEntry[] =
  intellectualCapitalEntriesData;

export function getIntellectualCapitalBySlug(
  slug: string
): IntellectualCapitalEntry | undefined {
  return intellectualCapitalEntries.find((e) => e.slug === slug);
}
