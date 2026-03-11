export type DatedSlugEntry = {
  slug: string;
  date?: string;
};

export type ReadingItem = {
  title: string;
  author: string;
  dateRead: string;
  reflection: string;
  coverImage?: string;
};

export type RecentReadingItem = ReadingItem & {
  archiveHref: string;
};

export function assertUniqueSlugs<T extends DatedSlugEntry>(
  entries: readonly T[],
  sourceName: string
): void {
  const seen = new Set<string>();
  for (const entry of entries) {
    if (seen.has(entry.slug)) {
      throw new Error(`Duplicate slug "${entry.slug}" in ${sourceName}.`);
    }
    seen.add(entry.slug);
  }
}
