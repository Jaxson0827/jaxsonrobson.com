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
