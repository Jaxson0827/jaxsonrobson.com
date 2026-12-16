import { profile } from "@/content/profile";

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-0 bg-layout text-scribe">
      <div className="page-width py-20 md:py-28">
        <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
          Get in touch
        </h2>
        <p className="mt-8">
          <a
            href={`mailto:${profile.email}`}
            className="break-words text-[clamp(1.25rem,5.4vw,2.75rem)] font-medium leading-tight text-white underline decoration-scribe/40 decoration-2 underline-offset-[0.22em] transition-colors hover:decoration-white"
          >
            {profile.email}
          </a>
        </p>
        <p className="mt-8 text-lg">
          <a
            href={profile.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-medium underline decoration-scribe/40 decoration-2 underline-offset-4 transition-colors hover:decoration-white"
          >
            LinkedIn
          </a>
        </p>
        <p className="mt-16 text-sm text-scribe/75">
          © {new Date().getFullYear()} {profile.name}, {profile.location}
        </p>
      </div>
    </footer>
  );
}
