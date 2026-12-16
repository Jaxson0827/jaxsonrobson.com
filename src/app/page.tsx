import Image from "next/image";
import { PersonJsonLd } from "@/components/JsonLd";
import ResumeDownloadLink from "@/components/ResumeDownloadLink";
import {
  courses,
  education,
  experience,
  profile,
  skills,
} from "@/content/profile";
import { getSiteUrl } from "@/lib/site";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-gray-200 py-12 md:py-14">
      <h2 className="eyebrow-text">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <PersonJsonLd
        name={profile.name}
        jobTitle={profile.headline}
        description={profile.summary}
        url={getSiteUrl()}
        sameAs={[profile.linkedIn]}
        image={profile.photoUrl ? `${getSiteUrl()}${profile.photoUrl}` : null}
      />

      {/* Intro */}
      <section className="pb-14 pt-10 sm:pt-16 md:pb-16 md:pt-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
          {profile.photoUrl && (
            <Image
              src={profile.photoUrl}
              alt={`${profile.name} headshot`}
              width={320}
              height={320}
              sizes="(min-width: 768px) 160px, (min-width: 640px) 128px, 96px"
              className="h-24 w-24 shrink-0 rounded-full border border-gray-200 object-cover sm:h-32 sm:w-32 md:h-40 md:w-40"
              priority
            />
          )}
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-3 text-lg text-foreground/75 md:text-xl">
              {profile.headline}
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline">{profile.location}</span>
            </p>
          </div>
        </div>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/80">
          {profile.summary}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ResumeDownloadLink />
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md border border-gray-300 px-6 py-3 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            Get in touch
          </a>
        </div>
      </section>

      <Section id="experience" title="Experience">
        <ol className="space-y-10">
          {experience.map((role) => (
            <li key={`${role.title}-${role.organization}`}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div>
                  <h3 className="font-semibold text-foreground">{role.title}</h3>
                  <p className="text-foreground/75">
                    {role.organization}
                    {role.location && (
                      <span className="text-foreground/55"> · {role.location}</span>
                    )}
                  </p>
                </div>
                <p className="meta-text shrink-0 tabular-nums">
                  {role.start} – {role.end}
                </p>
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-foreground/80 marker:text-foreground/30">
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="education" title="Education">
        <div className="space-y-6">
          {education.map((entry) => (
            <div
              key={entry.school}
              className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div>
                <h3 className="font-semibold text-foreground">{entry.school}</h3>
                <p className="text-foreground/75">{entry.credential}</p>
              </div>
              <p className="meta-text shrink-0">{entry.date}</p>
            </div>
          ))}
          {courses.map((course) => (
            <div
              key={course.name}
              className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div>
                <h3 className="font-semibold text-foreground">{course.name}</h3>
                <p className="text-foreground/75">{course.provider}</p>
              </div>
              <p className="meta-text shrink-0">{course.date}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <dl className="grid gap-8 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.group}>
              <dt className="font-semibold text-foreground">{group.group}</dt>
              <dd className="mt-2">
                <ul className="space-y-1 text-foreground/75">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="contact" title="Contact">
        <p className="max-w-2xl text-lg leading-relaxed text-foreground/80">
          The best way to reach me is by email. I&apos;m also on LinkedIn.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            {profile.email}
          </a>
          <a
            href={profile.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border border-gray-300 px-6 py-3 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            LinkedIn
          </a>
        </div>
      </Section>
    </>
  );
}
