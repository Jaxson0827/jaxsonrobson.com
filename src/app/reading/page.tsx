import type { Metadata } from "next";
import Image from "next/image";
import { recentRead, archive } from "@/content/reading";
import PageHeader from "@/components/layout/PageHeader";
import SectionBlock from "@/components/layout/SectionBlock";
import { buildPageMetadata } from "@/lib/metadata";

const title = "Reading | Jaxson Robson";
const description =
  "Books and reflections on business, systems, and execution.";

export const metadata: Metadata = buildPageMetadata({
  pathname: "/reading",
  title,
  description,
});

function BookCover({
  src,
  alt,
  className,
}: {
  src?: string;
  alt: string;
  className?: string;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        width={200}
        height={300}
        loading="lazy"
        unoptimized
        className={`aspect-[2/3] rounded border border-gray-200 object-cover ${className ?? ""}`}
      />
    );
  }
  return (
    <div
      className={`aspect-[2/3] rounded border border-gray-200 bg-gray-100 flex items-center justify-center text-foreground/40 text-xs ${className ?? ""}`}
      aria-hidden="true"
    >
      Cover
    </div>
  );
}

export default function ReadingPage() {
  return (
    <article className="page-shell">
      <PageHeader
        title="Reading"
        description="Books that have shaped how I think about business, systems, and execution. Brief reflections on what stood out."
      />

      <SectionBlock title="Most Recent">
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <BookCover
            src={recentRead.coverImage}
            alt={`${recentRead.title} cover`}
            className="max-w-[200px] shrink-0"
          />
          <div>
            <h3 className="font-semibold text-foreground text-lg">
              {recentRead.title}
            </h3>
            <p className="mt-1 text-foreground/70">{recentRead.author}</p>
            {"dateRead" in recentRead && recentRead.dateRead && (
              <p className="meta-text mt-0.5">
                {recentRead.dateRead}
              </p>
            )}
            <p className="section-body">
              {recentRead.reflection}
            </p>
          </div>
        </div>
      </SectionBlock>

      <SectionBlock title="Archive">
        <div className="mt-8 space-y-0">
          {archive.map((book) => (
            <div
              key={`${book.title}-${book.author}`}
              className="border-b border-gray-200 py-8 last:border-b-0"
            >
              <div className="flex gap-6 items-start">
                <BookCover
                  src={book.coverImage}
                  alt={`${book.title} cover`}
                  className="w-16 shrink-0 md:w-20"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-foreground">{book.title}</h3>
                  <p className="text-foreground/70 text-sm">{book.author}</p>
                  <p className="meta-text">{book.dateRead}</p>
                  <p className="mt-2 text-foreground/80 leading-relaxed">
                    {book.reflection}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionBlock>
    </article>
  );
}
