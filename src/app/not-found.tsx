import Link from "next/link";
import ResumeDownloadLink from "@/components/ResumeDownloadLink";

export default function NotFound() {
  return (
    <div className="page-width py-24 md:py-32">
      <h1 className="section-title">That page isn’t here</h1>
      <p className="mt-5 max-w-[36rem] text-lg text-steel">
        It may have been part of an older version of this site. Everything now
        lives on the home page.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="button bg-layout text-white hover:bg-layout-deep">
          Go to the home page
        </Link>
        <ResumeDownloadLink className="button border border-mill text-ink hover:border-ink" />
      </div>
    </div>
  );
}
