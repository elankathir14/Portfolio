export const PROJECT_CATEGORIES = ["All", "AI & ML", "Full Stack"] as const;
export type ProjectCategoryFilter = (typeof PROJECT_CATEGORIES)[number];

export type ProjectPreviewType =
  | "aquatrace"
  | "briefready"
  | "gatepool"
  | "vehicle-booking"
  | "twiggy";

export interface ProjectItem {
  id: string;
  displayOrder: number;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategoryFilter, "All">;
  badge: string;
  featured?: boolean;
  preview: ProjectPreviewType;
  description: string;
  problemQuestion: string;
  architectureSummary: string;
  verifiedFeatures: string[];
  tech: string[];
  github: string;
  demo?: {
    url: string;
    label: string;
  };
  secondaryLinks?: {
    url: string;
    label: string;
  }[];
  accentHex: string;
}

const RAW_PROJECTS: ProjectItem[] = [
  {
    id: "aquatrace-ai",
    displayOrder: 1,
    title: "AquaTrace AI",
    subtitle: "Marine Plastic Pollution Tracking & Cleanup Intelligence",
    category: "AI & ML",
    badge: "MAJOR PROJECT · COMPUTER VISION & GIS",
    featured: true,
    preview: "aquatrace",
    description:
      "An end-to-end AI-powered marine plastic pollution monitoring platform that detects marine debris from uploaded images with YOLOv8, clusters hotspots via DBSCAN, simulates Lagrangian drift trajectories, and optimizes cleanup vessel routes.",
    problemQuestion:
      "How do coastal cleanup teams turn scattered plastic sighting photos into prioritized cleanup routes?",
    architectureSummary:
      "React 18 + TypeScript + Leaflet dark GIS UI paired with a FastAPI Python backend running Ultralytics YOLOv8 object detection, OpenCV Laplacian blur & EXIF GPS diagnostics, scikit-learn DBSCAN clustering (eps = 2.5 km), HPI scoring, Lagrangian wind-drag drift forecasting (24h/72h/7d), and a 2-opt TSP vessel router.",
    verifiedFeatures: [
      "YOLOv8 detection across 7 marine litter classes with Laplacian blur & EXIF GPS harvesting",
      "DBSCAN geospatial hotspot clustering & transparent Hotspot Priority Index (HPI)",
      "Lagrangian drift trajectory simulation across 24h, 72h, and 7-day horizons",
      "2-opt TSP cleanup route solver, before/after impact studio & English/Tamil localization",
    ],
    tech: [
      "Python",
      "FastAPI",
      "YOLOv8",
      "React",
      "TypeScript",
      "Leaflet",
      "SQLite",
    ],
    github: "https://github.com/elankathir14/Plastic_pollution_TrackingSystem",
    accentHex: "#38bdf8",
  },
  {
    id: "briefready",
    displayOrder: 2,
    title: "BriefReady",
    subtitle: "Evidence-Backed AI Requirement Analysis Platform",
    category: "AI & ML",
    badge: "AI SYSTEM · FASTAPI & GEMINI",
    preview: "briefready",
    description:
      "An AI-powered requirement analysis platform that transforms unstructured client messages into structured, evidence-backed project briefs while isolating ambiguity and missing details before work starts.",
    problemQuestion:
      "How do developers avoid guessing unstated deadlines, budgets, and scope from vague client messages?",
    architectureSummary:
      "React + TypeScript frontend communicating with a modular FastAPI backend featuring specialist detectors (requirement extractor, ambiguity detector, missing-info detector, deliverable classifier), an evidence validator linking extracted items back to source quotes, and a 65-test pytest suite.",
    verifiedFeatures: [
      "Separates confirmed requirements from ambiguous phrasing and missing details",
      "Links every confirmed requirement directly to quoted evidence from the original message",
      "Generates targeted clarification questions for client review",
      "Backed by Google Gemini provider, fallback mock provider, and FastAPI Swagger docs",
    ],
    tech: ["React", "TypeScript", "Python", "FastAPI", "Google Gemini"],
    github: "https://github.com/elankathir14/BriefReady",
    demo: {
      url: "https://brief-ready-ten-swart.vercel.app/",
      label: "Live Demo",
    },
    secondaryLinks: [
      {
        url: "https://briefready-ai-api-vfmb.onrender.com/docs",
        label: "API Docs",
      },
    ],
    accentHex: "#818cf8",
  },
  {
    id: "gatepool",
    displayOrder: 3,
    title: "GatePool",
    subtitle: "Campus Food Ordering Coordination Platform",
    category: "Full Stack",
    badge: "FULL STACK · NODE.JS & EXPRESS",
    preview: "gatepool",
    description:
      "A campus-focused food ordering coordination web application where hostel students join a shared gate pool and delivery window, customize individual meals, and collect orders cleanly at a common campus gate.",
    problemQuestion:
      "Can hostel students share a campus gate delivery window without merging their carts or payments?",
    architectureSummary:
      "React + Vite client with dedicated pool discovery, restaurant menus, simulated checkout, tracking, and analytics views backed by a Node.js + Express REST API and SQLite persistence (`server/app.js`, `server/db.js`, `server/rules.js`).",
    verifiedFeatures: [
      "Pool discovery and creation grouped by hostel gate and delivery window",
      "Individual meal selection with simulated payment flow and pickup verification codes",
      "Live order tracking timeline, pool rules engine, and workspace analytics",
      "API integration test suite and end-to-end walkthrough verification",
    ],
    tech: ["React", "Node.js", "Express", "SQLite", "Vite"],
    github: "https://github.com/elankathir14/swiggy-gatepool",
    demo: {
      url: "https://swiggy-gatepool.onrender.com/",
      label: "Live Demo",
    },
    accentHex: "#fb923c",
  },
  {
    id: "vehicle-service-booking",
    displayOrder: 4,
    title: "Vehicle Service Booking System",
    subtitle: "Customer & Admin Maintenance Scheduling Portal",
    category: "Full Stack",
    badge: "FULL STACK · FLASK & SQL",
    preview: "vehicle-booking",
    description:
      "A full-stack vehicle service management portal enabling customers to register vehicles, schedule maintenance appointments, and track live service status while administrators manage workshop bookings.",
    problemQuestion:
      "How can service centers replace manual booking registers with transparent status tracking for drivers and admins?",
    architectureSummary:
      "Modular Python Flask application (`routes/auth.py`, `routes/booking.py`, `routes/history.py`, `routes/admin.py`) with Jinja2 templates, CSRF protection and security headers, SQLite/PostgreSQL database layer, and automated pytest verification.",
    verifiedFeatures: [
      "Customer authentication, vehicle registration, and validated date booking",
      "Real-time service status tracking and full customer service history",
      "Dedicated admin dashboard with search, filtering, and status management",
      "Supports SQLite locally and PostgreSQL in production on Vercel",
    ],
    tech: ["Python", "Flask", "HTML", "CSS", "JavaScript", "PostgreSQL"],
    github: "https://github.com/elankathir14/Vehicle-Service-Booking-System",
    demo: {
      url: "https://vehicle-service-booking-system-three.vercel.app/",
      label: "Live Demo",
    },
    accentHex: "#34d399",
  },
  {
    id: "twiggy-ai-agent",
    displayOrder: 5,
    title: "Twiggy AI Agent",
    subtitle: "Gemini + MCP Conversational Food Ordering Platform",
    category: "AI & ML",
    badge: "AI AGENT · GEMINI & MCP SERVER",
    preview: "twiggy",
    description:
      "An AI-powered conversational food ordering monorepo powered by Google Gemini, a Model Context Protocol (MCP) Streamable HTTP server with 8 commerce tools, SSE streaming, and deterministic dietary/allergen/budget guardrails.",
    problemQuestion:
      "How can an LLM ordering agent stay strictly safe with allergies, dietary rules, and budgets?",
    architectureSummary:
      "TypeScript workspace monorepo combining a Next.js 15 + React 19 web app (`apps/web`), an Express 5 Commerce + Gemini SSE Agent API (`apps/api`), a dedicated MCP Streamable HTTP server (`apps/mcp-server`), Prisma 6 + PostgreSQL (`packages/database`), and shared guardrail logic (`packages/shared`) tested against 120 restaurants and 3,000 dishes.",
    verifiedFeatures: [
      "8-tool authenticated MCP server compatible with Claude Desktop, Cursor & MCP Inspector",
      "Enforces allergen blocking, Veg/Jain/Eggetarian dietary rules, and integer-paise budget caps",
      "Server-Sent Events (SSE) conversational agent + Haversine delivery ETA & fee engine",
      "Prompt-injection defenses and expiring single-use order confirmation tokens",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Google Gemini",
      "MCP",
    ],
    github: "https://github.com/elankathir14/twiggy-ai-agent",
    accentHex: "#f43f5e",
  },
];

export const orderedProjects: ProjectItem[] = [...RAW_PROJECTS].sort(
  (a, b) => a.displayOrder - b.displayOrder,
);
