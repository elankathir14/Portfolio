import { Component, type ReactNode, useEffect, useRef, useState, type MutableRefObject } from "react";
import { Canvas } from "@react-three/fiber";
import { HeroScene } from "./HeroScene";
import { WebGLFallback } from "./WebGLFallback";

interface BoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export interface HeroCanvasProps {
  scrollProgressRef: MutableRefObject<number>;
  reducedMotion: boolean;
  webglSupported: boolean;
}

export default function HeroCanvas({
  scrollProgressRef,
  reducedMotion,
  webglSupported,
}: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [isCompact, setIsCompact] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 1024 : false,
  );
  const [pageVisible, setPageVisible] = useState<boolean>(() =>
    typeof document !== "undefined" ? !document.hidden : true,
  );

  useEffect(() => {
    const onResize = () => setIsCompact(window.innerWidth < 1024);
    const onVis = () => setPageVisible(!document.hidden);
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    const el = containerRef.current;
    let observer: IntersectionObserver | undefined;
    if (el && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.05 },
      );
      observer.observe(el);
    }

    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      observer?.disconnect();
    };
  }, []);

  if (!webglSupported) {
    return <WebGLFallback reason="fallback" />;
  }

  if (reducedMotion) {
    return <WebGLFallback reason="reduced" />;
  }

  return (
    <WebGLErrorBoundary fallback={<WebGLFallback reason="fallback" />}>
      <div
        ref={containerRef}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.2, 6.4], fov: 44, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          frameloop={pageVisible && inView ? "always" : "never"}
          style={{ width: "100%", height: "100%", display: "block" }}
        >
          <HeroScene
            scrollProgressRef={scrollProgressRef}
            reducedMotion={reducedMotion}
            isCompact={isCompact}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
