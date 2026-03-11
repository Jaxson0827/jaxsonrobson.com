import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 md:py-28">
      <div className="max-w-2xl">
        <span className="text-xs font-medium text-foreground-muted uppercase tracking-wider">
          Error 404
        </span>
        <h1 className="mt-2 text-2xl md:text-3xl font-semibold text-foreground">
          Page not found
        </h1>
        <p className="mt-4 text-foreground/70 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-accent text-white text-sm font-medium border border-accent hover:bg-accent/90 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3.5 border border-gray-300 text-foreground text-sm font-medium hover:border-accent hover:text-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
