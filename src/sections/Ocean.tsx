// Project a sampled wave onto an isometric grid. Geometry is shared across renders.
function point(i: number, j: number) {
  const u = i / 40,
    v = j / 40;
  const swell = Math.sin(7 * u + 3 * v) * 22 + Math.cos(9 * v - 3 * u) * 18;
  const crest = 92 * Math.exp(-((u - 0.62) ** 2 + (v - 0.36) ** 2) * 17);
  return [300 + 257 * (u - v), 158 + 124 * (u + v) - swell - crest].map((n) =>
    n.toFixed(1),
  );
}
const lines = Array.from({ length: 41 }, (_, i) => {
  const row = Array.from({ length: 41 }, (_, j) => point(i, j));
  const col = Array.from({ length: 41 }, (_, j) => point(j, i));
  return "M" + row.join("L") + "M" + col.join("L");
}).join("");
const edge = [
  ...Array.from({ length: 41 }, (_, j) => point(40, j)),
  ...Array.from({ length: 40 }, (_, j) => point(39 - j, 40)),
];
export function Ocean() {
  return (
    <svg viewBox="0 0 600 530" aria-hidden="true">
      <defs>
        <linearGradient id="sea" x2="0.85" y2="0.6">
          <stop stopColor="#4a55da" />
          <stop offset=".46" stopColor="#0961df" />
          <stop offset="1" stopColor="#092568" />
        </linearGradient>
        <linearGradient id="mesh" x2="1" y2=".15">
          <stop stopColor="#b7a5ff" />
          <stop offset=".5" stopColor="#6ff6ff" />
          <stop offset="1" stopColor="#58b1ff" />
        </linearGradient>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="currentColor" opacity=".22" />
        </pattern>
      </defs>
      <rect width="600" height="530" fill="url(#dots)" />
      <path
        d="M43 282v83L300 489 557 365V282M300 406v83M43 365L300 241 557 365"
        fill="none"
        stroke="currentColor"
        strokeDasharray="4 5"
        opacity=".44"
      />
      {[56, 34, 14].map((y) => (
        <polyline
          key={y}
          points={edge.join(" ")}
          transform={"translate(0 " + y + ")"}
          fill="none"
          stroke="var(--color-accent)"
          opacity={1 - y / 75}
        />
      ))}
      <polygon
        points={[
          ...Array.from({ length: 41 }, (_, i) => point(i, 0)),
          ...edge,
          ...Array.from({ length: 41 }, (_, j) => point(0, 40 - j)),
        ].join(" ")}
        fill="url(#sea)"
      />
      <path
        d={lines}
        fill="none"
        stroke="url(#mesh)"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      {[
        [25, 15, 96],
        [11, 22, 77],
        [35, 27, 58],
      ].map(([i, j, height]) => {
        const [x, y] = point(i, j);
        return (
          <g key={i} transform={"translate(" + x + " " + y + ")"}>
            <ellipse rx="17" ry="8" fill="#85f6ff55" stroke="#bffaff" />
            <path
              d={"M0 0v-" + height}
              stroke="var(--color-ink)"
              strokeWidth="1.5"
            />
            <circle
              cy={-height}
              r="7"
              fill="var(--color-accent)"
              stroke="var(--color-canvas)"
              strokeWidth="3"
            />
          </g>
        );
      })}
    </svg>
  );
}
