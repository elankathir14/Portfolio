import { lazy, Suspense, useEffect, useRef, useState, type MutableRefObject } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, Code2, Cpu, Mail, Sparkles } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons";
import { IDENTITY, SOCIAL_LINKS } from "../data/identity";
import { WebGLFallback } from "../three/WebGLFallback";

const HeroCanvas = lazy(() => import("../three/HeroCanvas"));

interface HeroProps {
  scrollProgressRef: MutableRefObject<number>;
  reducedMotion: boolean;
  webglSupported: boolean;
  onNavigate: (id: string) => void;
}

const TELEMETRY_BADGES = [
  {
    id: "aquatrace-ai",
    label: "AquaTrace AI",
    meta: "YOLOv8 · DBSCAN · Drift Sim",
    dot: "bg-sky-400",
  },
  {
    id: "twiggy-ai-agent",
    label: "Twiggy AI Agent",
    meta: "Gemini · MCP Server · SSE",
    dot: "bg-rose-500",
  },
  {
    id: "briefready",
    label: "BriefReady",
    meta: "FastAPI · Evidence Analysis",
    dot: "bg-indigo-400",
  },
];

export function Hero({
  scrollProgressRef,
  reducedMotion,
  webglSupported,
  onNavigate,
}: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);
  const fallbackReason = reducedMotion
    ? "reduced"
    : !webglSupported
      ? "fallback"
      : "standard";

  useEffect(() => {
    if (reducedMotion || !webglSupported) return;
    let mounted = false;
    const mount = () => {
      if (!mounted) {
        mounted = true;
        setCanvasReady(true);
      }
    };

    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const idleId = idleWindow.requestIdleCallback
      ? idleWindow.requestIdleCallback(mount, { timeout: 600 })
      : window.setTimeout(mount, 120);

    window.addEventListener("pointermove", mount, { once: true, passive: true });

    return () => {
      if (idleWindow.cancelIdleCallback && typeof idleId === "number") {
        idleWindow.cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
      window.removeEventListener("pointermove", mount);
    };
  }, [reducedMotion, webglSupported]);

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 16,
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-hud-card", {
        x: 18,
        duration: 0.7,
        stagger: 0.1,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-20 pb-14"
    >
      {/* Interactive 3D WebGL Oceanic Neural Core with non-blocking post-paint mount */}
      {canvasReady ? (
        <Suspense fallback={<WebGLFallback reason={fallbackReason} />}>
          <HeroCanvas
            scrollProgressRef={scrollProgressRef}
            reducedMotion={reducedMotion}
            webglSupported={webglSupported}
          />
        </Suspense>
      ) : (
        <WebGLFallback reason={fallbackReason} />
      )}

      {/* Subtle architectural grid & readability gradient */}
      <div
        className="hairline-grid pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(4,7,17,0.92) 0%, rgba(4,7,17,0.72) 48%, rgba(4,7,17,0.28) 100%), linear-gradient(180deg, rgba(4,7,17,0.35) 0%, rgba(4,7,17,0) 40%, #040711 100%)",
        }}
        aria-hidden="true"
      />

      {/* Giant atmospheric backdrop typography inspired by Harish & Rahul */}
      <div
        className="pointer-events-none absolute inset-x-0 top-14 select-none overflow-hidden text-center"
        aria-hidden="true"
      >
        <p className="font-display text-[22vw] leading-none tracking-[0.06em] text-sky-400/[0.045] sm:text-[17vw]">
          PORTFOLIO
        </p>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left editorial identity block */}
        <div className="lg:col-span-7">
          <div className="hero-stagger mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-sky-400/25 bg-[#091227]/85 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-sky-200 sm:text-[11px] sm:tracking-[0.18em]">
              {IDENTITY.availability}
            </span>
          </div>

          <p className="hero-stagger font-script text-3xl text-sky-300 sm:text-4xl">
            Hi, I am
          </p>

          <h1 className="hero-stagger mt-1 font-display text-[clamp(3.75rem,10vw,7.4rem)] leading-[0.92] tracking-[0.03em] text-white">
            ELANKATHIR{" "}
            <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              K.
            </span>
          </h1>

          <div className="hero-stagger mt-4 flex items-center gap-3">
            <span className="h-px w-8 bg-rose-500" aria-hidden="true" />
            <p className="font-serif-editorial text-xl italic text-slate-200 sm:text-2xl">
              {IDENTITY.headline}
            </p>
          </div>

          <div className="hero-stagger mt-4 flex flex-wrap items-center gap-2.5 font-mono-tech text-xs text-slate-300">
            <span className="rounded border border-rose-500/40 bg-rose-500/10 px-2.5 py-1 text-rose-300">
              B.TECH AI &amp; DS
            </span>
            <span>·</span>
            <span>{IDENTITY.college}</span>
            <span>·</span>
            <span>{IDENTITY.academicYears}</span>
            <span>·</span>
            <span className="text-sky-300">CGPA {IDENTITY.cgpa}</span>
          </div>

          <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
            {IDENTITY.summary}
          </p>

          {/* Primary & secondary CTAs */}
          <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("projects");
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_34px_rgba(37,99,235,0.38)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(56,189,248,0.45)]"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("contact");
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-sky-400/50 hover:bg-sky-500/10"
            >
              <span>Contact Me</span>
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 px-4 py-3.5 text-sm font-medium text-slate-300 transition-colors hover:border-white/30 hover:text-white"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Social links */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-sky-400/50 hover:text-white"
            >
              <GitHubIcon className="h-3.5 w-3.5 text-sky-400" />
              <span>GitHub</span>
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-sky-400/50 hover:text-white"
            >
              <LinkedInIcon className="h-3.5 w-3.5 text-sky-400" />
              <span>LinkedIn</span>
            </a>
            <a
              href={SOCIAL_LINKS.leetcode}
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode profile"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-sky-400/50 hover:text-white"
            >
              <Code2 className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>LeetCode</span>
            </a>
            <a
              href={SOCIAL_LINKS.email}
              aria-label="Email Elankathir K"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:border-sky-400/50 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Right HUD overlay framing the 3D Oceanic Neural Core */}
        <div className="relative flex flex-col items-start gap-3 lg:col-span-5 lg:items-end lg:pt-28">
          <div className="hero-hud-card glass-pill rounded-2xl px-4 py-3 text-left shadow-xl lg:max-w-xs">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-sky-300">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>3D Neural Ocean Core</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Move cursor or scroll to steer the real-time WebGL telemetry core.
            </p>
          </div>

          <div className="grid w-full gap-2.5 sm:grid-cols-3 lg:w-auto lg:grid-cols-1">
            {TELEMETRY_BADGES.map((badge) => (
              <a
                key={badge.id}
                href={`#${badge.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(badge.id);
                }}
                className="hero-hud-card glass-pill group flex items-center justify-between gap-4 rounded-xl px-4 py-2.5 transition-all hover:border-sky-400/50 hover:bg-sky-950/60"
              >
                <div className="flex items-center gap-2.5">
                  <span className={`h-2 w-2 rounded-full ${badge.dot}`} />
                  <div>
                    <p className="text-xs font-semibold text-white">
                      {badge.label}
                    </p>
                    <p className="font-mono-tech text-[10px] text-slate-400">
                      {badge.meta}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom scroll prompt */}
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          onNavigate("about");
        }}
        className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-[#070d1d]/80 px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-slate-300 backdrop-blur-md transition-colors hover:border-sky-400/40 hover:text-white"
      >
        <Sparkles className="h-3 w-3 text-sky-400" aria-hidden="true" />
        <span>Scroll to explore</span>
        <ArrowDown className="h-3 w-3 text-sky-400" aria-hidden="true" />
      </a>
    </section>
  );
}
