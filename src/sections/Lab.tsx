import { useState } from "react";
import { orderedProjects } from "../data/portfolio";
import "./lab.css";

const experiments = [
  {
    name: "Vision",
    x: 24,
    y: 25,
    id: "aquatrace-ai",
    question: "What can one image tell us?",
    method:
      "Detect plastic in a photograph, then compare nearby sightings to find concentrations along a coastline.",
  },
  {
    name: "Language",
    x: 71,
    y: 20,
    id: "briefready",
    question: "What did the client leave out?",
    method:
      "Separate a request into confirmed details and open questions. Trace each confirmed item back to the original words.",
  },
  {
    name: "Logistics",
    x: 80,
    y: 61,
    id: "gatepool",
    question: "Can six orders share one stop?",
    method:
      "Match meals by hostel gate and delivery window while giving each student an individual pickup code.",
  },
  {
    name: "Workflow",
    x: 46,
    y: 81,
    id: "task-flow",
    question: "When is a calendar better than a board?",
    method:
      "Switch between due dates and task stages to see the same work from two angles.",
  },
  {
    name: "Scheduling",
    x: 18,
    y: 57,
    id: "vehicle-service-booking",
    question: "What makes a booking easy to follow?",
    method:
      "Keep the service date, vehicle and status together so a driver can track a request without calling the workshop.",
  },
];
export function Lab() {
  const [current, select] = useState(experiments[0]);
  const project = orderedProjects.find((p) => p.id === current.id)!;
  return (
    <section className="section lab" id="lab">
      <div className="section-heading">
        <p className="eyebrow">QUESTIONS BEHIND MY PROJECTS</p>
        <h2>
          Curiosity <span>Lab.</span>
        </h2>
      </div>
      <div className="lab-panel">
        <div
          className="sky"
          role="group"
          aria-label="Explore interests"
          onPointerMove={(e) => {
            if (
              e.pointerType !== "mouse" ||
              matchMedia("(prefers-reduced-motion: reduce)").matches
            )
              return;
            const el = e.currentTarget,
              b = el.getBoundingClientRect();
            el.style.setProperty(
              "--turn",
              ((e.clientX - b.left) / b.width - 0.5) * 16 + "deg",
            );
            el.style.setProperty(
              "--tilt",
              (0.5 - (e.clientY - b.top) / b.height) * 16 + "deg",
            );
          }}
          onPointerLeave={(e) => {
            e.currentTarget.style.removeProperty("--turn");
            e.currentTarget.style.removeProperty("--tilt");
          }}
        >
          <div className="stars">
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {Array.from({ length: 95 }, (_, i) => (
                <circle
                  key={i}
                  cx={(i * 43.7) % 100}
                  cy={(i * i * 17.1) % 100}
                  r={0.08 + (i % 4) * 0.04}
                  fill="#dbefff"
                />
              ))}
              <polygon
                fill="none"
                stroke="#7297ce"
                strokeWidth=".16"
                strokeDasharray="1 1"
                points={experiments.map((e) => e.x + "," + e.y).join(" ")}
              />
              {experiments.map((e) => (
                <line
                  key={e.id}
                  x1="50"
                  y1="48"
                  x2={e.x}
                  y2={e.y}
                  stroke={e === current ? "#7df7fe" : "#3e6088"}
                  strokeWidth={e === current ? 0.6 : 0.2}
                />
              ))}
              <circle
                cx="50"
                cy="48"
                r="7"
                stroke="#73eaff"
                strokeWidth=".3"
                fill="#377aaa60"
              />
              <circle cx="50" cy="48" r="2.2" fill="white" />
            </svg>
            {experiments.map((e) => (
              <button
                type="button"
                key={e.id}
                style={{ left: e.x + "%", top: e.y + "%" }}
                aria-pressed={e === current}
                onClick={() => select(e)}
              >
                {e.name}
              </button>
            ))}
          </div>
        </div>
        <div className="experiment" aria-live="polite">
          <div key={current.id}>
            <p className="eyebrow">{current.name.toUpperCase()}</p>
            <h3>{current.question}</h3>
            <p>{current.method}</p>
            <a href={"#" + project.id}>{project.title} ↑</a>
          </div>
        </div>
      </div>
    </section>
  );
}
