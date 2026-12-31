import { useEffect, useState, type PointerEvent } from "react";
import { categories, orderedProjects, type Project } from "../data/portfolio";
import { ProjectPreview } from "./ProjectPreview";
import "./projects.css";

function tilt(event: PointerEvent<HTMLElement>) {
  if (
    event.pointerType !== "mouse" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const card = event.currentTarget;
  const { left, top, width, height } = card.getBoundingClientRect();
  card.style.setProperty(
    "--pitch",
    (0.5 - (event.clientY - top) / height) * 6 + "deg",
  );
  card.style.setProperty(
    "--yaw",
    ((event.clientX - left) / width - 0.5) * 7 + "deg",
  );
}
function reset(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--pitch");
  event.currentTarget.style.removeProperty("--yaw");
}

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article
      id={p.id}
      className="project-card"
      aria-labelledby={p.id + "-title"}
      onPointerMove={tilt}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <ProjectPreview kind={p.preview} />
      <div className="project-body">
        <p className="project-index">
          0{p.displayOrder} &nbsp; / &nbsp; {p.category}
        </p>
        <h3 id={p.id + "-title"}>{p.title}</h3>
        <p>{p.description}</p>
        <ul aria-label="Technologies">
          {p.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <details>
          <summary>
            Case study <span aria-hidden="true">+</span>
          </summary>
          <h4>{p.question}</h4>
          <p>{p.approach}</p>
        </details>
        <div className="project-links">
          {p.demo && (
            <a href={p.demo.url} target="_blank" rel="noreferrer">
              {p.demo.label} ↗
            </a>
          )}
          <a href={p.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Project["category"] | "All">("All");
  const results = orderedProjects.filter(
    (p) => filter === "All" || p.category === filter,
  );
  // Restore hidden destinations when following About or Skills links.
  useEffect(() => {
    function reveal() {
      const id = location.hash.slice(1);
      if (
        !orderedProjects.some((p) => p.id === id) ||
        document.getElementById(id)
      )
        return;
      setFilter("All");
      requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView(),
      );
    }
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return (
    <section className="section projects-section" id="projects">
      <div className="section-heading">
        <p className="eyebrow">SELECTED WORK</p>
        <h2>
          Featured <span>projects.</span>
        </h2>
      </div>
      <div
        className="project-filters"
        role="group"
        aria-label="Filter projects"
      >
        {(["All", ...categories] as const).map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={filter === label}
            onClick={() => {
              if (orderedProjects.some((p) => "#" + p.id === location.hash)) {
                history.replaceState(history.state, "", "#projects");
              }
              setFilter(label);
            }}
          >
            {label}
          </button>
        ))}
        <span role="status">
          {results.length} {results.length === 1 ? "project" : "projects"}
        </span>
      </div>
      <div className="projects-grid">
        {results.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
