import { profile } from "@/content/profile";

export default function ResumeDownloadLink({
  className,
  children = "Download resume",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a href="/resume.pdf" download={profile.pdfFileName} className={className}>
      {children}
    </a>
  );
}
