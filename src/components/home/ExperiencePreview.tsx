import Link from "next/link";
import { experience } from "@/content/resume";

const previewCount = 2;

export default function ExperiencePreview() {
  const featured = experience.slice(0, previewCount);

  return (
    <section className="py-16 md:py-20 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <span className="text-xs font-medium text-foreground-muted uppercase tracking-wider">
          Experience
        </span>
        <h2 className="mt-2 text-2xl font-semibold text-foreground">
          Execution record
        </h2>
        <p className="mt-3 text-foreground/70 max-w-2xl">
          Roles where I built systems, improved workflows, and led execution across
          teams.
        </p>
        <div className="mt-10 space-y-8">
          {featured.map((entry) => (
            <div key={`${entry.role}-${entry.company}`}>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <div>
                  <h3 className="font-semibold text-foreground">{entry.role}</h3>
                  <p className="text-foreground/80">{entry.company}</p>
                </div>
                <span className="text-sm text-foreground/60 shrink-0">
                  {entry.dateRange}
                </span>
              </div>
              {entry.bullets && entry.bullets.length > 0 && (
                <ul className="mt-3 space-y-1 pl-4 list-disc text-sm text-foreground/80 leading-relaxed">
                  {entry.bullets.slice(0, 3).map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        <Link
          href="/resume"
          className="mt-8 inline-flex items-center justify-center px-8 py-3.5 bg-accent text-white text-sm font-medium border border-accent hover:bg-accent/90 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          View full resume
        </Link>
      </div>
    </section>
  );
}
