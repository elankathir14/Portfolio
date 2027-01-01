import { useEffect, useRef, useState } from "react";
import { Command, Menu, Volume2, VolumeX, X, ArrowUpRight } from "lucide-react";
import { IDENTITY, NAV_ITEMS } from "../data/identity";

interface NavbarProps {
  activeSection: string;
  scrollProgress: number;
  onNavigate: (id: string) => void;
  onOpenPalette: () => void;
}

export function Navbar({
  activeSection,
  scrollProgress,
  onNavigate,
  onOpenPalette,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [soundError, setSoundError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
    };
  }, []);

  const toggleSound = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.src) {
      audio.src = "/audio/ambient.mp3";
    }
    if (soundError) audio.load();
    setSoundError(false);

    if (!audio.paused) {
      audio.pause();
    } else {
      audio.volume = 0.35;
      void audio.play().catch((err) => {
        if (err?.name !== "AbortError") setSoundError(true);
      });
    }
  };

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#040711]/82 backdrop-blur-xl"
      onKeyDown={(e) => {
        if (mobileOpen && e.key === "Escape") {
          setMobileOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <audio
        ref={audioRef}
        loop
        preload="none"
        onPlaying={() => setSoundOn(true)}
        onPause={() => setSoundOn(false)}
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Custom brand mark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
          className="group flex items-center gap-2.5 text-sm font-bold tracking-[0.12em] text-ink"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/35 bg-sky-950/70 text-xs font-extrabold text-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.2)] transition-transform duration-300 group-hover:scale-105">
            {IDENTITY.monogram}
            <span
              className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e]"
              aria-hidden="true"
            />
          </span>
          <span className="hidden font-display text-xl tracking-[0.16em] text-white sm:inline">
            {IDENTITY.brand}
            <span className="text-sky-400">.</span>
          </span>
        </a>

        {/* Desktop navigation with active indicator */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={active ? "location" : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-xs font-medium tracking-wide transition-colors ${
                  active
                    ? "text-white"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-100"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-rose-500 via-sky-400 to-blue-500"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick navigation palette (Ctrl+K)"
            className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-sky-400/40 hover:text-white sm:inline-flex"
          >
            <Command className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>Jump</span>
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono-tech text-[10px] text-slate-300">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={
              soundError
                ? "Retry ambient audio"
                : soundOn
                  ? "Mute ambient sound"
                  : "Play ambient sound"
            }
            aria-pressed={soundOn}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-sky-400/40 hover:text-sky-300"
            title={soundOn ? "Mute ambient audio" : "Play ambient audio"}
          >
            {soundOn ? (
              <Volume2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("contact");
            }}
            className="hidden items-center gap-1.5 rounded-full border border-sky-400/45 bg-sky-500/15 px-4 py-1.5 text-xs font-semibold tracking-wide text-sky-200 transition-all hover:border-sky-400 hover:bg-sky-500 hover:text-slate-950 sm:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-slate-200 lg:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Top scroll progress hairline */}
      <div className="h-[2px] w-full bg-white/[0.04]" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-rose-500 via-sky-400 to-blue-500 transition-[width] duration-75"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/10 bg-[#050916]/95 px-5 py-4 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={active ? "location" : undefined}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-sky-500/15 text-sky-300"
                      : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                  )}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
              className="mt-2 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-left text-sm text-slate-300"
            >
              <span>Quick Jump</span>
              <span className="font-mono-tech text-xs text-sky-400">⌘K</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
