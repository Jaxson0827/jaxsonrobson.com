import { profile } from "@/content/profile";

export const RESUME_PDF_PATH = "/resume.pdf";

type Variant = "primary" | "compact";

const styles: Record<Variant, string> = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2",
  compact:
    "inline-flex items-center gap-1.5 rounded-md border border-accent px-3 py-1.5 text-sm font-medium text-accent transition-colors duration-200 hover:bg-accent hover:text-white focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2",
};

export default function ResumeDownloadLink({
  variant = "primary",
}: {
  variant?: Variant;
}) {
  return (
    <a
      href={RESUME_PDF_PATH}
      download={profile.pdfFileName}
      className={styles[variant]}
    >
      <svg
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 4v12m0 0l-5-5m5 5l5-5M5 20h14"
        />
      </svg>
      {variant === "compact" ? "Resume" : "Download resume (PDF)"}
    </a>
  );
}
