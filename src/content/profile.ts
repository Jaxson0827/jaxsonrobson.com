/**
 * Single source of truth for the site AND the downloadable resume PDF.
 * Edit this file and both the homepage and /resume.pdf update on the next build.
 *
 * Only put facts here that Jaxson has confirmed. This repository is public, so
 * leave out street address, phone number, and anything confidential to
 * Yeti Welding (figures, suppliers, pending deals).
 */

export type Project = {
  name: string;
  url: string;
  linkLabel: string;
  image: string;
  imageAlt: string;
  /** Paragraphs shown on the website. */
  story: string[];
  /** One line for the resume PDF. */
  resumeLine: string;
};

export type Role = {
  title: string;
  organization: string;
  location?: string;
  start?: string;
  end: string;
  bullets: string[];
};

export type Education = {
  school: string;
  location: string;
  credential: string;
  date: string;
  coursework: string[];
};

export const profile = {
  name: "Jaxson Robson",
  jobTitle: "Office Manager",
  employer: "Yeti Welding",
  location: "Orem, Utah",
  email: "jaxsonrobson1@gmail.com",
  linkedIn: "https://www.linkedin.com/in/jaxsonrobson",
  website: "jaxsonrobson.com",
  photoUrl: "/headshot.jpg",
  /** Opening lines of the homepage. */
  intro:
    "I manage the office at a steel fabrication shop and build software for shops like it.",
  goal: "I’m looking for a venture capital internship.",
  /** Shown in search results and link previews. */
  description:
    "Jaxson Robson manages the office at a steel fabrication shop in Utah and builds software for shops like it. See his projects and download his resume.",
  /** Top of the resume PDF. */
  resumeSummary:
    "Office manager at a custom steel fabricator who also builds and launches software for the trade. Experienced in shop financials, supplier cost comparisons, market research, and brand partnerships. BYU student seeking a venture capital internship.",
  pdfFileName: "Jaxson-Robson-Resume.pdf",
} as const;

export const projects: Project[] = [
  {
    name: "StepUp CAD",
    url: "https://stepupcad.com",
    linkLabel: "Visit stepupcad.com",
    image: "/projects/stepup-cad.webp",
    imageAlt:
      "StepUp CAD homepage with the headline “Draw it in SketchUp. Cut it the same day.”",
    story: [
      "Shops that draw a railing in SketchUp often have to draw it again in SolidWorks, because SketchUp doesn’t export the STEP files a tube laser needs. The Railworks extension removes the second drawing.",
      "Three extensions are on sale now: Railworks for railings, Stairworks for steel stairs, and ImportTools for opening files SketchUp can’t read.",
    ],
    resumeLine:
      "Built and launched three paid SketchUp extensions for steel fabricators: Railworks, Stairworks, and ImportTools.",
  },
  {
    name: "Emblem Steel",
    url: "https://emblemsteel.com",
    linkLabel: "Visit emblemsteel.com",
    image: "/projects/emblem-steel.webp",
    imageAlt:
      "Emblem Steel homepage showing three steel trash receptacles with emblems cut into the sides",
    story: [
      "An online store for custom steel trash receptacles. Cities, schools, and businesses add a logo, see it cut into the steel in a live preview, and get a price on the spot.",
    ],
    resumeLine:
      "Launched an online store for custom steel trash receptacles with a live design preview, instant pricing, and checkout.",
  },
  {
    name: "Yeti Welding",
    url: "https://yetiwelding.com",
    linkLabel: "Visit yetiwelding.com",
    image: "/projects/yeti-welding.webp",
    imageAlt:
      "Yeti Welding’s dumpster gate configurator, with a dimensioned drawing beside the size and finish options",
    story: [
      "My employer’s website. Customers size and configure gates, pergolas, steel embeds, and garden boxes themselves, and the drawing or 3D model updates as they go.",
    ],
    resumeLine:
      "Built the company website, where customers configure gates, pergolas, and other products with live drawings and 3D previews.",
  },
];

export const experience: Role[] = [
  {
    title: "Office Manager",
    organization: "Yeti Welding",
    location: "Springville, UT",
    start: "Mar 2025",
    end: "Present",
    bullets: [
      "Built the model behind the shop’s burden and breakeven rates, plus job-level gross-margin reporting.",
      "Compare the landed cost of steel across suppliers, including freight and fees.",
      "Research and write the client newsletter on steel-market conditions.",
      "Support estimating, and reconcile bids against job budgets.",
      "Pitch and manage partnerships with equipment brands, from first contact through contract review.",
    ],
  },
  {
    title: "Full-Time Missionary, Team Leader and Trainer",
    organization: "The Church of Jesus Christ of Latter-day Saints",
    location: "Nevada, Arizona, and California",
    start: "Nov 2022",
    end: "Nov 2024",
    bullets: [
      "Led and trained multiple teams, traveling to work alongside them and coach outreach and communication.",
      "Planned and led 100+ meetings and trainings for groups of roughly 10 to 150 people.",
    ],
  },
  {
    title: "Customer Engagement Specialist",
    organization: "Engagex Insurance Marketing",
    location: "Provo, UT",
    end: "2025",
    bullets: [
      "Ranked among the top ten callers on the floor, beating call-volume and performance targets.",
    ],
  },
];

export const education: Education[] = [
  {
    school: "Brigham Young University",
    location: "Provo, UT",
    credential: "Pre-business, intended major in Strategic Management",
    date: "Expected 2029",
    coursework: [
      "Economic Principles and Problems",
      "Introduction to AI in Business",
      "Entrepreneurship (lean startup and customer discovery)",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Analysis",
    items: [
      "Financial modeling",
      "Margin and breakeven analysis",
      "Market and competitor research",
    ],
  },
  {
    group: "Building",
    items: ["React and Next.js", "SQL", "VBA", "Ruby", "AI-assisted development with Claude Code"],
  },
  {
    group: "Communication",
    items: ["Public speaking", "Team training and coaching", "Business writing"],
  },
];

/** "Mar 2025 – Present", or just the end date when the start isn’t listed. */
export function dateRange({ start, end }: Pick<Role, "start" | "end">): string {
  return start ? `${start} – ${end}` : end;
}
