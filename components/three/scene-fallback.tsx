"use client";

import { cn } from "@/lib/utils/cn";
import { SCENE_COLORS } from "@/store/scene-store";
import { useSceneStore } from "@/store/scene-store";

interface SceneFallbackProps {
  className?: string;
}

export function SceneFallback({ className }: SceneFallbackProps) {
  const progress = useSceneStore((s) => s.scrollProgress);
  const spread = 0.3 + progress * 0.55;
  const coreScale = 1 + progress * 0.12;
  const pulseOpacity = progress > 0.88 ? 0.35 + (progress - 0.88) * 2 : 0.12;

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden",
        className
      )}
      style={{ background: SCENE_COLORS.background }}
      aria-hidden="true"
      role="presentation"
    >
      <svg
        viewBox="0 0 400 400"
        className="h-full w-full max-h-[min(80vh,640px)] max-w-[min(90vw,640px)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={SCENE_COLORS.accent} stopOpacity={pulseOpacity} />
            <stop offset="100%" stopColor={SCENE_COLORS.background} stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="200" cy="200" r="160" fill="url(#core-glow)" />

        <ellipse
          cx="200"
          cy="200"
          rx={120 + spread * 40}
          ry={72 + spread * 18}
          fill="none"
          stroke={SCENE_COLORS.ring}
          strokeWidth="1"
          strokeOpacity="0.35"
          className="scene-fallback-orbit"
        />
        <ellipse
          cx="200"
          cy="200"
          rx={95 + spread * 28}
          ry={58 + spread * 14}
          fill="none"
          stroke={SCENE_COLORS.accent}
          strokeWidth="1.2"
          strokeOpacity="0.5"
          className="scene-fallback-orbit scene-fallback-orbit--delay"
        />
        <ellipse
          cx="200"
          cy="200"
          rx={68 + spread * 16}
          ry={42 + spread * 10}
          fill="none"
          stroke={SCENE_COLORS.ivory}
          strokeWidth="0.8"
          strokeOpacity="0.25"
          className="scene-fallback-orbit scene-fallback-orbit--delay-2"
        />

        <polygon
          points="200,168 224,186 216,214 184,214 176,186"
          fill={SCENE_COLORS.core}
          stroke={SCENE_COLORS.accent}
          strokeWidth="1"
          strokeOpacity="0.4"
          transform={`translate(200 200) scale(${coreScale}) translate(-200 -200)`}
        />

        {progress > 0.68 && (
          <>
            <circle
              cx="200"
              cy="200"
              r={130 + spread * 20}
              fill="none"
              stroke={SCENE_COLORS.risk}
              strokeWidth="0.8"
              strokeOpacity={(progress - 0.68) * 2.5}
              strokeDasharray="4 12"
            />
            <circle
              cx="200"
              cy="200"
              r={148 + spread * 24}
              fill="none"
              stroke={SCENE_COLORS.momentum}
              strokeWidth="0.8"
              strokeOpacity={(progress - 0.68) * 2}
              strokeDasharray="2 10"
            />
          </>
        )}
      </svg>

      <style>{`
        .scene-fallback-orbit {
          transform-origin: 200px 200px;
          animation: fallback-spin 48s linear infinite;
        }
        .scene-fallback-orbit--delay {
          animation-duration: 36s;
          animation-direction: reverse;
        }
        .scene-fallback-orbit--delay-2 {
          animation-duration: 28s;
        }
        @keyframes fallback-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .scene-fallback-orbit { animation: none; }
        }
      `}</style>
    </div>
  );
}
