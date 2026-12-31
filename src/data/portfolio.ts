export const categories = ["AI", "Full stack", "Frontend"] as const;
export interface Project {
  id: string;
  displayOrder: number;
  title: string;
  category: (typeof categories)[number];
  description: string;
  tech: string[];
  github: string;
  demo?: { url: string; label: string };
  question: string;
  approach: string;
  preview: "ocean" | "brief" | "delivery" | "booking" | "board";
}
const projects: Project[] = [
  {
    id: "aquatrace-ai",
    displayOrder: 1,
    title: "AquaTrace AI",
    category: "AI",
    preview: "ocean",
    description:
      "A marine plastic tracker that turns photo reports into a map of pollution hotspots and possible cleanup routes.",
    question: "Where should a cleanup team go first?",
    approach:
      "I used YOLOv8 to identify plastic in photos and DBSCAN to group nearby reports. A drift simulation shows where waste might move next. That gives a team a starting point for choosing a route while keeping predictions separate from observations.",
    tech: ["Python", "FastAPI", "YOLOv8", "React", "Leaflet"],
    github: "https://github.com/elankathir14/Plastic_pollution_TrackingSystem",
  },
  {
    id: "briefready",
    displayOrder: 2,
    title: "BriefReady AI",
    category: "AI",
    preview: "brief",
    description:
      "Turn a client message into an editable brief with confirmed requirements and questions to ask before estimating the work.",
    question: "Does “quickly” mean tomorrow or next month?",
    approach:
      "I separated quoted requirements from ambiguous phrases and missing details. Each gap becomes a question, so a developer can share a draft without inventing a budget or deadline. The public preview walks through a sample request.",
    tech: ["React", "TypeScript", "FastAPI", "Gemini"],
    github: "https://github.com/elankathir14/BriefReady",
    demo: {
      url: "https://brief-ready-ten-swart.vercel.app/",
      label: "Sample preview",
    },
  },
  {
    id: "gatepool",
    displayOrder: 3,
    title: "GatePool",
    category: "Full stack",
    preview: "delivery",
    description:
      "A campus delivery prototype where hostel students order separately and collect their food at one gate.",
    question: "Can students share a delivery without sharing a bill?",
    approach:
      "I grouped orders by gate and delivery window. Students choose meals independently, complete a simulated payment and collect their own order with a pickup code. The prototype uses fictional orders and has no live Swiggy integration.",
    tech: ["React", "Node.js", "Express", "SQLite"],
    github: "https://github.com/elankathir14/swiggy-gatepool",
    demo: {
      url: "https://swiggy-gatepool.onrender.com/",
      label: "Try prototype",
    },
  },
  {
    id: "vehicle-service-booking",
    displayOrder: 4,
    title: "Vehicle Service Booking",
    category: "Full stack",
    preview: "booking",
    description:
      "An online service portal for scheduling vehicle maintenance and following each booking from request to completion.",
    question: "How can drivers follow up without calling the workshop?",
    approach:
      "I connected each booking to a customer account and added date validation. Drivers can look up their service history while workshop staff manage requests and update status from an admin dashboard.",
    tech: ["Python", "Flask", "PostgreSQL"],
    github: "https://github.com/elankathir14/Vehicle-Service-Booking-System",
    demo: {
      url: "https://vehicle-service-booking-system-three.vercel.app/",
      label: "Live demo",
    },
  },
  {
    id: "task-flow",
    displayOrder: 5,
    title: "TaskFlow",
    category: "Frontend",
    preview: "board",
    description:
      "A project workspace that pairs a drag-and-drop Kanban board with a calendar and progress dashboard.",
    question: "Which tasks need attention today?",
    approach:
      "I gave the same work three views. The board shows what’s in progress, the calendar shows upcoming deadlines and the dashboard summarises completion across projects. Search helps narrow the list to one task.",
    tech: ["React", "Vite", "Tailwind CSS", "React Router"],
    github: "https://github.com/elankathir14/TaskFlow",
    demo: {
      url: "https://taskflow-pearl-kappa.vercel.app/",
      label: "Live demo",
    },
  },
];
export const orderedProjects = [...projects].sort(
  (a, b) => a.displayOrder - b.displayOrder,
);
export const certifications = [
  {
    title: "Python Foundation",
    provider: "Infosys",
    description: "Python programming fundamentals",
  },
  {
    title: "Pega Internship",
    provider: "Pega",
    description: "Internship experience and practical learning",
  },
];
export const links = {
  github: "https://github.com/elankathir14",
  linkedin: "https://www.linkedin.com/in/elankathir-k-38bb013b1/",
  leetcode: "https://leetcode.com/u/Elankathir14/",
  email: "mailto:elankathir142008@gmail.com",
} as const;
