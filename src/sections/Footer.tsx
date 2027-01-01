import { ArrowUp } from "lucide-react";
import { IDENTITY } from "../data/identity";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#03060f] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <p className="font-mono-tech text-xs text-slate-400">
          © {CURRENT_YEAR} {IDENTITY.name} · {IDENTITY.college}
        </p>
        <p className="text-xs text-slate-400">
          Built with React, TypeScript, Three.js, GSAP &amp; Lenis
        </p>
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("home");
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3.5 py-1.5 font-mono-tech text-xs text-slate-300 transition-colors hover:border-sky-400/45 hover:text-white"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
