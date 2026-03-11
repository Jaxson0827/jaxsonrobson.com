export function PersonJsonLd({
  name,
  jobTitle,
  description,
  url,
  sameAs,
  image,
}: {
  name: string;
  jobTitle: string;
  description: string;
  url: string;
  sameAs: string[];
  image?: string | null;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle,
    description,
    url,
    sameAs,
    ...(image && { image }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ArticleJsonLd({
  headline,
  description,
  datePublished,
  url,
  author,
}: {
  headline: string;
  description: string;
  datePublished: string;
  url: string;
  author: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    datePublished,
    url,
    author: {
      "@type": "Person",
      name: author,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
