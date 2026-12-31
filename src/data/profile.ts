export const degree = {
  college: "VSB Engineering College, Karur",
  title: "B.Tech in Artificial Intelligence and Data Science",
  start: 2025,
  graduation: 2029,
  cgpa: 8.33,
};

export const milestones = [
  {
    label: degree.start + " – " + degree.graduation,
    title: degree.title,
    place: degree.college,
    detail:
      "I’m in my second year, studying how to use data and software to solve practical problems. My current CGPA is " +
      degree.cgpa +
      ".",
  },
  {
    label: "Completed",
    title: "Pega internship",
    place: "Online",
    detail: "I completed an online internship with Pega alongside my studies.",
    link: "#certifications",
  },
  {
    label: "School",
    title: "Secondary and higher secondary education",
    place: "AKT School, Kallakurichi",
    detail: "I scored 83% in HSC and 63.4% in SSLC.",
  },
];

export const skillGroups = [
  {
    title: "AI & data",
    skills: ["Python", "Machine learning", "Computer vision", "AI tools"],
    project: "aquatrace-ai",
    example:
      "AquaTrace AI uses YOLOv8 to spot plastic in uploaded photos. The detections help identify areas where waste collects.",
  },
  {
    title: "Web development",
    skills: ["HTML", "CSS", "React", "Tailwind CSS"],
    project: "task-flow",
    example:
      "In Task Flow, I used React to build a Kanban board where people can drag tasks between columns and check deadlines on a calendar.",
  },
  {
    title: "Backend",
    skills: ["Python", "Flask", "SQL"],
    project: "vehicle-service-booking",
    example:
      "In my vehicle service app, Flask handles booking requests and SQL connects each appointment to a vehicle and its owner.",
  },
  {
    title: "Core skills",
    skills: ["Java", "Problem solving", "Git & GitHub"],
    example:
      "I practise breaking problems into smaller steps with Java. I use Git to track changes and share my work on GitHub.",
  },
];
export const skillCount = new Set(skillGroups.flatMap((group) => group.skills))
  .size;
