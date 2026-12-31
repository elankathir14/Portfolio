import { orderedProjects } from "../data/portfolio";
import type { ReactNode } from "react";
const PROJECT_ICONS: Record<string, ReactNode> = {
  "aquatrace-ai": (
    <>
      <circle cx="12" cy="11" r="3" />
      <path d="M5.5 11a6.5 6.5 0 0 1 13 0" />
      <path d="M2.5 16c2.2 1.4 4.3 1.4 6.3 0 2-1.4 4.2-1.4 6.4 0 2 1.4 4.1 1.4 6.3 0" />
      <path d="M4.5 20c1.8 1 3.5 1 5.2 0 1.8-1 3.6-1 5.4 0 1.7 1 3.4 1 5.2 0" />
    </>
  ),
  "vehicle-service-booking": (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  ),
  "task-flow": (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M9 4v16" />
      <path d="M15 4v16" />
      <path d="M5 9h2" />
      <path d="M11 11h2" />
      <path d="M17 8h2" />
    </>
  ),
};

function ProjectVisualIcon({ projectId }: { projectId: string }) {
  const paths = PROJECT_ICONS[projectId];
  if (!paths) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths}
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="github-btn-icon"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}
export function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-heading">
        <p className="eyebrow">SELECTED WORK</p>
        <h2>
          Featured <span>Projects.</span>
        </h2>
        <p className="section-description">
          A few ideas transformed into practical projects.
        </p>
      </div>

      <div className="projects-grid">
        {orderedProjects.map((project, index) => {
          const projectNumber = String(index + 1).padStart(2, "0");
          return (
            <article className="project-card" id={project.id} key={project.id}>
              <div className="project-top">
                <span className="project-number">{projectNumber}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <div className="project-visual">
                <div className="project-icon-wrap">
                  <ProjectVisualIcon projectId={project.id} />
                </div>
                <span className="visual-caption">
                  PROJECT / {projectNumber}
                </span>
              </div>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="project-actions">
                {project.github ? (
                  <a
                    className="project-github-btn"
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <GitHubIcon />
                    <span>View on GitHub</span>
                    <span className="btn-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ) : (
                  <span className="project-link project-private">
                    Project details available on request
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
