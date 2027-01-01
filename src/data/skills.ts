export interface SkillDomain {
  id: string;
  index: string;
  title: string;
  tagline: string;
  tools: string[];
  summary: string;
  projectIds: string[];
  accent: string;
}

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: "ai-ml",
    index: "01",
    title: "AI & Machine Learning",
    tagline: "Computer Vision, Clustering & LLM Agents",
    tools: [
      "YOLOv8",
      "Scikit-Learn (DBSCAN)",
      "OpenCV",
      "Google Gemini",
      "Model Context Protocol (MCP)",
    ],
    summary:
      "Applied computer vision detection, geospatial clustering, trajectory simulation, structured LLM requirement extraction, and tool-calling agent guardrails across real datasets.",
    projectIds: ["aquatrace-ai", "briefready", "twiggy-ai-agent"],
    accent: "#38bdf8",
  },
  {
    id: "python",
    index: "02",
    title: "Python",
    tagline: "Scientific Computing & Backend Services",
    tools: ["Python 3.11+", "FastAPI", "Flask", "Pydantic", "NumPy / SciPy"],
    summary:
      "Primary language for ML inference, geospatial scoring, data validation, and server-side web routing with clean unit and integration test suites.",
    projectIds: ["aquatrace-ai", "briefready", "vehicle-service-booking"],
    accent: "#3b82f6",
  },
  {
    id: "react",
    index: "03",
    title: "React",
    tagline: "Component Architecture & Interactive UI",
    tools: [
      "React 18 / 19",
      "Next.js 15",
      "React Router",
      "React Three Fiber",
      "Leaflet / Recharts",
    ],
    summary:
      "Building responsive, accessible single-page and App Router interfaces with clean state management, interactive maps, charts, and 3D WebGL scenes.",
    projectIds: ["aquatrace-ai", "briefready", "gatepool", "twiggy-ai-agent"],
    accent: "#60a5fa",
  },
  {
    id: "typescript-js",
    index: "04",
    title: "TypeScript / JavaScript",
    tagline: "Strict Typing & Shared Monorepo Contracts",
    tools: ["TypeScript", "ES2022+", "Zod Schemas", "Vite", "HTML5 / CSS3"],
    summary:
      "Strict type-safe frontend components, shared commerce guardrails across monorepo packages, and clean browser DOM & WebGL integrations.",
    projectIds: ["aquatrace-ai", "briefready", "gatepool", "twiggy-ai-agent"],
    accent: "#818cf8",
  },
  {
    id: "backend-apis",
    index: "05",
    title: "Backend APIs",
    tagline: "REST, SSE Streaming & MCP Transport",
    tools: [
      "FastAPI",
      "Node.js",
      "Express 5",
      "Flask",
      "Server-Sent Events (SSE)",
    ],
    summary:
      "Designing typed REST endpoints, JWT authentication, rate limiting, SSE conversational agent streams, and Streamable HTTP MCP servers.",
    projectIds: [
      "aquatrace-ai",
      "briefready",
      "gatepool",
      "vehicle-service-booking",
      "twiggy-ai-agent",
    ],
    accent: "#34d399",
  },
  {
    id: "databases",
    index: "06",
    title: "Databases",
    tagline: "Relational Modeling, ORMs & Migrations",
    tools: ["PostgreSQL", "Prisma 6", "SQLite", "SQL", "MongoDB Fundamentals"],
    summary:
      "Relational schema design, transactional order ledgers, Prisma migrations, and spatial/indexed queries across SQLite and PostgreSQL.",
    projectIds: [
      "aquatrace-ai",
      "gatepool",
      "vehicle-service-booking",
      "twiggy-ai-agent",
    ],
    accent: "#fbbf24",
  },
  {
    id: "deployment",
    index: "07",
    title: "Deployment",
    tagline: "Production Builds & Cloud Hosting",
    tools: ["Vercel", "Render", "Docker", "Vite Build", "Environment Config"],
    summary:
      "Shipping production frontends and Python/Node backend APIs to Vercel and Render with clean build pipelines and environment isolation.",
    projectIds: ["briefready", "gatepool", "vehicle-service-booking"],
    accent: "#fb7185",
  },
  {
    id: "git-github",
    index: "08",
    title: "Git & GitHub",
    tagline: "Branching Workflows, PRs & Verification",
    tools: ["Git", "GitHub", "Feature Branches", "Pytest / Vitest", "Playwright"],
    summary:
      "Structured feature branching, pull request reviews, conventional commits, and automated unit, API, and browser regression verification.",
    projectIds: [
      "aquatrace-ai",
      "briefready",
      "gatepool",
      "vehicle-service-booking",
      "twiggy-ai-agent",
    ],
    accent: "#a78bfa",
  },
];
