import Link from "next/link";
import ResumeDownloadLink from "@/components/ResumeDownloadLink";

export default function NotFound() {
  return (
    <div className="py-20 md:py-28">
      <p className="eyebrow-text">Error 404</p>
      <h1 className="mt-2 text-2xl font-semibold text-foreground md:text-3xl">
        Page not found
      </h1>
      <p className="mt-4 leading-relaxed text-foreground/70">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md border border-gray-300 px-6 py-3 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          Back to home
        </Link>
        <ResumeDownloadLink />
      </div>
    </div>
  );
}
