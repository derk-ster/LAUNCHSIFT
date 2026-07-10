"use client";

import dynamic from "next/dynamic";
import { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { cn } from "@/lib/utils/cn";
import { SCENE_COLORS, useSceneStore } from "@/store/scene-store";
import { SceneController } from "./scene-controller";
import { ScannerCore } from "./scanner-core";
import { ScannerRings } from "./scanner-rings";
import { SceneFallback } from "./scene-fallback";
import { SignalParticles } from "./signal-particles";

interface LaunchSceneProps {
  className?: string;
}

interface LaunchSceneCanvasProps {
  visible: boolean;
  className?: string;
}

class WebGLErrorBoundary extends Component<
  { onError: () => void; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function SceneContent() {
  return (
    <>
      <color attach="background" args={[SCENE_COLORS.background]} />
      <ambientLight intensity={0.45} color={SCENE_COLORS.ivory} />
      <pointLight position={[2, 3, 4]} intensity={0.6} color={SCENE_COLORS.accent} />
      <pointLight position={[-3, -2, 2]} intensity={0.25} color={SCENE_COLORS.ivory} />

      <SceneController>
        <ScannerCore />
        <ScannerRings />
        <SignalParticles />
      </SceneController>
    </>
  );
}

export function LaunchSceneCanvas({ visible, className }: LaunchSceneCanvasProps) {
  const setWebglFailed = useSceneStore((s) => s.setWebglFailed);
  const dpr =
    typeof window === "undefined"
      ? 1
      : window.matchMedia("(max-width: 768px)").matches
        ? 1
        : Math.min(window.devicePixelRatio, 1.5);

  return (
    <div className={cn("h-full w-full", className)}>
      <WebGLErrorBoundary onError={() => setWebglFailed(true)}>
        <Canvas
          dpr={dpr}
          frameloop={visible ? "always" : "never"}
          camera={{ position: [0, 0, 5.5], fov: 42, near: 0.1, far: 100 }}
          gl={{
            alpha: false,
            antialias: true,
            powerPreference: "high-performance",
            failIfMajorPerformanceCaveat: false,
          }}
          onCreated={({ gl }) => {
            gl.setClearColor(SCENE_COLORS.background);
            const canvas = gl.domElement;
            const loseContext = () => setWebglFailed(true);
            canvas.addEventListener("webglcontextlost", loseContext);
          }}
          style={{ background: SCENE_COLORS.background }}
        >
          <SceneContent />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}

const LaunchSceneCanvasLazy = dynamic(
  () =>
    import("./launch-scene").then((mod) => ({
      default: mod.LaunchSceneCanvas,
    })),
  {
    ssr: false,
    loading: () => <SceneFallback />,
  }
);

export function LaunchScene({ className }: LaunchSceneProps) {
  const reducedMotion = useSceneStore((s) => s.reducedMotion);
  const webglFailed = useSceneStore((s) => s.webglFailed);
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05, rootMargin: "50px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  if (reducedMotion || webglFailed) {
    return <SceneFallback className={className} />;
  }

  return (
    <div
      ref={containerRef}
      className={cn("relative h-full w-full", className)}
      aria-hidden="true"
      role="presentation"
    >
      <Suspense fallback={<SceneFallback className="absolute inset-0" />}>
        <LaunchSceneCanvasLazy visible={visible} className="absolute inset-0" />
      </Suspense>
    </div>
  );
}
