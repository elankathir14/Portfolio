import type { Project } from "../data/portfolio";

function OceanMap() {
  return (
    <>
      {Array.from({ length: 14 }, (_, i) => (
        <path
          key={i}
          transform={"translate(" + (i * 8 - 50) + " " + (i * 3 - 25) + ")"}
          d="M-30 100Q55 190 97 99T222 54 423 -10"
          stroke="#56e4ff"
          strokeWidth="1.2"
          opacity=".5"
          fill="none"
        />
      ))}
      <path
        d="M50 140Q134 155 164 87T307 64"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeDasharray="4 5"
      />
      {[
        [50, 140],
        [164, 87],
        [307, 64],
      ].map(([x, y]) => (
        <g key={x} transform={"translate(" + x + " " + y + ")"}>
          <circle r="21" fill="#73ffff44" stroke="#6fffff" />
          <circle r="6" fill="white" />
        </g>
      ))}
    </>
  );
}
function Brief() {
  return (
    <>
      <rect x="40" y="35" width="260" height="122" rx="11" fill="#fff" />
      <text x="60" y="63" fill="#25264d" fontWeight="700">
        Project brief
      </text>
      {["Contact page", "Launch date?", "Budget?"].map((s, i) => (
        <g key={s} transform={"translate(60 " + (86 + 22 * i) + ")"}>
          <circle
            r="4"
            cx="4"
            cy="-4"
            fill={["#028669", "#d68b1c", "#7762e1"][i]}
          />
          <text x="16" fill="#444762" fontSize="12">
            {s}
          </text>
          <text x="148" fill="#505375" fontSize="11">
            {["Confirmed", "Unclear", "Missing"][i]}
          </text>
        </g>
      ))}
    </>
  );
}
function Delivery() {
  return (
    <>
      <path
        d="M0 55H130L218 143H360M116 0V190M0 133H344M238 0V190M0 178L178 0"
        stroke="#ffdaac"
        strokeWidth="11"
        opacity=".42"
        fill="none"
      />
      <path
        d="M53 55H130L208 133H268"
        fill="none"
        stroke="#782905"
        strokeWidth="4"
        strokeDasharray="8 5"
      />
      <circle
        cx="53"
        cy="55"
        r="9"
        fill="#fff"
        stroke="#782905"
        strokeWidth="4"
      />
      <path d="M268 133Q202 51 268 42Q334 51 268 133" fill="#fff" />
      <circle cx="268" cy="76" r="14" fill="#cd4509" />
      <rect x="55" y="107" rx="14" width="96" height="30" fill="#64200b" />
      <text x="103" y="127" textAnchor="middle" fill="white" fontSize="13">
        Gate 01
      </text>
    </>
  );
}
function Booking() {
  return (
    <>
      <rect x="59" y="29" width="222" height="132" rx="11" fill="#fff" />
      <text x="78" y="55" fill="#103142" fontWeight="650">
        Service date
      </text>
      {Array.from({ length: 21 }, (_, i) => (
        <g
          key={i}
          transform={
            "translate(" +
            (86 + (i % 7) * 28) +
            " " +
            (86 + Math.floor(i / 7) * 27) +
            ")"
          }
        >
          {i === 11 && <circle cy="-4" r="13" fill="#006d66" />}
          <text
            textAnchor="middle"
            fontSize="12"
            fill={i === 11 ? "white" : "#144348"}
          >
            {i + 1}
          </text>
        </g>
      ))}
    </>
  );
}
function Board() {
  return (
    <>
      {["To do", "Doing", "Done"].map((s, i) => (
        <g key={s} transform={"translate(" + (20 + i * 103) + " 32)"}>
          <rect width="93" height="126" rx="9" fill="#eef2ff" />
          <text x="9" y="21" fill="#292553" fontSize="12" fontWeight="650">
            {s}
          </text>
          {Array.from({ length: [2, 3, 1][i] }, (_, j) => (
            <g key={j} transform={"translate(7 " + (30 + j * 31) + ")"}>
              <rect width="79" height="26" rx="5" fill="white" />
              <rect
                x="6"
                y="6"
                width="25"
                height="5"
                rx="2"
                fill={["#ec9954", "#7b6fe5", "#169489"][i]}
              />
              <rect x="6" y="16" width="60" height="4" rx="2" fill="#c6cce0" />
            </g>
          ))}
        </g>
      ))}
    </>
  );
}
const drawings = {
  ocean: OceanMap,
  brief: Brief,
  delivery: Delivery,
  booking: Booking,
  board: Board,
};
export function ProjectPreview({ kind }: { kind: Project["preview"] }) {
  const Drawing = drawings[kind];
  return (
    <div className={"project-preview " + kind} aria-hidden="true">
      <svg viewBox="0 0 340 190">
        <Drawing />
      </svg>
    </div>
  );
}
