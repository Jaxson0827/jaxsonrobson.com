import Link from "next/link";

export default function NotFound() {
  return (
    <section data-bg="#F7F7EF" className="bg-cream">
      <div className="page-width flex min-h-[80svh] flex-col items-center justify-center py-32 text-center">
        <h1 className="font-serif text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.1]">
          That page isn’t here.
        </h1>
        <p className="statement mt-8 max-w-[40rem] !text-xl text-smoke">
          It may have been part of an older version of this site. Everything now lives on
          the home page.
        </p>
        <p className="mt-10">
          <Link href="/" className="underline-link inline-flex min-h-11 items-center gap-2 font-serif text-xl font-medium">
            Go to the home page <span aria-hidden>→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
