import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Award, ChevronLeft, ChevronRight, Pause, Play, X, ZoomIn, ZoomOut } from "lucide-react";
import { certificates } from "../data/certificates";

const count = certificates.length;
const wrap = (i: number) => (i + count) % count;

interface CertificationsProps {
  reducedMotion: boolean;
}

export function Certifications({ reducedMotion }: CertificationsProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const effectivePaused = paused || reducedMotion;
  const active = certificates[index];

  useEffect(() => {
    if (!sectionRef.current || !("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (effectivePaused || hover || !visible || modalOpen) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => wrap(i + 1));
    }, 5200);
    return () => window.clearInterval(timer);
  }, [effectivePaused, hover, visible, modalOpen]);

  useEffect(() => {
    if (!modalOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalOpen(false);
        setZoom(false);
      } else if (e.key === "ArrowLeft") {
        setIndex((i) => wrap(i - 1));
        setZoom(false);
      } else if (e.key === "ArrowRight") {
        setIndex((i) => wrap(i + 1));
        setZoom(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  const go = (offset: number) => {
    setPaused(true);
    setIndex((i) => wrap(i + offset));
    setZoom(false);
  };

  return (
    <section
      ref={sectionRef}
      id="certifications"
      aria-label="Certificate gallery"
      className="relative bg-[#060d1d] py-24 sm:py-32"
      onKeyDown={(e) => {
        if (modalOpen) return;
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          go(1);
        }
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-sky-400">
              05 — VERIFIED CREDENTIALS
            </p>
            <h2 className="mt-2 font-display text-5xl tracking-wider text-white sm:text-6xl">
              Certifications &amp;{" "}
              <span className="font-serif-editorial italic font-normal text-sky-300">
                Milestones.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-sky-400/50"
            >
              {effectivePaused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{effectivePaused ? "Play" : "Pause"}</span>
            </button>
            <button
              type="button"
              aria-label="Previous certificate"
              onClick={() => go(-1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 hover:border-sky-400"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="font-mono-tech text-xs text-slate-300">
              {String(index + 1).padStart(2, "0")} / {count}
            </span>
            <button
              type="button"
              aria-label="Next certificate"
              onClick={() => go(1)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 hover:border-sky-400"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="mt-10 grid gap-5 md:grid-cols-3"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocus={() => setPaused(true)}
        >
          {[0, 1, 2].map((offset) => {
            const cert = certificates[wrap(index + offset)];
            return (
              <article
                key={cert.id}
                className="glass-panel flex flex-col overflow-hidden rounded-2xl p-4 transition-all hover:border-sky-400/40"
              >
                <button
                  type="button"
                  aria-label={`Inspect ${cert.title} certificate`}
                  onClick={() => {
                    go(offset);
                    setModalOpen(true);
                  }}
                  className="group relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-white/10 bg-[#040711]"
                >
                  <img
                    src={`/certificates/${cert.id}.webp`}
                    alt={`${cert.title} — ${cert.issuer}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>

                <div className="mt-4 flex flex-1 flex-col">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[11px] text-sky-400">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {String(cert.id).padStart(2, "0")} · {cert.issuer}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 flex-1 text-xs leading-relaxed text-slate-400">
                    {cert.note}
                  </p>
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:text-emerald-300"
                    >
                      <span>Verify credential</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Certificate viewer"
          onClick={() => {
            setModalOpen(false);
            setZoom(false);
          }}
        >
          <div
            className="glass-panel flex max-h-[92vh] w-full max-w-4xl flex-col gap-4 rounded-2xl p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono-tech text-xs text-sky-400">
                  {active.issuer}
                </p>
                <h3 className="text-lg font-bold text-white">{active.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => !z)}
                  aria-label={zoom ? "Fit certificate" : "Zoom certificate"}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-slate-200 hover:border-sky-400"
                >
                  {zoom ? (
                    <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{zoom ? "Fit" : "Zoom"}</span>
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    setZoom(false);
                  }}
                  aria-label="Close certificate viewer"
                  className="rounded-lg border border-white/15 p-2 text-slate-200 hover:border-white/35"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="overflow-auto rounded-xl border border-white/10 bg-[#040711] p-2">
              <img
                src={`/certificates/${active.id}.webp`}
                alt={`${active.title} — ${active.issuer}`}
                className={`mx-auto rounded-lg transition-transform duration-300 ${
                  zoom ? "max-w-none scale-125" : "max-h-[65vh] w-auto object-contain"
                }`}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
