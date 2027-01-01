import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownRight,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Server,
  Terminal,
} from "lucide-react";
import { SKILL_DOMAINS } from "../data/skills";
import { orderedProjects } from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

const DOMAIN_ICONS = {
  "ai-ml": Cpu,
  python: Terminal,
  react: Layers,
  "typescript-js": Code2,
  "backend-apis": Server,
  databases: Database,
  deployment: Cloud,
  "git-github": GitBranch,
} as const;

interface SkillsProps {
  reducedMotion: boolean;
  onNavigate: (id: string) => void;
}

export function Skills({ reducedMotion, onNavigate }: SkillsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const total = SKILL_DOMAINS.length;
  const active = SKILL_DOMAINS[activeIndex];

  const step = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".skills-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative overflow-hidden bg-[#060d1d] py-24 sm:py-32"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          step(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          step(1);
        }
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="skills-reveal flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-sky-400">
              03 — WHAT I WORK WITH
            </p>
            <h2 className="mt-2 font-display text-5xl tracking-wider text-white sm:text-6xl">
              Skill{" "}
              <span className="font-serif-editorial italic font-normal text-sky-300">
                Universe.
              </span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
              Navigate the 3D card deck or select any domain to inspect tools
              and the verified projects built with them.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous skill domain"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 transition-colors hover:border-sky-400 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="font-mono-tech text-xs text-slate-300">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next skill domain"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 transition-colors hover:border-sky-400 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3D CSS-Perspective Skill Carousel (inspired by Harish) */}
        <div
          className="skills-reveal relative mt-10 flex h-64 items-center justify-center sm:h-72"
          style={{ perspective: "1200px" }}
        >
          {SKILL_DOMAINS.map((domain, idx) => {
            let offset = idx - activeIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;
            const abs = Math.abs(offset);
            const visible = abs <= 2;
            const isCenter = offset === 0;
            const Icon =
              DOMAIN_ICONS[domain.id as keyof typeof DOMAIN_ICONS] ?? Code2;

            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isCenter}
                aria-hidden={!visible}
                tabIndex={visible ? 0 : -1}
                className="glass-panel absolute flex h-56 w-52 flex-col justify-between rounded-2xl p-5 text-left transition-all duration-500 sm:h-60 sm:w-56"
                style={{
                  opacity: visible ? (isCenter ? 1 : abs === 1 ? 0.68 : 0.32) : 0,
                  pointerEvents: visible ? "auto" : "none",
                  zIndex: 10 - abs,
                  borderColor: isCenter
                    ? `${domain.accent}88`
                    : "rgba(148,197,255,0.12)",
                  boxShadow: isCenter
                    ? `0 22px 60px rgba(0,0,0,0.6), 0 0 38px ${domain.accent}33`
                    : "none",
                  transform: reducedMotion
                    ? `translateX(${offset * 190}px) scale(${isCenter ? 1 : 0.88})`
                    : `translateX(${offset * 185}px) translateZ(${-abs * 95}px) rotateY(${-offset * 18}deg) scale(${isCenter ? 1 : 0.88})`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono-tech text-xs font-bold"
                    style={{ color: domain.accent }}
                  >
                    {domain.index}
                  </span>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: domain.accent }}
                  />
                </div>

                <div className="my-auto flex flex-col items-center text-center">
                  <div
                    className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border"
                    style={{
                      borderColor: `${domain.accent}50`,
                      backgroundColor: `${domain.accent}18`,
                      color: domain.accent,
                    }}
                  >
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-white">
                    {domain.title}
                  </h3>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {domain.tools.slice(0, 3).join(" · ")}
                  </p>
                </div>

                <p className="text-center font-mono-tech text-[10px] uppercase tracking-widest text-slate-400">
                  {domain.projectIds.length} Verified Projects
                </p>
              </button>
            );
          })}
        </div>

        {/* Accessible domain selector + live detail panel (inspired by Rahul's Skill Universe) */}
        <div className="skills-reveal mt-10 grid gap-6 lg:grid-cols-12">
          <div
            role="group"
            aria-label="Skill domains"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-2"
          >
            {SKILL_DOMAINS.map((domain, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={domain.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left transition-all ${
                    selected
                      ? "border-sky-400/60 bg-sky-500/15 text-white"
                      : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <span className="text-xs font-semibold sm:text-sm">
                    {domain.title}
                  </span>
                  <span className="font-mono-tech text-[10px] text-sky-400">
                    {domain.index}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            aria-atomic="true"
            className="glass-panel rounded-2xl p-6 sm:p-7 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="font-mono-tech text-xs uppercase tracking-[0.2em]"
                style={{ color: active.accent }}
              >
                {active.index} · {active.tagline}
              </span>
              <span className="font-mono-tech text-xs text-slate-400">
                {active.tools.length} Tools
              </span>
            </div>

            <h3 className="mt-2 font-display text-4xl tracking-wider text-white">
              {active.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {active.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {active.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-sky-400/20 bg-sky-950/50 px-3 py-1.5 font-mono-tech text-xs text-sky-200"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="mb-2.5 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-slate-400">
                Applied In Verified Projects
              </p>
              <div className="flex flex-wrap gap-2">
                {active.projectIds.map((pid) => {
                  const proj = orderedProjects.find((p) => p.id === pid);
                  if (!proj) return null;
                  return (
                    <a
                      key={pid}
                      href={`#${proj.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(proj.id);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-300"
                    >
                      <span>{proj.title}</span>
                      <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
