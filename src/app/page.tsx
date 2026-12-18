import Image from "next/image";
import { PersonJsonLd } from "@/components/JsonLd";
import { education, profile, projects, strengths } from "@/content/profile";
import { getSiteUrl } from "@/lib/site";

const CREAM = "#F7F7EF";
const INK = "#252222";

/* Where each project screenshot floats around the "what's next" line.
   Decorative only: the real project cards come further down. */
const floaters = [
  { className: "left-[-6%] top-[3%] w-[44%] -rotate-[5deg] md:left-[1%] md:top-[6%] md:w-[24%]", speed: "0.5" },
  { className: "right-[-8%] top-[14%] w-[40%] rotate-[4deg] md:right-[1%] md:top-[30%] md:w-[22%]", speed: "0.9" },
  { className: "bottom-[3%] left-[30%] w-[38%] rotate-[2deg] md:bottom-[6%] md:left-[52%] md:w-[20%]", speed: "0.3" },
];

export default function Home() {
  const [school] = education;

  return (
    <>
      <PersonJsonLd
        name={profile.name}
        description={profile.description}
        url={getSiteUrl()}
        sameAs={[profile.linkedIn]}
        image={`${getSiteUrl()}${profile.photoUrl}`}
      />

      {/* Headline */}
      <section id="top" data-bg={CREAM} className="relative bg-cream">
        <div
          data-hero
          className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 pb-16 pt-28 text-center"
        >
          <h1 className="rise font-serif text-[clamp(3rem,9.5vw,7.25rem)] font-bold leading-[1.08] tracking-[-0.015em]">
            <span className="sr-only">{profile.name}: </span>
            {profile.tagline.map((line, i) => (
              <span key={line} className="line block overflow-hidden pb-[0.1em]">
                <span style={{ "--i": i } as React.CSSProperties}>{line}</span>
              </span>
            ))}
          </h1>
          <div
            aria-hidden
            className="fade-late absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-smoke"
          >
            <span className="label text-[0.6875rem]">Scroll</span>
            <span className="scroll-cue-line relative block h-12 w-px bg-ink/15" />
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section aria-label="About me" data-bg={INK} className="overflow-hidden bg-ink text-cream">
        <div className="page-width pb-24 pt-32 md:pb-36 md:pt-48">
          <div data-reveal="up" className="flex justify-center">
            <Image
              src={profile.photoUrl}
              alt={`Portrait of ${profile.name}`}
              width={640}
              height={640}
              sizes="(min-width: 768px) 144px, 112px"
              className="h-28 w-28 rounded-full object-cover md:h-36 md:w-36"
            />
          </div>
          <p data-reveal="words" className="statement mt-12 md:mt-16">
            {profile.intro}
          </p>
        </div>

        <div className="relative mx-auto max-w-[90rem] px-6 py-[17rem] md:py-[22rem]">
          {projects.map((project, i) => {
            const floater = floaters[i];
            if (!floater) return null;
            return (
              <div
                key={project.name}
                aria-hidden
                data-parallax={floater.speed}
                className={`pointer-events-none absolute ${floater.className}`}
              >
                <Image
                  src={project.image}
                  alt=""
                  width={1600}
                  height={1000}
                  sizes="(min-width: 768px) 30vw, 46vw"
                  className="h-auto w-full rounded-md opacity-90 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]"
                />
              </div>
            );
          })}
          <p
            data-reveal="words"
            className="statement relative z-10 max-w-[38rem] [text-shadow:0_2px_24px_rgba(37,34,34,0.95)]"
          >
            {profile.goal}
          </p>
        </div>
      </section>

      {/* Things I do */}
      <section id="things-i-do" data-bg={CREAM} className="bg-cream">
        <div className="page-width py-32 md:py-44">
          <h2 data-reveal="up" className="statement">
            Things I do
          </h2>
          <ol
            data-reveal="up"
            data-stagger
            className="mx-auto mt-16 grid max-w-[60rem] gap-x-20 gap-y-14 sm:grid-cols-2 md:mt-24 md:gap-y-20"
          >
            {strengths.map((item, i) => (
              <li key={item} className="text-center">
                <span className="label text-smoke">{String(i + 1).padStart(2, "0")}</span>
                <p className="mx-auto mt-4 max-w-[22rem] text-lg leading-[1.75] md:text-2xl">
                  {item}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" data-bg={INK} className="bg-ink text-cream">
        <div className="page-width py-32 md:py-44">
          <h2 data-reveal="up" className="statement">
            Here’s what I’ve built
          </h2>
          <div data-stack className="mt-20 space-y-10 md:mt-28 stack:space-y-[14vh]">
            {projects.map((project, i) => (
              <article
                key={project.name}
                className="origin-top overflow-hidden rounded-md bg-cream text-ink shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.7)] stack:sticky"
                style={{ top: `calc(9vh + ${i * 1.25}rem)` }}
              >
                <div className="grid lg:grid-cols-12">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden
                    className="block bg-ash/50 p-4 md:p-7 lg:col-span-7"
                  >
                    <Image
                      src={project.image}
                      alt=""
                      width={1600}
                      height={1000}
                      sizes="(min-width: 1024px) 640px, 100vw"
                      className="h-auto w-full rounded-sm shadow-sm"
                    />
                  </a>
                  <div className="flex flex-col justify-center p-7 md:p-10 lg:col-span-5">
                    <p className="font-sans text-sm text-smoke">{project.tags.join("  |  ")}</p>
                    <h3 className="mt-3 font-serif text-3xl font-bold md:text-4xl">
                      {project.name}
                    </h3>
                    <div className="mt-5 space-y-4 text-[1.0625rem] leading-[1.7]">
                      {project.story.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    <p className="mt-6">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline-link inline-flex min-h-11 items-center gap-2 font-serif text-lg font-medium"
                      >
                        {project.linkLabel}
                        <span aria-hidden>→</span>
                      </a>
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" data-bg={CREAM} className="bg-cream">
        <div className="page-width py-32 text-center md:py-44">
          <p data-reveal="up" className="label text-smoke">
            Education
          </p>
          <p data-reveal="words" className="statement mt-8">
            I study business at {school.school}, where I intend to major in Strategic
            Management. I expect to graduate in 2029.
          </p>
          <ul
            data-reveal="up"
            data-stagger
            aria-label="Coursework"
            className="mx-auto mt-14 flex max-w-[52rem] flex-wrap justify-center gap-3"
          >
            {school.coursework.map((course) => (
              <li
                key={course}
                className="rounded-full border border-ink/20 px-5 py-2.5 font-sans text-sm"
              >
                {course}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" data-bg={CREAM} className="bg-cream">
        <div className="page-width pb-36 pt-16 text-center md:pb-52 md:pt-24">
          <h2
            data-reveal="up"
            className="font-serif text-[clamp(2.75rem,7vw,5.5rem)] font-bold leading-[1.1]"
          >
            Let’s talk.
          </h2>
          <p data-reveal="up" className="mt-10">
            <a
              href={`mailto:${profile.email}`}
              className="underline-link break-words font-serif text-[clamp(1.25rem,3.4vw,2rem)]"
            >
              {profile.email}
            </a>
          </p>
          <p className="mt-5">
            <a
              href={profile.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-link inline-flex min-h-11 items-center font-serif text-lg text-smoke"
            >
              Connect on LinkedIn
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
