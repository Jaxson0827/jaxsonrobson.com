import Image from "next/image";
import Link from "next/link";
import { heroContent } from "@/content/hero";

export default function Hero() {
  const {
    name,
    positioningStatement,
    focusAreas,
    credibilityHighlights,
    photoUrl,
  } = heroContent;

  return (
    <section className="relative min-h-[80vh] flex items-center pt-16 md:pt-24 pb-20 md:pb-24 overflow-hidden bg-white">
      <div className="flex flex-col md:flex-row md:items-start gap-10 md:gap-16 w-full">
        {/* Photo placeholder or real image */}
        <div className="shrink-0">
          {photoUrl ? (
            <Image
              src={photoUrl}
              alt={`${name} professional headshot`}
              width={200}
              height={260}
              className="object-cover border border-gray-200"
              priority
            />
          ) : (
            <div
              className="w-[200px] h-[260px] border border-gray-300 bg-gradient-to-br from-gray-100 to-gray-200"
              aria-label={`${name} profile image placeholder`}
            >
              <div className="w-full h-full flex items-end p-4">
                <span className="text-xs uppercase tracking-widest text-foreground/60">
                  Profile
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="max-w-2xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">
            Turning Strategy Into Execution
          </h1>
          <p className="mt-2 text-base md:text-lg text-foreground/80 font-medium">
            {name}
          </p>
          <div className="mt-4 w-12 h-px bg-foreground/20" aria-hidden />
          <p className="mt-4 text-xl md:text-2xl text-foreground-muted font-medium leading-snug">
            {positioningStatement}
          </p>
          {focusAreas && focusAreas.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {focusAreas.map((area) => (
                <span
                  key={area}
                  className="inline-block px-3 py-1 text-sm text-foreground/80 border border-gray-300 bg-white"
                >
                  {area}
                </span>
              ))}
            </div>
          )}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link
              href="/resume"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-accent text-white text-sm font-medium border border-accent hover:bg-accent/90 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              View operational projects
            </Link>
            <Link
              href="/strategy"
              className="inline-flex items-center justify-center px-8 py-3.5 border border-gray-300 text-foreground text-sm font-medium hover:border-accent hover:text-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              How I think
            </Link>
          </div>
          {credibilityHighlights && credibilityHighlights.length > 0 && (
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-foreground/75">
              {credibilityHighlights.map((highlight) => (
                <li key={highlight} className="border border-gray-200 bg-white px-3 py-2">
                  {highlight}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
