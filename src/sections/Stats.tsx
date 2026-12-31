import { useEffect, useRef, useState } from "react";
import { orderedProjects } from "../data/portfolio";
import { degree, skillCount } from "../data/profile";

const metrics = [
  { label: "Current CGPA", value: degree.cgpa, decimals: 2 },
  { label: "Featured projects", value: orderedProjects.length },
  { label: "Skills & tools", value: skillCount },
  { label: "Expected graduation", value: degree.graduation, fixed: true },
];

export function Stats() {
  const ref = useRef<HTMLDListElement>(null);
  const [progress, setProgress] = useState(1);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.3) return;
        observer.disconnect();
        const start = performance.now();
        function tick(now: number) {
          const fraction = Math.min(1, Math.max(0, (now - start) / 850));
          setProgress(1 - (1 - fraction) ** 3);
          if (fraction < 1) frame = requestAnimationFrame(tick);
        }
        tick(start);
      },
      { threshold: 0.3 },
    );
    observer.observe(ref.current!);
    function stop() {
      observer.disconnect();
      cancelAnimationFrame(frame);
    }
    function finish() {
      stop();
      setProgress(1);
    }
    motion.addEventListener("change", finish);
    return () => {
      stop();
      motion.removeEventListener("change", finish);
    };
  }, []);
  return (
    <dl className="stats" ref={ref} aria-label="At a glance">
      {metrics.map(({ label, value, decimals, fixed }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            <span className="sr-only">{value}</span>
            <span aria-hidden="true">
              {fixed ? value : (value * progress).toFixed(decimals)}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
