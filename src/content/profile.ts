/**
 * Single source of truth for the site AND the downloadable resume PDF.
 * Edit this file and both the homepage and /resume.pdf update on the next build.
 *
 * Privacy: this repository is public. Do not add a street address or phone
 * number here — anything in this file ends up on GitHub and the live site.
 */

export type Role = {
  title: string;
  organization: string;
  location?: string;
  start: string;
  end: string;
  bullets: string[];
};

export type Education = {
  school: string;
  location: string;
  credential: string;
  date: string;
};

export type Course = {
  name: string;
  provider: string;
  date: string;
};

export const profile = {
  name: "Jaxson Robson",
  headline: "Operations & Estimating at Yeti Welding",
  location: "Provo, Utah",
  email: "contact@jaxsonrobson.com",
  linkedIn: "https://www.linkedin.com/in/jaxsonrobson",
  website: "jaxsonrobson.com",
  photoUrl: "/headshot.jpg" as string | null,
  summary:
    "I work in operations and estimating at Yeti Welding, a metal fabrication shop, where I turn project requests into material breakdowns, cost estimates, and customer proposals and keep jobs organized from quote to delivery. I'm also studying Entrepreneurial Management at Brigham Young University. Before that, I worked in customer engagement and spent two years as a full-time missionary, training and leading teams across Nevada, Arizona, and California.",
  pdfFileName: "Jaxson-Robson-Resume.pdf",
} as const;

export const experience: Role[] = [
  {
    // TODO(Jaxson): confirm job title, start month, and bullets — drafted from
    // JobTread and Drive activity until the updated resume is available.
    title: "Operations & Estimating",
    organization: "Yeti Welding",
    start: "Apr 2025",
    end: "Present",
    bullets: [
      "Prepare material breakdowns, cost estimates, and customer proposals for custom metal fabrication projects.",
      "Manage jobs, documents, and project records in JobTread, the shop's project-management system.",
      "Coordinate between customers and the shop floor to keep projects moving from quote to delivery.",
    ],
  },
  {
    title: "Customer Engagement Specialist",
    organization: "Engagex Insurance Marketing",
    location: "Provo, UT",
    start: "Jan 2025",
    end: "Apr 2025",
    bullets: [
      "Recognized among the top ten performing callers on the floor, consistently exceeding performance metrics and call-volume targets.",
      "Worked with teammates and management on strategies to improve customer engagement and the sales process.",
    ],
  },
  {
    title: "Full-Time Missionary · Team Leader & Trainer",
    organization: "The Church of Jesus Christ of Latter-day Saints",
    location: "Nevada, Arizona & California",
    start: "Nov 2022",
    end: "Nov 2024",
    bullets: [
      "Trained and led multiple teams of volunteer representatives, traveling to work alongside them and coach outreach, communication, and follow-up.",
      "Planned and led 100+ meetings and trainings for groups of roughly 10–150 people, helping participants solve problems in their day-to-day work.",
      "Helped build workflow processes and planning for initiatives involving 100+ participants.",
      "Used de-escalation and conflict-resolution skills to handle difficult conversations calmly in public and private settings.",
    ],
  },
  {
    title: "Cashier",
    organization: "Smith's Food & Drug",
    start: "Apr 2022",
    end: "Aug 2022",
    bullets: [
      "Processed payments accurately, promoted loyalty programs, and resolved customer questions and complaints.",
    ],
  },
  {
    title: "Host & Take-Out Specialist",
    organization: "Buffalo Wild Wings",
    start: "Mar 2021",
    end: "Mar 2022",
    bullets: [
      "Managed reservations, waitlists, and seating, and handled take-out orders accurately from order to hand-off.",
    ],
  },
];

export const education: Education[] = [
  {
    school: "Brigham Young University",
    location: "Provo, UT",
    credential: "Bachelor of Entrepreneurial Management",
    date: "Expected May 2028",
  },
];

export const courses: Course[] = [
  {
    name: "Generative AI Course",
    provider: "Ernst & Young Foundation",
    date: "2026",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Operations",
    items: [
      "Estimating & material breakdowns",
      "Customer proposals",
      "Job & project tracking",
    ],
  },
  {
    group: "Customer & sales",
    items: [
      "Customer engagement",
      "Needs assessment & active listening",
      "Relationship management",
    ],
  },
  {
    group: "Leadership",
    items: [
      "Team training & coaching",
      "Meeting facilitation",
      "Public speaking",
      "Conflict resolution",
    ],
  },
  {
    group: "Tools",
    items: ["JobTread", "Google Sheets", "Generative AI (Claude, Claude Code)"],
  },
];
