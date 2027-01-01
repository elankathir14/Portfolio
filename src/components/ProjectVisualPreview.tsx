import type { ProjectPreviewType } from "../data/projects";

function AquaTraceVisual() {
  return (
    <svg viewBox="0 0 420 230" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="aquaGlow" cx="55%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#040916" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="420" height="230" fill="#050c1d" />
      <rect width="420" height="230" fill="url(#aquaGlow)" />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          d={`M -20 ${35 + i * 16} Q 110 ${15 + i * 16} 220 ${40 + i * 16} T 440 ${25 + i * 16}`}
          fill="none"
          stroke="#38bdf8"
          strokeOpacity={0.14 + (i % 3) * 0.08}
          strokeWidth="1.1"
        />
      ))}
      <path
        d="M 74 166 Q 160 172 204 114 T 326 78"
        fill="none"
        stroke="#f4f1ec"
        strokeWidth="2"
        strokeDasharray="6 5"
      />
      {[
        { x: 74, y: 166, r: 22, label: "Obs #14" },
        { x: 204, y: 114, r: 30, label: "DBSCAN Cluster" },
        { x: 326, y: 78, r: 20, label: "72h Drift" },
      ].map((node) => (
        <g key={node.label} transform={`translate(${node.x} ${node.y})`}>
          <circle
            r={node.r}
            fill="rgba(56, 189, 248, 0.16)"
            stroke="#38bdf8"
            strokeOpacity="0.7"
          />
          <circle r="5.5" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />
          <text
            y={node.r + 14}
            textAnchor="middle"
            fill="#bae6fd"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function BriefReadyVisual() {
  const rows = [
    { text: "Confirmed · Auth + Dashboard", tag: "EVIDENCE", color: "#34d399" },
    { text: "Ambiguous · \"fast turnaround\"", tag: "CLARIFY", color: "#fbbf24" },
    { text: "Missing · Deployment target", tag: "GAP", color: "#f43f5e" },
  ];
  return (
    <svg viewBox="0 0 420 230" className="h-full w-full" aria-hidden="true">
      <rect width="420" height="230" fill="#070d1f" />
      <rect
        x="34"
        y="26"
        width="352"
        height="178"
        rx="14"
        fill="#0d1730"
        stroke="rgba(129, 140, 248, 0.35)"
      />
      <text
        x="56"
        y="58"
        fill="#c7d2fe"
        fontSize="12"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
      >
        STRUCTURED PROJECT BRIEF
      </text>
      {rows.map((row, idx) => (
        <g key={row.text} transform={`translate(56 ${80 + idx * 36})`}>
          <rect
            width="308"
            height="28"
            rx="7"
            fill="rgba(255,255,255,0.035)"
            stroke="rgba(255,255,255,0.08)"
          />
          <circle cx="15" cy="14" r="4" fill={row.color} />
          <text
            x="28"
            y="18"
            fill="#e2e8f0"
            fontSize="11"
            fontFamily="Inter, sans-serif"
          >
            {row.text}
          </text>
          <text
            x="294"
            y="18"
            textAnchor="end"
            fill={row.color}
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
          >
            {row.tag}
          </text>
        </g>
      ))}
    </svg>
  );
}

function GatePoolVisual() {
  return (
    <svg viewBox="0 0 420 230" className="h-full w-full" aria-hidden="true">
      <rect width="420" height="230" fill="#100c08" />
      <path
        d="M0 70 H160 L240 150 H420 M140 0 V230 M280 0 V230"
        stroke="rgba(251, 146, 60, 0.22)"
        strokeWidth="10"
        fill="none"
      />
      <path
        d="M66 70 H160 L240 150 H322"
        stroke="#fb923c"
        strokeWidth="3.5"
        strokeDasharray="8 5"
        fill="none"
      />
      <circle cx="66" cy="70" r="10" fill="#0d172c" stroke="#fb923c" strokeWidth="3" />
      <circle cx="322" cy="150" r="18" fill="rgba(251, 146, 60, 0.22)" stroke="#fb923c" />
      <circle cx="322" cy="150" r="6" fill="#fff" />
      <rect
        x="48"
        y="128"
        width="136"
        height="52"
        rx="10"
        fill="rgba(23, 16, 11, 0.9)"
        stroke="rgba(251, 146, 60, 0.45)"
      />
      <text
        x="64"
        y="150"
        fill="#fed7aa"
        fontSize="11"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
      >
        HOSTEL GATE POOL
      </text>
      <text
        x="64"
        y="167"
        fill="#fb923c"
        fontSize="10"
        fontFamily="JetBrains Mono, monospace"
      >
        Individual Pickup Codes
      </text>
    </svg>
  );
}

function VehicleBookingVisual() {
  const steps = ["Booked", "Inspection", "Servicing", "Ready"];
  return (
    <svg viewBox="0 0 420 230" className="h-full w-full" aria-hidden="true">
      <rect width="420" height="230" fill="#041112" />
      <rect
        x="34"
        y="30"
        width="352"
        height="170"
        rx="14"
        fill="#081c1e"
        stroke="rgba(52, 211, 153, 0.35)"
      />
      <text
        x="56"
        y="60"
        fill="#a7f3d0"
        fontSize="11.5"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
      >
        SERVICE PIPELINE · ADMIN &amp; DRIVER VIEW
      </text>
      <line x1="76" y1="114" x2="344" y2="114" stroke="rgba(52,211,153,0.3)" strokeWidth="2" />
      {steps.map((step, i) => {
        const cx = 76 + i * 89;
        const active = i <= 2;
        return (
          <g key={step} transform={`translate(${cx} 114)`}>
            <circle
              r="14"
              fill={active ? "#059669" : "#0f2a2d"}
              stroke="#34d399"
              strokeWidth="1.5"
            />
            <text
              y="4"
              textAnchor="middle"
              fill="#fff"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              0{i + 1}
            </text>
            <text
              y="36"
              textAnchor="middle"
              fill="#d1fae5"
              fontSize="10.5"
              fontFamily="Inter, sans-serif"
            >
              {step}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function TwiggyAgentVisual() {
  const nodes = [
    { x: 76, y: 115, title: "Gemini SSE", sub: "Chat Agent" },
    { x: 210, y: 115, title: "MCP Server", sub: "8 Tools" },
    { x: 344, y: 115, title: "Guardrails", sub: "Diet · Budget" },
  ];
  return (
    <svg viewBox="0 0 420 230" className="h-full w-full" aria-hidden="true">
      <rect width="420" height="230" fill="#11060c" />
      <line
        x1="116"
        y1="115"
        x2="304"
        y2="115"
        stroke="rgba(244, 63, 94, 0.55)"
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      {nodes.map((node) => (
        <g key={node.title} transform={`translate(${node.x} ${node.y})`}>
          <rect
            x="-52"
            y="-40"
            width="104"
            height="80"
            rx="12"
            fill="#1c0b15"
            stroke="rgba(244, 63, 94, 0.48)"
          />
          <text
            y="-4"
            textAnchor="middle"
            fill="#fecdd3"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            {node.title}
          </text>
          <text
            y="16"
            textAnchor="middle"
            fill="#fb7185"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            {node.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

const PREVIEW_MAP = {
  aquatrace: AquaTraceVisual,
  briefready: BriefReadyVisual,
  gatepool: GatePoolVisual,
  "vehicle-booking": VehicleBookingVisual,
  twiggy: TwiggyAgentVisual,
} as const;

export function ProjectVisualPreview({
  kind,
}: {
  kind: ProjectPreviewType;
}) {
  const Visual = PREVIEW_MAP[kind];
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/10">
      <Visual />
    </div>
  );
}
