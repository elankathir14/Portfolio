export function WebGLFallback({ reason = "standard" }: { reason?: "reduced" | "fallback" | "standard" }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
      data-webgl-fallback={reason}
    >
      {/* Ambient radial lighting backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 68% 42%, rgba(56, 189, 248, 0.16), transparent 46%), radial-gradient(circle at 26% 78%, rgba(244, 63, 94, 0.12), transparent 48%), radial-gradient(circle at 50% 50%, rgba(13, 28, 62, 0.55), #040711 82%)",
        }}
      />

      {/* Perspective wireframe oceanic horizon */}
      <svg
        viewBox="0 0 1200 720"
        className="absolute inset-x-0 bottom-0 h-[62%] w-full opacity-40"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="oceanWireGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {Array.from({ length: 14 }, (_, i) => {
          const y = 180 + i * 36;
          return (
            <path
              key={i}
              d={`M -40 ${y} Q 300 ${y - 45} 600 ${y} T 1240 ${y}`}
              fill="none"
              stroke="url(#oceanWireGrad)"
              strokeWidth={i % 3 === 0 ? "1.4" : "0.8"}
            />
          );
        })}
      </svg>

      {/* Luminous vector orbital core */}
      <div className="absolute right-[8%] top-[20%] hidden h-80 w-80 items-center justify-center md:flex">
        <div className="absolute inset-0 rounded-full border border-sky-400/20 shadow-[0_0_80px_rgba(56,189,248,0.16)]" />
        <div className="absolute inset-6 rotate-45 rounded-full border border-blue-500/25" />
        <div className="absolute inset-12 rounded-full border border-rose-500/25" />
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-sky-300/35 bg-sky-950/55 shadow-[0_0_40px_rgba(56,189,248,0.3)] backdrop-blur-md">
          <span className="font-display text-3xl tracking-wider text-sky-300">
            EK
          </span>
        </div>
      </div>
    </div>
  );
}
