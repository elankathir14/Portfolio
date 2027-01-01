import { CHAPTERS } from "../data/identity";

interface ChapterRailProps {
  chapterProgress: Record<string, number>;
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function ChapterRail({
  chapterProgress,
  activeSection,
  onNavigate,
}: ChapterRailProps) {
  return (
    <section
      aria-label="Portfolio chapters"
      className="relative z-10 border-y border-white/[0.07] bg-[#060b19]/85 py-10 backdrop-blur-md"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-sky-400">
              Quick Navigation
            </p>
            <h2 className="mt-1 font-display text-3xl tracking-wider text-white sm:text-4xl">
              Explore <span className="font-serif-editorial italic font-normal text-sky-300">Chapters</span>
            </h2>
          </div>
          <p className="font-mono-tech text-xs text-slate-400">
            Scroll progress updates each chapter live
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CHAPTERS.map((chapter) => {
            const pct = chapterProgress[chapter.id] ?? 0;
            const isCurrent = activeSection === chapter.id;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(chapter.id);
                }}
                className={`group relative overflow-hidden rounded-xl border p-3.5 transition-all duration-300 ${
                  isCurrent
                    ? "border-sky-400/50 bg-sky-950/35 shadow-[0_0_24px_rgba(56,189,248,0.12)]"
                    : "border-white/[0.08] bg-white/[0.02] hover:border-sky-400/35 hover:bg-white/[0.04]"
                }`}
              >
                <div className="flex items-center justify-between font-mono-tech text-[11px]">
                  <span className="text-sky-400">{chapter.index}</span>
                  <span className="text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-white">
                    →
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-white">
                  {chapter.label}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {chapter.subtitle}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-rose-500 to-sky-400 transition-[width] duration-150"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="font-mono-tech text-[10px] text-slate-400">
                    {pct}%
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
