import { useEffect, useState } from "react";
import { CHAPTERS, NAV_ITEMS } from "../data/identity";

export interface SectionTrackingState {
  activeSection: string;
  scrollProgress: number;
  chapterProgress: Record<string, number>;
}

export function useActiveSection(): SectionTrackingState {
  const [state, setState] = useState<SectionTrackingState>(() => ({
    activeSection: "home",
    scrollProgress: 0,
    chapterProgress: Object.fromEntries(CHAPTERS.map((c) => [c.id, 0])),
  }));

  useEffect(() => {
    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const overall =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      const anchorY = scrollY + window.innerHeight * 0.35;
      let current = "home";

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.offsetTop <= anchorY) {
          current = item.id;
        }
      }

      const chapterProgress: Record<string, number> = {};
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (!el) {
          chapterProgress[ch.id] = 0;
          continue;
        }
        const top = el.offsetTop - window.innerHeight * 0.65;
        const span = Math.max(el.offsetHeight, 320);
        const pct = Math.round(
          Math.min(100, Math.max(0, ((scrollY - top) / span) * 100)),
        );
        chapterProgress[ch.id] = pct;
      }

      setState({
        activeSection: current,
        scrollProgress: overall,
        chapterProgress,
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return state;
}
