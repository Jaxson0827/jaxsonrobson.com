import Image from "next/image";
import { PersonJsonLd } from "@/components/JsonLd";
import NameArt from "@/components/NameArt";
import ResumeDownloadLink from "@/components/ResumeDownloadLink";
import {
  dateRange,
  education,
  experience,
  profile,
  projects,
  skills,
  type Project,
} from "@/content/profile";
import { getSiteUrl } from "@/lib/site";

function ProjectImage({
  project,
  sizes,
  width,
  height,
}: {
  project: Project;
  sizes: string;
  width: number;
  height: number;
}) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block border border-mill text-layout"
      tabIndex={-1}
      aria-hidden
    >
      <Image
        src={project.image}
        alt=""
        width={width}
        height={height}
        sizes={sizes}
        className="h-auto w-full"
      />
    </a>
  );
}

function ProjectText({ project, large }: { project: Project; large?: boolean }) {
  return (
    <>
      <h3
        className={`font-semibold tracking-tight text-ink ${
          large ? "text-3xl md:text-4xl" : "text-2xl"
        }`}
      >
        {project.name}
      </h3>
      <div className={`mt-4 space-y-4 text-steel ${large ? "text-lg" : "text-base"}`}>
        {project.story.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <p className="mt-5">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link inline-flex min-h-11 items-center"
        >
          {project.linkLabel}
        </a>
      </p>
    </>
  );
}

export default function Home() {
  const [featured, ...otherProjects] = projects;

  return (
    <>
      <PersonJsonLd
        name={profile.name}
        jobTitle={profile.jobTitle}
        description={profile.description}
        url={getSiteUrl()}
        sameAs={[profile.linkedIn]}
        image={`${getSiteUrl()}${profile.photoUrl}`}
      />

      <section className="overflow-hidden bg-layout text-scribe">
        <div className="page-width pb-16 pt-6 md:pb-24 md:pt-10">
          <div className="grid grid-cols-[1fr_auto] items-end gap-x-6 md:gap-x-16">
            <h1 className="min-w-0">
              <span className="sr-only">{profile.name}</span>
              <NameArt className="h-auto w-full max-w-[42rem]" />
            </h1>
            <Image
              src={profile.photoUrl}
              alt={`Portrait of ${profile.name}`}
              width={640}
              height={640}
              sizes="(min-width: 768px) 288px, 112px"
              priority
              className="relative h-auto w-28 sm:w-44 md:w-60 lg:w-72"
            />
          </div>
          <p className="mt-10 max-w-[38rem] text-2xl font-medium leading-snug text-white md:mt-14 md:text-[1.75rem]">
            {profile.intro} {profile.goal}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ResumeDownloadLink className="button bg-white text-layout hover:bg-scribe" />
            <a
              href={`mailto:${profile.email}`}
              className="button border border-scribe/50 text-white hover:border-white hover:bg-layout-deep"
            >
              Email me
            </a>
          </div>
        </div>
      </section>

      <section id="projects" className="page-width scroll-mt-4 py-20 md:py-28">
        <h2 className="section-title">What I’ve built</h2>

        <article className="mt-12 grid items-center gap-8 md:mt-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <ProjectImage
              project={featured}
              width={1400}
              height={875}
              sizes="(min-width: 1024px) 620px, 100vw"
            />
          </div>
          <div className="lg:col-span-5">
            <ProjectText project={featured} large />
          </div>
        </article>

        <div className="mt-20 grid gap-16 md:mt-24 md:grid-cols-2 md:gap-x-14">
          {otherProjects.map((project) => (
            <article key={project.name}>
              <ProjectImage
                project={project}
                width={1600}
                height={1000}
                sizes="(min-width: 768px) 500px, 100vw"
              />
              <div className="mt-7">
                <ProjectText project={project} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="scroll-mt-4 border-t border-mill">
        <div className="page-width grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:gap-14">
          <h2 className="section-title lg:col-span-4">Experience</h2>
          <ol className="space-y-14 lg:col-span-8">
            {experience.map((role) => (
              <li key={`${role.title}-${role.organization}`}>
                <h3 className="text-xl font-semibold text-ink">{role.title}</h3>
                <p className="mt-1 text-ink">{role.organization}</p>
                <p className="mt-1 text-steel">
                  {dateRange(role)}
                  {role.location && `, ${role.location}`}
                </p>
                <ul className="mt-4 max-w-[40rem] list-disc space-y-2 pl-5 leading-relaxed text-steel marker:text-mill">
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="education" className="scroll-mt-4 border-t border-mill">
        <div className="page-width grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:gap-14">
          <h2 className="section-title lg:col-span-4">Education and skills</h2>
          <div className="lg:col-span-8">
            {education.map((entry) => (
              <div key={entry.school}>
                <h3 className="text-xl font-semibold text-ink">{entry.school}</h3>
                <p className="mt-1 text-ink">{entry.credential}</p>
                <p className="mt-1 text-steel">{entry.date}</p>
                <p className="mt-4 text-steel">Relevant coursework:</p>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-steel marker:text-mill">
                  {entry.coursework.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </div>
            ))}
            <dl className="mt-14 grid gap-10 sm:grid-cols-3">
              {skills.map((group) => (
                <div key={group.group}>
                  <dt className="font-semibold text-ink">{group.group}</dt>
                  <dd className="mt-3">
                    <ul className="space-y-2 text-steel">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
