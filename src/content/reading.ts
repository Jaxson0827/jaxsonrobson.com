import type { ReadingItem, RecentReadingItem } from "@/content/types";

export const recentRead: RecentReadingItem = {
  title: "Good Strategy Bad Strategy",
  author: "Richard Rumelt",
  dateRead: "March 2024",
  reflection:
    "This book sharpened the way I think about strategy as a clear diagnosis of problems rather than vague ambition. The most valuable takeaway was how effective strategy often comes from identifying the real constraint in a system.",
  coverImage: undefined,
  archiveHref: "/reading",
};

const archiveData = [
  {
    title: "The Effective Executive",
    author: "Peter Drucker",
    dateRead: "February 2024",
    reflection:
      "A focused look at what makes execution effective—clarity of priorities, contribution to results, and disciplined use of time. The emphasis on doing the right things rather than doing things right resonated strongly.",
    coverImage: undefined,
  },
  {
    title: "High Output Management",
    author: "Andy Grove",
    dateRead: "January 2024",
    reflection:
      "Grove's framework for managerial leverage and one-on-ones has influenced how I think about structured communication and getting the most from limited time. The output-oriented mindset is practical and actionable.",
    coverImage: undefined,
  },
  ] satisfies readonly ReadingItem[];

export const archive: readonly ReadingItem[] = archiveData;
