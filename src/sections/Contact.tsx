import { useState } from "react";
import { ArrowUpRight, Check, Code2, Copy, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons";
import { IDENTITY, SOCIAL_LINKS } from "../data/identity";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.emailAddress);
      setCopied(true);
      setStatusMessage("Email address copied to clipboard.");
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setStatusMessage(
        `Clipboard unavailable — email: ${SOCIAL_LINKS.emailAddress}`,
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#040711] py-28 sm:py-36"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(37, 99, 235, 0.2), transparent 58%), radial-gradient(circle at 50% 80%, rgba(244, 63, 94, 0.08), transparent 50%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-sky-400">
          06 — LET&apos;S CONNECT
        </p>

        <h2 className="mt-4 font-display text-6xl leading-[0.94] tracking-wider text-white sm:text-7xl md:text-8xl">
          Have an idea?
          <br />
          <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Let&apos;s build it.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Open to AI/ML engineering internships, full-stack collaborations, and
          practical software projects. Based in {IDENTITY.location}.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={SOCIAL_LINKS.email}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_34px_rgba(37,99,235,0.38)] transition-transform hover:-translate-y-0.5"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Send Me an Email</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-slate-100 backdrop-blur-md transition-colors hover:border-sky-400/50 hover:bg-sky-500/10"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 text-sky-400" aria-hidden="true" />
            )}
            <span>{copied ? "Copied!" : "Copy email"}</span>
          </button>
        </div>

        <p className="mt-4 font-mono-tech text-xs text-sky-300">
          {SOCIAL_LINKS.emailAddress}
        </p>

        <div
          role="status"
          aria-live="polite"
          className="mt-2 min-h-[1.25rem] text-xs text-emerald-300"
        >
          {statusMessage}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {[
            { label: "GitHub", href: SOCIAL_LINKS.github, icon: GitHubIcon },
            { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, icon: LinkedInIcon },
            { label: "LeetCode", href: SOCIAL_LINKS.leetcode, icon: Code2 },
          ].map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
            >
              <Icon className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>{label}</span>
              <ArrowUpRight className="h-3 w-3 text-slate-400" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
