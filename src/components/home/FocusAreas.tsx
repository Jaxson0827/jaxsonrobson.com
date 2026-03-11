import Link from "next/link";
import { experience } from "@/content/resume";

export default function FocusAreas() {
  const primaryRole = experience[0];
  const secondRole = experience[1];
  const thirdRole = experience[2];

  const proofCards = [
    {
      title: "System built",
      description:
        secondRole?.bullets?.[1] ??
        "Built documentation and repeatable planning systems for team execution.",
    },
    {
      title: "Execution improved",
      description:
        thirdRole?.bullets?.[0] ??
        "Improved workflow speed and coordination through structured process changes.",
    },
    {
      title: "Leadership applied",
      description:
        primaryRole?.bullets?.[0] ??
        "Led cross-functional teams and owned delivery from planning to execution.",
    },
  ];

  return (
    <section className="py-16 md:py-20 border-y border-gray-200">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <span className="text-xs font-medium text-foreground-muted uppercase tracking-wider">
          Execution proof
        </span>
        <h2 className="mt-2 text-2xl font-semibold text-foreground">
          Real operating work, not sample casework
        </h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {proofCards.map((card) => (
            <article key={card.title} className="border border-gray-200 bg-white p-6">
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                {card.title}
              </h3>
              <p className="mt-3 text-sm text-foreground/75 leading-relaxed">
                {card.description}
              </p>
            </article>
          ))}
        </div>
        <Link
          href="/resume"
          className="mt-8 inline-block text-accent font-medium border-b border-accent hover:border-accent/70 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          See full execution record
        </Link>
      </div>
    </section>
  );
}
