import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Compass, FolderGit2, Mail, Search, X } from "lucide-react";
import { CHAPTERS, SOCIAL_LINKS } from "../data/identity";
import { orderedProjects } from "../data/projects";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

interface PaletteEntry {
  id: string;
  group: "Sections" | "Projects" | "Connect";
  label: string;
  hint: string;
  action: () => void;
  external?: boolean;
}

function CommandPaletteDialog({
  onClose,
  onNavigate,
}: Omit<CommandPaletteProps, "open">) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const entries = useMemo<PaletteEntry[]>(() => {
    const sections: PaletteEntry[] = CHAPTERS.map((ch) => ({
      id: `sec-${ch.id}`,
      group: "Sections",
      label: `${ch.index} · ${ch.label}`,
      hint: ch.subtitle,
      action: () => {
        onNavigate(ch.id);
        onClose();
      },
    }));

    const projects: PaletteEntry[] = orderedProjects.map((proj) => ({
      id: `proj-${proj.id}`,
      group: "Projects",
      label: proj.title,
      hint: proj.tech.slice(0, 3).join(" · "),
      action: () => {
        onNavigate(proj.id);
        onClose();
      },
    }));

    const connect: PaletteEntry[] = [
      {
        id: "conn-github",
        group: "Connect",
        label: "GitHub Profile",
        hint: "github.com/elankathir14",
        external: true,
        action: () => window.open(SOCIAL_LINKS.github, "_blank", "noreferrer"),
      },
      {
        id: "conn-linkedin",
        group: "Connect",
        label: "LinkedIn Profile",
        hint: "Elankathir K",
        external: true,
        action: () => window.open(SOCIAL_LINKS.linkedin, "_blank", "noreferrer"),
      },
      {
        id: "conn-email",
        group: "Connect",
        label: "Send Email",
        hint: SOCIAL_LINKS.emailAddress,
        external: true,
        action: () => {
          window.location.href = SOCIAL_LINKS.email;
        },
      },
    ];

    return [...sections, ...projects, ...connect];
  }, [onClose, onNavigate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [entries, query]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
      onClick={onClose}
    >
      <div
        className="glass-panel w-full max-w-xl overflow-hidden rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-sky-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, project, or profile..."
            aria-label="Search sections or projects"
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick jump"
            className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-slate-400">
              No matching sections or projects found.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-sky-500/15"
              >
                <div className="flex items-center gap-3">
                  {item.group === "Sections" && (
                    <Compass className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  )}
                  {item.group === "Projects" && (
                    <FolderGit2 className="h-4 w-4 text-rose-400" aria-hidden="true" />
                  )}
                  {item.group === "Connect" && (
                    <Mail className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <p className="text-xs text-slate-400">{item.hint}</p>
                  </div>
                </div>
                <span className="font-mono-tech text-[11px] text-slate-400">
                  {item.external ? (
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    item.group
                  )}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
}: CommandPaletteProps) {
  if (!open) return null;
  return <CommandPaletteDialog onClose={onClose} onNavigate={onNavigate} />;
}
