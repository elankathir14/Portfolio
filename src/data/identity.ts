export interface ChapterMeta {
  index: string;
  id: string;
  label: string;
  subtitle: string;
}

export const IDENTITY = {
  name: "Elankathir K",
  brand: "ELANKATHIR",
  monogram: "EK",
  headline: "AI & Data Science Student | Full Stack Developer | AI/ML Enthusiast",
  shortHeadline: "AI & Data Science Student · Full Stack Developer",
  location: "Karur, Tamil Nadu, India",
  availability: "Open to AI/ML & Full Stack Internships",
  college: "VSB Engineering College, Karur",
  degree: "B.Tech Artificial Intelligence and Data Science",
  academicYears: "2025–2029",
  cgpa: 8.33,
  school: {
    name: "AKT School, Kallakurichi",
    hsc: "83%",
    sslc: "63.4%",
  },
  aboutQuote:
    "I learn best when one real question leads to the next — from detecting plastic in coastal images to shipping full-stack AI systems people can actually inspect and use.",
  summary:
    "Second-year B.Tech Artificial Intelligence & Data Science student at VSB Engineering College, Karur (2025–2029). I build end-to-end AI, computer vision, MCP agent, and full-stack web applications.",
  configCode: `export const elankathir = {
  role: "AI & Data Science Student · Full Stack Dev",
  institution: "VSB Engineering College, Karur",
  degree: "B.Tech AI & DS (2025–2029)",
  cgpa: 8.33,
  flagships: [
    "AquaTrace AI",
    "BriefReady",
    "GatePool",
    "Vehicle Service Booking",
    "Twiggy AI Agent",
  ],
} as const;`,
} as const;

export const SOCIAL_LINKS = {
  github: "https://github.com/elankathir14",
  linkedin: "https://www.linkedin.com/in/elankathir-k-38bb013b1/",
  leetcode: "https://leetcode.com/u/Elankathir14/",
  email: "mailto:elankathir142008@gmail.com",
  emailAddress: "elankathir142008@gmail.com",
} as const;

export const CHAPTERS: ChapterMeta[] = [
  {
    index: "01",
    id: "about",
    label: "About Me",
    subtitle: "AI & DS • VSB Karur",
  },
  {
    index: "02",
    id: "projects",
    label: "Projects",
    subtitle: "5 Verified Systems",
  },
  {
    index: "03",
    id: "skills",
    label: "Skills",
    subtitle: "8 Core Domains",
  },
  {
    index: "04",
    id: "journey",
    label: "Journey",
    subtitle: "Education & Internships",
  },
  {
    index: "05",
    id: "certifications",
    label: "Credentials",
    subtitle: "13 Verified Certs",
  },
  {
    index: "06",
    id: "contact",
    label: "Contact",
    subtitle: "Connect & Collaborate",
  },
];

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "certifications", label: "Certs" },
  { id: "contact", label: "Contact" },
] as const;

export interface JourneyMilestone {
  id: string;
  season: string;
  period: string;
  type: "Education" | "Internship";
  title: string;
  organization: string;
  summary: string;
  highlights: string[];
  credentialAnchor?: string;
  verifyUrl?: string;
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "vsb-btech",
    season: "01",
    period: "2025 – 2029",
    type: "Education",
    title: "B.Tech in Artificial Intelligence and Data Science",
    organization: "VSB Engineering College, Karur",
    summary:
      "Currently in my second year with a 8.33 CGPA, building computer vision pipelines, full-stack web applications, and agentic AI tools alongside coursework.",
    highlights: [
      "CGPA: 8.33 across engineering semesters",
      "Applied coursework across Python, SQL, ML, and software engineering",
      "Built 5 end-to-end projects spanning YOLOv8, FastAPI, Next.js, Flask, and MCP",
    ],
  },
  {
    id: "thiranex-internship",
    season: "02",
    period: "Nov 28 – Dec 27, 2026",
    type: "Internship",
    title: "Full Stack Development Internship",
    organization: "Thiranex",
    summary:
      "Completed a full-stack web development internship covering frontend architecture, API integration, and end-to-end application delivery.",
    highlights: [
      "Verified certificate ID: THX-NOV2826-073",
      "Practical full-stack engineering workflow and delivery",
    ],
    credentialAnchor: "#certifications",
    verifyUrl: "https://www.thiranex.in/?verifyId=THX-NOV2826-073",
  },
  {
    id: "pega-internship",
    season: "03",
    period: "60 Hours · Completed",
    type: "Internship",
    title: "National Internship Program — Automation & Low-Code",
    organization: "Pega & SmartBridge",
    summary:
      "Completed 60 hours of structured practical engineering work in workflow automation and enterprise low-code application design.",
    highlights: [
      "60-hour National Internship Program completion",
      "Process modeling, case lifecycle rules, and automation workflows",
    ],
    credentialAnchor: "#certifications",
  },
  {
    id: "akt-school",
    season: "04",
    period: "School Education",
    type: "Education",
    title: "Higher Secondary & Secondary Education",
    organization: "AKT School, Kallakurichi",
    summary:
      "Completed foundational schooling in mathematics, science, and computer fundamentals.",
    highlights: ["HSC: 83%", "SSLC: 63.4%"],
  },
];
