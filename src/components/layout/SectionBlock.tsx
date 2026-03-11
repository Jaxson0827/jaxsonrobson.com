import type { ReactNode } from "react";

type SectionBlockProps = {
  title?: string;
  eyebrow?: string;
  className?: string;
  children: ReactNode;
};

export default function SectionBlock({
  title,
  eyebrow,
  className,
  children,
}: SectionBlockProps) {
  return (
    <section className={className ? `section-block ${className}` : "section-block"}>
      {eyebrow ? <span className="eyebrow-text">{eyebrow}</span> : null}
      {title ? <h2 className="section-title mt-2">{title}</h2> : null}
      {children}
    </section>
  );
}
