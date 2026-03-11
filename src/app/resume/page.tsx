import type { Metadata } from "next";
import {
  experience,
  education,
  skillGroups,
  leadership,
  pdfUrl,
} from "@/content/resume";
import {
  speaking,
  certifications,
  recommendations,
} from "@/content/credibility";
import PageHeader from "@/components/layout/PageHeader";
import SectionBlock from "@/components/layout/SectionBlock";
import { buildPageMetadata } from "@/lib/metadata";

const title = "Resume | Jaxson Robson";
const description =
  "Professional experience, education, and skills of Jaxson Robson.";

export const metadata: Metadata = buildPageMetadata({
  pathname: "/resume",
  title,
  description,
});

export default function ResumePage() {
  return (
    <article className="page-shell">
      <PageHeader
        title="Resume"
        description="Focused on business operations, systems thinking, and disciplined execution. I bring structure and clarity to how work gets done."
      />

      <SectionBlock title="Experience">
        <div className="mt-8 space-y-8">
          {experience.map((entry) => (
            <div
              key={`${entry.role}-${entry.company}`}
              className="border-b border-gray-200 pb-8 last:border-b-0 last:pb-0"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <div>
                  <h3 className="font-semibold text-foreground">{entry.role}</h3>
                  <p className="text-foreground/80">{entry.company}</p>
                </div>
                <span className="meta-text shrink-0">
                  {entry.dateRange}
                </span>
              </div>
              {entry.bullets && entry.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 pl-4 list-disc text-foreground/80 leading-relaxed">
                  {entry.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </SectionBlock>

      {leadership && leadership.length > 0 && (
        <SectionBlock title="Leadership Experience">
          <div className="mt-8 space-y-8">
            {leadership.map((entry) => (
              <div
                key={`${entry.role}-${entry.organization}`}
                className="border-b border-gray-200 pb-8 last:border-b-0 last:pb-0"
              >
                <div>
                  <h3 className="font-semibold text-foreground">
                    {entry.role}
                  </h3>
                  <p className="text-foreground/80">
                    {entry.organization}
                    {entry.scope && ` — ${entry.scope}`}
                  </p>
                </div>
                {entry.highlights && entry.highlights.length > 0 && (
                  <ul className="mt-4 space-y-2 pl-4 list-disc text-foreground/80 leading-relaxed">
                    {entry.highlights.map((highlight, i) => (
                      <li key={i}>{highlight}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </SectionBlock>
      )}

      <SectionBlock title="Education">
        <div className="mt-6">
          <h3 className="font-semibold text-foreground">{education.program}</h3>
          <p className="text-foreground/80">{education.institution}</p>
          {education.year && (
            <p className="meta-text mt-1">{education.year}</p>
          )}
        </div>
      </SectionBlock>

      <SectionBlock title="Skills & Tools">
        <div className="mt-6 space-y-6">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h3 className="text-sm font-medium text-foreground/70 uppercase tracking-wider">
                {group.category}
              </h3>
              <p className="mt-2 text-sm text-foreground/70 leading-relaxed">
                {group.items.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </SectionBlock>

      <SectionBlock title="Professional Credentials">
        <div className="mt-6 space-y-6">
          <div>
            <a
              href={pdfUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 bg-accent text-white text-sm font-medium border border-accent hover:bg-accent/90 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              Download resume (PDF)
            </a>
          </div>
          {speaking && speaking.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-foreground/70 uppercase tracking-wider">
                Speaking & Presentations
              </h3>
              <ul className="mt-2 space-y-2">
                {speaking.map((item) => (
                  <li key={item.title} className="text-foreground/80">
                    <span className="font-medium">{item.title}</span>
                    {item.context && (
                      <span className="text-foreground/60"> — {item.context}</span>
                    )}
                    {item.description && (
                      <span className="block text-sm mt-0.5">
                        {item.description}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {certifications && certifications.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-foreground/70 uppercase tracking-wider">
                Certifications
              </h3>
              <ul className="mt-2 space-y-2">
                {certifications.map((item) => (
                  <li key={item.name} className="text-foreground/80">
                    <span className="font-medium">{item.name}</span>
                    {item.issuer && (
                      <span className="text-foreground/60">
                        {" "}
                        — {item.issuer}
                      </span>
                    )}
                    {item.year && (
                      <span className="text-foreground/60">, {item.year}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {recommendations && recommendations.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-foreground/70 uppercase tracking-wider">
                Recommendations
              </h3>
              <div className="mt-2 space-y-4">
                {recommendations.map((rec, i) => (
                  <blockquote
                    key={i}
                    className="border-l-2 border-gray-200 pl-4 italic text-foreground/80"
                  >
                    &ldquo;{rec.quote}&rdquo;
                    <footer className="mt-2 not-italic text-sm text-foreground/60">
                      — {rec.attribution}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          )}
        </div>
      </SectionBlock>
    </article>
  );
}
