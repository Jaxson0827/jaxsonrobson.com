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
  headline: "Entrepreneurial Management student at BYU",
  location: "Provo, Utah",
  email: "contact@jaxsonrobson.com",
  linkedIn: "https://www.linkedin.com/in/jaxsonrobson/",
  website: "jaxsonrobson.com",
  photoUrl: null as string | null,
  summary:
    "I study Entrepreneurial Management at Brigham Young University and work in customer engagement, where I've been recognized among the top ten callers on the floor. Before college, I spent two years as a full-time missionary across Nevada, Arizona, and California, training and leading teams and running meetings for groups of up to 150 people. I'm looking for roles where clear communication, coaching, and follow-through make a difference.",
  pdfFileName: "Jaxson-Robson-Resume.pdf",
} as const;

export const experience: Role[] = [
  {
    title: "Customer Engagement Specialist",
    organization: "Engagex Insurance Marketing",
    location: "Provo, UT",
    start: "Jan 2025",
    end: "Present",
    bullets: [
      "Recognized among the top ten performing callers on the floor, consistently exceeding performance metrics and call-volume targets.",
      "Work with teammates and management on strategies to improve customer engagement and the sales process.",
      "Build rapport quickly with prospective customers through clear, persuasive communication.",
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
      "Processed cash, card, and digital payments accurately and kept a balanced register.",
      "Promoted loyalty programs and resolved customer questions and complaints professionally.",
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
    group: "Customer & sales",
    items: [
      "Customer engagement",
      "Lead generation & prospecting",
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
    items: ["Generative AI (Claude, Claude Code)", "Performance tracking"],
  },
];
