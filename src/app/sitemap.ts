import type { MetadataRoute } from "next";
import { strategyEntries } from "@/content/strategy";
import { intellectualCapitalEntries } from "@/content/intellectualCapital";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();

function parseDateToDate(dateStr: string): Date {
  const months: Record<string, number> = {
    january: 0, february: 1, march: 2, april: 3, may: 4, june: 5,
    july: 6, august: 7, september: 8, october: 9, november: 10, december: 11,
  };
  const match = dateStr.match(/(\w+)\s+(\d{4})/i);
  if (!match) return new Date();
  const month = months[match[1].toLowerCase()];
  const year = parseInt(match[2], 10);
  return month !== undefined ? new Date(year, month, 1) : new Date();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/strategy`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/resume`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/contact`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.8 },
    { url: `${siteUrl}/intellectual-capital`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/reading`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
  ];

  const strategyRoutes: MetadataRoute.Sitemap = strategyEntries.map((entry) => ({
    url: `${siteUrl}/strategy/${entry.slug}`,
    lastModified: entry.date ? parseDateToDate(entry.date) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const intellectualCapitalRoutes: MetadataRoute.Sitemap =
    intellectualCapitalEntries.map((entry) => ({
      url: `${siteUrl}/intellectual-capital/${entry.slug}`,
      lastModified: parseDateToDate(entry.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [...staticRoutes, ...strategyRoutes, ...intellectualCapitalRoutes];
}
