/** The live address. The bare domain redirects to www, so www is canonical. */
const PRODUCTION_URL = "https://www.jaxsonrobson.com";

function normalizeSiteUrl(url: string): string {
  return url.replace(/\/+$/, "");
}

/**
 * Base URL for canonical links, the sitemap, and link previews.
 * Works on Vercel with no configuration: previews use their own address and
 * production uses the real domain. NEXT_PUBLIC_SITE_URL overrides both.
 */
export function getSiteUrl(): string {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredUrl) {
    return normalizeSiteUrl(configuredUrl);
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (process.env.VERCEL_ENV === "preview" && vercelUrl) {
    return normalizeSiteUrl(`https://${vercelUrl}`);
  }

  if (process.env.NODE_ENV !== "production") {
    return "http://localhost:3000";
  }

  return PRODUCTION_URL;
}
