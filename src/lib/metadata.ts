import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site";

type BuildPageMetadataOptions = {
  pathname: string;
  title: string;
  description: string;
};

export function buildPageMetadata({
  pathname,
  title,
  description,
}: BuildPageMetadataOptions): Metadata {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}${pathname}`;

  return {
    title,
    description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
