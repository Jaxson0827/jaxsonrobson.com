import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  description?: ReactNode;
  className?: string;
};

export default function PageHeader({
  title,
  description,
  className,
}: PageHeaderProps) {
  return (
    <header className={className ? `page-header ${className}` : "page-header"}>
      <h1 className="page-title">{title}</h1>
      {description ? <p className="page-intro">{description}</p> : null}
    </header>
  );
}
