import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Compass, Cpu, GraduationCap, Layers } from "lucide-react";
import { IDENTITY } from "../data/identity";
import { orderedProjects } from "../data/projects";
import { SKILL_DOMAINS } from "../data/skills";
import { certificates } from "../data/certificates";

gsap.registerPlugin(ScrollTrigger);

const DOSSIER_CARDS = [
  {
    icon: GraduationCap,
    label: "NOW STUDYING",
    title: "B.Tech AI & Data Science",
    detail: `${IDENTITY.college} (${IDENTITY.academicYears})`,
    accent: "text-sky-400",
  },
  {
    icon: Cpu,
    label: "FLAGSHIP AI",
    title: "AquaTrace AI & Twiggy AI",
    detail: "YOLOv8 vision, DBSCAN hotspots, Gemini & MCP agents",
    accent: "text-rose-400",
  },
  {
    icon: Layers,
    label: "FULL-STACK CRAFT",
    title: "React, FastAPI & Express",
    detail: "End-to-end typed APIs, PostgreSQL & SQLite systems",
    accent: "text-indigo-400",
  },
  {
    icon: Compass,
    label: "ACADEMIC STANDING",
    title: `CGPA ${IDENTITY.cgpa}`,
    detail: `2nd Year · ${IDENTITY.school.name} (HSC ${IDENTITY.school.hsc})`,
    accent: "text-emerald-400",
  },
];

const EXPLORING_TOPICS = [
  "Computer Vision & GIS",
  "Model Context Protocol (MCP)",
  "Interactive WebGL & Motion",
  "Full-Stack TypeScript Systems",
];

const STATS = [
  { value: String(IDENTITY.cgpa), label: "CURRENT CGPA" },
  { value: `0${orderedProjects.length}`, label: "VERIFIED PROJECTS" },
  { value: `0${SKILL_DOMAINS.length}`, label: "SKILL DOMAINS" },
  { value: String(certificates.length), label: "VERIFIED CERTS" },
];

interface AboutProps {
  reducedMotion: boolean;
  onNavigate: (id: string) => void;
}

export function About({ reducedMotion, onNavigate }: AboutProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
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
      id="about"
      className="relative bg-[#060d1d] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="about-reveal flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-sky-400">
              01 — WHO I AM
            </p>
            <h2 className="mt-2 font-display text-5xl tracking-wider text-white sm:text-6xl">
              About{" "}
              <span className="font-serif-editorial italic font-normal text-sky-300">
                Me.
              </span>
            </h2>
          </div>
          <p className="font-mono-tech text-xs text-slate-400">
            {IDENTITY.degree} · {IDENTITY.academicYears}
          </p>
        </div>

        {/* Two-column editorial fusion */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left narrative + quote + dossier */}
          <div className="space-y-7 lg:col-span-7">
            <blockquote className="about-reveal glass-panel rounded-2xl p-6 sm:p-8">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-950/80 font-display text-lg text-sky-300">
                    {IDENTITY.monogram}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {IDENTITY.name}
                    </p>
                    <p className="font-mono-tech text-[11px] text-slate-400">
                      {IDENTITY.college}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-rose-500/35 bg-rose-500/10 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-rose-300">
                  {IDENTITY.academicYears}
                </span>
              </div>
              <p className="font-serif-editorial text-2xl italic leading-snug text-slate-100 sm:text-3xl">
                “{IDENTITY.aboutQuote}”
              </p>
            </blockquote>

            <div className="about-reveal space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <p>
                I&apos;m a second-year B.Tech Artificial Intelligence and Data
                Science student at{" "}
                <strong className="font-semibold text-white">
                  {IDENTITY.college}
                </strong>
                . My projects start from practical questions — like how to detect
                plastic waste in coastal photographs with YOLOv8, isolate
                ambiguities in client messages with Gemini, or safeguard an LLM
                ordering agent using MCP guardrails.
              </p>
              <p>
                Rather than stopping at isolated notebooks, I build the complete
                stack: FastAPI, Flask, or Express backends paired with typed
                React and Next.js interfaces, SQLite/PostgreSQL storage, and
                automated verification suites.
              </p>
            </div>

            {/* Currently exploring chips */}
            <div className="about-reveal">
              <p className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-slate-400">
                Currently Exploring
              </p>
              <div className="flex flex-wrap gap-2">
                {EXPLORING_TOPICS.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-sky-400/20 bg-sky-950/40 px-3.5 py-1.5 text-xs font-medium text-sky-200"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* 2x2 structured dossier grid */}
            <div className="about-reveal grid gap-3.5 sm:grid-cols-2">
              {DOSSIER_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="glass-panel rounded-xl p-4 transition-colors hover:border-sky-400/35"
                  >
                    <div className="flex items-center gap-2">
                      <Icon
                        className={`h-4 w-4 ${card.accent}`}
                        aria-hidden="true"
                      />
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-slate-400">
                        {card.label}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {card.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: Coastal Contour Schematic + Config Code Card */}
          <div className="space-y-5 lg:col-span-5">
            {/* Architectural Ocean Hotspot Visual */}
            <div className="about-reveal glass-panel overflow-hidden rounded-2xl p-5">
              <div className="mb-3 flex items-center justify-between font-mono-tech text-[11px] text-slate-400">
                <span className="text-sky-300">FIG. 01 · SPATIAL DRIFT LOGIC</span>
                <span>AQUATRACE AI</span>
              </div>
              <div className="relative overflow-hidden rounded-xl border border-sky-400/15 bg-[#040916]">
                <svg
                  viewBox="0 0 420 240"
                  className="h-auto w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern
                      id="about-grid"
                      width="24"
                      height="24"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M0 24V0H24"
                        fill="none"
                        stroke="#38bdf8"
                        opacity="0.12"
                      />
                    </pattern>
                    <linearGradient id="contour-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#38bdf8" />
                    </linearGradient>
                  </defs>
                  <rect width="420" height="240" fill="url(#about-grid)" />
                  {Array.from({ length: 18 }, (_, i) => (
                    <path
                      key={i}
                      transform={`translate(270 112) scale(${0.15 + i * 0.07}) rotate(${i * 2.5})`}
                      d="M-130 4C-128-72 -60-34 -26-80S98-144 124-68 56-4 56 44 40 116-42 80 -144 70-130 4Z"
                      stroke="url(#contour-grad)"
                      strokeWidth={1.15 / (0.15 + i * 0.07)}
                      opacity={0.7 - i * 0.025}
                      fill="none"
                    />
                  ))}
                  <path
                    d="M48 192 Q 152 212 184 142 T 270 112"
                    stroke="#f4f1ec"
                    strokeDasharray="5 5"
                    strokeWidth="2"
                    fill="none"
                  />
                  <circle cx="48" cy="192" r="5" fill="#f43f5e" />
                  <circle
                    cx="270"
                    cy="112"
                    r="20"
                    fill="rgba(56,189,248,0.18)"
                    stroke="#38bdf8"
                  />
                  <circle cx="270" cy="112" r="5" fill="#ffffff" />
                </svg>
              </div>
              <div className="mt-4 flex items-center justify-between gap-2 text-xs text-slate-300">
                <span>From photo detection to cleanup route</span>
                <a
                  href="#aquatrace-ai"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("aquatrace-ai");
                  }}
                  className="inline-flex items-center gap-1 font-medium text-sky-400 hover:text-sky-300"
                >
                  <span>Inspect project</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Typed identity snippet card (inspired by Rahul's config.ts card) */}
            <div className="about-reveal glass-panel overflow-hidden rounded-2xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono-tech text-[11px] text-slate-400">
                  elankathir.config.ts
                </span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono-tech text-xs leading-relaxed text-sky-200">
                <code>{IDENTITY.configCode}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Verified stat strip */}
        <dl className="about-reveal mt-12 grid grid-cols-2 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#091225] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {STATS.map((stat) => (
            <div key={stat.label} className="p-6 text-center">
              <dt className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-slate-400">
                {stat.label}
              </dt>
              <dd className="mt-2 font-display text-4xl tracking-wider text-sky-300 sm:text-5xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
