export const skills = [
  { name: "Java", level: "Programming" },
  { name: "Python", level: "Programming" },
  { name: "SQL", level: "Database" },
  { name: "HTML", level: "Frontend" },
  { name: "CSS", level: "Frontend" },
  { name: "Git & GitHub", level: "Tools" },
  { name: "Machine Learning", level: "AI / ML" },
  { name: "AI Tools", level: "Technology" },
  { name: "Problem Solving", level: "Core Skill" },
];

export interface Project {
  id: string;
  displayOrder: number;
  title: string;
  category: string;
  description: string;
  tech: string[];
  github: string;
}
const projects: Project[] = [
  {
    id: "aquatrace-ai",
    displayOrder: 1,
    title: "AquaTrace AI – Plastic Pollution Tracking System",
    category: "AI & COMPUTER VISION",
    description:
      "An AI-powered marine plastic pollution monitoring platform that detects plastic waste from uploaded images, tracks pollution observations, identifies pollution hotspots, predicts drift patterns and supports cleanup activities.",
    tech: ["Python", "FastAPI", "React", "TypeScript", "YOLOv8"],
    github: "https://github.com/elankathir14/Plastic_pollution_TrackingSystem",
  },
  {
    id: "vehicle-service-booking",
    displayOrder: 2,
    title: "Vehicle Service Booking System",
    category: "WEB DEVELOPMENT",
    description:
      "A web-based vehicle service management platform that allows customers to register vehicles, book service appointments and manage vehicle servicing activities.",
    tech: ["Python", "Flask", "HTML", "CSS", "SQL"],
    github: "https://github.com/elankathir14/VEHICLE-SERVICE-BOOKING-SYSTEM",
  },
  {
    id: "task-flow",
    displayOrder: 3,
    title: "Task Flow",
    category: "PRODUCTIVITY & WEB APP",
    description:
      "A task management and productivity application featuring a project workspace, Kanban workflow board with drag-and-drop, deadline calendar, search filters and dark/light theme support.",
    tech: ["React", "Vite", "Tailwind CSS", "React Router"],
    github: "https://github.com/elankathir14/TaskFlow",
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
