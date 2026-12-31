import { useEffect, useRef } from "react";

// Rotate a tilted, rippling torus in perspective. No WebGL dependency.
export function Orbit() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current!;
    const context = element.getContext("2d");
    if (!context) return;
    const ctx = context;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const tau = Math.PI * 2;
    const colors = ["#6beeff", "#5aaaff", "#9786ff", "#cfaaff", "#bbfaff"];
    let frame = 0,
      target = 0,
      tilt = 0;
    function draw(ms: number) {
      const time = motion.matches ? 0 : ms * 0.00035;
      tilt += (target - tilt) * 0.06;
      const size = element.width;
      ctx.clearRect(0, 0, size, size);
      ctx.setTransform(size / 600, 0, 0, size / 600, size / 2, size / 2);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 44; i++) {
        const v = (tau * i) / 44;
        ctx.beginPath();
        ctx.strokeStyle = colors[Math.floor(i / 9)];
        ctx.lineWidth = i % 8 === 0 ? 1.6 : 0.85;
        ctx.globalAlpha = i % 8 === 0 ? 0.78 : 0.35;
        for (let j = 0; j <= 200; j++) {
          const u = (tau * j) / 200;
          const twist = v + u * 3 + time;
          const r = 192 + 31 * Math.cos(twist) + 16 * Math.sin(u * 3 - time);
          const x = r * Math.cos(u);
          const y = r * Math.sin(u);
          const z = 36 * Math.sin(twist) + 45 * Math.cos(u * 2 + time);
          const a = 0.58 + tilt;
          const depth = y * Math.sin(a) + z * Math.cos(a);
          const p = 850 / (850 - depth);
          const h = (y * Math.cos(a) - z * Math.sin(a)) * p;
          ctx.lineTo(0.92 * x * p + 0.39 * h, 0.92 * h - 0.39 * x * p);
        }
        ctx.stroke();
      }
      for (let n = 1; n <= 160; n++) {
        const u = n * 2.4 + time * 0.22,
          r = 135 + ((n * 73) % 155);
        ctx.fillStyle = colors[n % 5];
        ctx.globalAlpha = 0.45 + 0.35 * Math.cos(n + time * 3);
        ctx.fillRect(
          r * Math.cos(u),
          r * Math.sin(u),
          (n % 3) + 0.5,
          (n % 3) + 0.5,
        );
      }
      ctx.resetTransform();
      if (!motion.matches) frame = requestAnimationFrame(draw);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      element.width = element.height = Math.min(
        1200,
        Math.round(element.clientWidth * devicePixelRatio),
      );
      draw(performance.now());
    }
    function move(e: PointerEvent) {
      target = (e.clientX / innerWidth - 0.5) * 0.45;
    }
    const observer = new ResizeObserver(refresh);
    observer.observe(element);
    motion.addEventListener("change", refresh);
    window.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", refresh);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return <canvas aria-hidden="true" ref={canvas} />;
}
