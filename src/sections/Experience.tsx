import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Briefcase, GraduationCap } from "lucide-react";
import { JOURNEY_MILESTONES } from "../data/identity";

gsap.registerPlugin(ScrollTrigger);

const FILTERS = ["All", "Education", "Internship"] as const;
type MilestoneFilter = (typeof FILTERS)[number];

interface ExperienceProps {
  reducedMotion: boolean;
  onNavigate: (id: string) => void;
}

export function Experience({ reducedMotion, onNavigate }: ExperienceProps) {
  const [filter, setFilter] = useState<MilestoneFilter>("All");
  const sectionRef = useRef<HTMLElement | null>(null);

  const items =
    filter === "All"
      ? JOURNEY_MILESTONES
      : JOURNEY_MILESTONES.filter((m) => m.type === filter);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".journey-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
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
      id="journey"
      className="relative bg-[#040711] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="journey-reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-rose-400">
              04 — MY JOURNEY
            </p>
            <h2 className="mt-2 font-display text-5xl tracking-wider text-white sm:text-6xl">
              Education &amp;{" "}
              <span className="font-serif-editorial italic font-normal text-sky-300">
                Experience.
              </span>
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter timeline entries"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 font-mono-tech text-xs transition-all ${
                  filter === f
                    ? "border-rose-400 bg-rose-500/15 text-white"
                    : "border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <ol className="relative mt-12 space-y-6 border-l border-sky-400/25 pl-6 sm:pl-8">
          {items.map((item) => {
            const Icon = item.type === "Education" ? GraduationCap : Briefcase;
            return (
              <li
                key={item.id}
                className="journey-reveal glass-panel relative rounded-2xl p-6 transition-colors hover:border-sky-400/40"
              >
                {/* Timeline indicator node */}
                <span
                  className="absolute -left-[31px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-sky-400 bg-[#040711] sm:-left-[39px]"
                  aria-hidden="true"
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      item.type === "Education" ? "bg-sky-400" : "bg-rose-500"
                    }`}
                  />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono-tech text-[11px] text-sky-300">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.type.toUpperCase()}</span>
                    </span>
                    <span className="font-mono-tech text-xs text-slate-400">
                      {item.period}
                    </span>
                  </div>
                  <span className="font-display text-3xl text-white/10">
                    S{item.season}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-0.5 font-serif-editorial text-lg italic text-sky-300">
                  {item.organization}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {item.summary}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-200"
                    >
                      {hl}
                    </li>
                  ))}
                </ul>

                {(item.credentialAnchor || item.verifyUrl) && (
                  <div className="mt-4 flex flex-wrap gap-3 pt-1 text-xs">
                    {item.credentialAnchor && (
                      <a
                        href={item.credentialAnchor}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate("certifications");
                        }}
                        className="font-medium text-sky-400 hover:text-sky-300"
                      >
                        View in certificates ↓
                      </a>
                    )}
                    {item.verifyUrl && (
                      <a
                        href={item.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-emerald-400 hover:text-emerald-300"
                      >
                        <span>Verify credential</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
