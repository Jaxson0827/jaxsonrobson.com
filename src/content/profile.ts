/**
 * Single source of truth for the site's words: the homepage, search results,
 * and link previews all read from here.
 *
 * Only put facts here that Jaxson has confirmed. This repository is public, so
 * leave out street address, phone number, and anything confidential.
 */

export type Project = {
  name: string;
  url: string;
  linkLabel: string;
  image: string;
  imageAlt: string;
  /** Short labels shown above the description. */
  tags: string[];
  /** Paragraphs shown on the website. */
  story: string[];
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
  location: "Orem, Utah",
  email: "jaxsonrobson1@gmail.com",
  linkedIn: "https://www.linkedin.com/in/jaxsonrobson",
  website: "jaxsonrobson.com",
  photoUrl: "/headshot.jpg",
  /** The big two-line headline at the top of the page. */
  tagline: ["Bold Ideas.", "Actually Built."],
  /** The first paragraph after the headline. */
  intro:
    "Hi, I’m Jaxson. I’m a business student at BYU who turns ideas into products: software for steel fabricators, an online store for custom steel, and websites that let customers design what they’re buying.",
  goal: "Next, I want to work alongside founders. I’m looking for a venture capital internship.",
  /** Shown in search results and link previews. */
  description:
    "Jaxson Robson is a BYU business student who turns ideas into products. He has launched three paid SketchUp extensions and an online store for custom steel.",
} as const;

export const projects: Project[] = [
  {
    name: "StepUp CAD",
    url: "https://stepupcad.com",
    linkLabel: "Visit stepupcad.com",
    image: "/projects/stepup-cad.webp",
    imageAlt:
      "StepUp CAD homepage with the headline “Draw it in SketchUp. Cut it the same day.”",
    tags: ["Software product", "Three extensions on sale"],
    story: [
      "Shops that draw a railing in SketchUp often have to draw it again in SolidWorks, because SketchUp doesn’t export the STEP files a tube laser needs. The Railworks extension removes the second drawing.",
      "Three extensions are on sale now: Railworks for railings, Stairworks for steel stairs, and ImportTools for opening files SketchUp can’t read.",
    ],
  },
  {
    name: "Emblem Steel",
    url: "https://emblemsteel.com",
    linkLabel: "Visit emblemsteel.com",
    image: "/projects/emblem-steel.webp",
    imageAlt:
      "Emblem Steel homepage showing three steel trash receptacles with emblems cut into the sides",
    tags: ["Online store", "Live design preview", "Instant pricing"],
    story: [
      "An online store for custom steel trash receptacles. Cities, schools, and businesses add a logo, see it cut into the steel in a live preview, and get a price on the spot.",
    ],
  },
  {
    name: "Yeti Welding",
    url: "https://yetiwelding.com",
    linkLabel: "Visit yetiwelding.com",
    image: "/projects/yeti-welding.webp",
    imageAlt:
      "Yeti Welding’s dumpster gate configurator, with a dimensioned drawing beside the size and finish options",
    tags: ["Website", "Product configurators", "3D previews"],
    story: [
      "A website for a Utah steel fabricator. Customers size and configure gates, pergolas, steel embeds, and garden boxes themselves, and the drawing or 3D model updates as they go.",
    ],
  },
];

/** The "Things I do" list. Each one is backed by a project or skill above. */
export const strengths: string[] = [
  "Product ideas, taken from first sketch to launch.",
  "Websites and online stores built in React and Next.js.",
  "Desktop software and plugins written in Ruby.",
  "Financial models, pricing, and breakeven analysis.",
  "Market and competitor research.",
  "Writing and public speaking.",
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
