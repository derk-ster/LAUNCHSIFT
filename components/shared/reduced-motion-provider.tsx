"use client";

import { useEffect } from "react";
import { useSceneStore } from "@/store/scene-store";

export function ReducedMotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const setReducedMotion = useSceneStore((s) => s.setReducedMotion);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);

    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [setReducedMotion]);

  return children;
}
