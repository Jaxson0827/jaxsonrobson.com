import type { Metadata } from "next";
import { aboutContent } from "@/content/about";
import PageHeader from "@/components/layout/PageHeader";
import SectionBlock from "@/components/layout/SectionBlock";
import { buildPageMetadata } from "@/lib/metadata";

const title = "About | Jaxson Robson";
const description =
  "Professional mission, leadership philosophy, career direction, and core competencies.";

export const metadata: Metadata = buildPageMetadata({
  pathname: "/about",
  title,
  description,
});

export default function AboutPage() {
  const { mission, philosophy, careerDirection, competencies } = aboutContent;

  return (
    <article className="page-shell">
      <PageHeader title="About" />

      <SectionBlock title="Professional Mission">
        <p className="section-body">{mission}</p>
      </SectionBlock>

      <SectionBlock title="Leadership Philosophy">
        <p className="section-body">{philosophy}</p>
      </SectionBlock>

      <SectionBlock title="Career Direction">
        <p className="section-body">
          {careerDirection}
        </p>
      </SectionBlock>

      <SectionBlock title="Core Competencies">
        <ul className="section-body space-y-2 pl-5 list-disc">
          {competencies.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </SectionBlock>
    </article>
  );
}
