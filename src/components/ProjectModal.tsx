import { useEffect, useRef } from "react";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import type { ProjectItem } from "../data/projects";
import { ProjectVisualPreview } from "./ProjectVisualPreview";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      prevFocus?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-sky-400">
              0{project.displayOrder} · {project.badge}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-4xl tracking-wide text-white"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-slate-300">{project.subtitle}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-slate-300 hover:border-white/25 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 h-48 w-full sm:h-56">
          <ProjectVisualPreview kind={project.preview} />
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-rose-400">
              Core Engineering Question
            </p>
            <p className="mt-1.5 font-serif-editorial text-xl italic text-slate-100">
              {project.problemQuestion}
            </p>
          </div>

          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-sky-400">
              System Architecture
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              {project.architectureSummary}
            </p>
          </div>

          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-emerald-400">
              Verified Capabilities
            </p>
            <ul className="mt-2 space-y-2">
              {project.verifiedFeatures.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-slate-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-slate-400">
              Technology Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-sky-400/20 bg-sky-950/50 px-2.5 py-1 font-mono-tech text-xs text-sky-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-200"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View Repository</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {project.demo && (
              <a
                href={project.demo.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/45 bg-sky-500/15 px-4 py-2.5 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500 hover:text-slate-950"
              >
                <span>{project.demo.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            {project.secondaryLinks?.map((sec) => (
              <a
                key={sec.url}
                href={sec.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-medium text-slate-300 hover:border-white/30 hover:text-white"
              >
                <span>{sec.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
