import { useEffect, useRef, useState, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, BookOpen, Star } from "lucide-react";
import { GitHubIcon } from "../components/BrandIcons";
import {
  orderedProjects,
  PROJECT_CATEGORIES,
  type ProjectCategoryFilter,
  type ProjectItem,
} from "../data/projects";
import { ProjectVisualPreview } from "../components/ProjectVisualPreview";
import { ProjectModal } from "../components/ProjectModal";

gsap.registerPlugin(ScrollTrigger);

function applyCardTilt(
  event: PointerEvent<HTMLElement>,
  reducedMotion: boolean,
) {
  if (reducedMotion || event.pointerType !== "mouse") return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const px = (event.clientX - rect.left) / rect.width - 0.5;
  const py = (event.clientY - rect.top) / rect.height - 0.5;
  card.style.transform = `perspective(1000px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-4px)`;
}

function resetCardTilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.transform = "";
}

interface ProjectsProps {
  reducedMotion: boolean;
}

export function Projects({ reducedMotion }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectCategoryFilter>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const sectionRef = useRef<HTMLElement | null>(null);

  const visibleProjects =
    filter === "All"
      ? orderedProjects
      : orderedProjects.filter((p) => p.category === filter);

  const majorProject = visibleProjects.find((p) => p.featured);
  const gridProjects = visibleProjects.filter((p) => p !== majorProject);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".project-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative bg-[#040711] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading + category filter */}
        <div className="project-reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-sky-400">
              02 — WHAT I&apos;VE BUILT
            </p>
            <h2 className="mt-2 font-display text-5xl tracking-wider text-white sm:text-6xl">
              Featured{" "}
              <span className="font-serif-editorial italic font-normal text-sky-300">
                Projects.
              </span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Five verified engineering systems spanning marine computer vision,
              AI requirement analysis, campus logistics, vehicle maintenance, and
              MCP agent commerce.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(category)}
                  className={`rounded-full border px-4 py-2 font-mono-tech text-xs transition-all ${
                    active
                      ? "border-sky-400 bg-sky-500/20 text-white shadow-[0_0_20px_rgba(56,189,248,0.2)]"
                      : "border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Major Project Banner (Harish Major Project × Rahul Editorial Dossier) */}
        {majorProject && (
          <article
            id={majorProject.id}
            onPointerMove={(e) => applyCardTilt(e, reducedMotion)}
            onPointerLeave={resetCardTilt}
            onPointerCancel={resetCardTilt}
            className="project-reveal glass-panel mt-10 grid gap-8 overflow-hidden rounded-3xl p-6 transition-transform duration-300 sm:p-8 lg:grid-cols-12 lg:items-center"
            style={{
              background:
                "linear-gradient(135deg, rgba(13,34,74,0.85) 0%, rgba(7,13,30,0.94) 60%, rgba(9,24,52,0.9) 100%)",
            }}
          >
            <div className="space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-3 py-1 font-mono-tech text-[11px] font-semibold text-white">
                  <Star className="h-3 w-3" aria-hidden="true" />
                  <span>0{majorProject.displayOrder} · MAJOR PROJECT</span>
                </span>
                <span className="font-mono-tech text-[11px] tracking-[0.18em] text-sky-300">
                  {majorProject.badge}
                </span>
              </div>

              <div>
                <h3 className="font-display text-4xl tracking-wider text-white sm:text-5xl">
                  {majorProject.title}
                </h3>
                <p className="mt-1 font-serif-editorial text-lg italic text-sky-200">
                  {majorProject.subtitle}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {majorProject.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {majorProject.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-sky-400/25 bg-sky-950/60 px-2.5 py-1 font-mono-tech text-xs text-sky-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedProject(majorProject)}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-200"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Architecture &amp; Case Study</span>
                </button>
                <a
                  href={majorProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/15 px-4 py-2.5 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500 hover:text-slate-950"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="h-56 sm:h-64 lg:col-span-5 lg:h-72">
              <ProjectVisualPreview kind={majorProject.preview} />
            </div>
          </article>
        )}

        {/* Remaining verified projects grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {gridProjects.map((project) => (
            <article
              key={project.id}
              id={project.id}
              onPointerMove={(e) => applyCardTilt(e, reducedMotion)}
              onPointerLeave={resetCardTilt}
              onPointerCancel={resetCardTilt}
              className="project-reveal glass-panel flex flex-col rounded-2xl p-5 transition-transform duration-300 sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <span
                  className="rounded-full border px-3 py-1 font-mono-tech text-[11px] font-semibold"
                  style={{
                    borderColor: `${project.accentHex}55`,
                    color: project.accentHex,
                    backgroundColor: `${project.accentHex}15`,
                  }}
                >
                  0{project.displayOrder} · {project.category.toUpperCase()}
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.14em] text-slate-400">
                  {project.badge}
                </span>
              </div>

              <div className="h-44 w-full sm:h-48">
                <ProjectVisualPreview kind={project.preview} />
              </div>

              <div className="mt-5 flex flex-1 flex-col">
                <h3 className="font-display text-3xl tracking-wider text-white">
                  {project.title}
                </h3>
                <p className="mt-0.5 font-serif-editorial text-base italic text-slate-300">
                  {project.subtitle}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono-tech text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-200"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Details</span>
                  </button>

                  {project.demo && (
                    <a
                      href={project.demo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/45 bg-rose-500/15 px-3.5 py-2 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500 hover:text-white"
                    >
                      <span>{project.demo.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
