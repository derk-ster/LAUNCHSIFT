import { create } from "zustand";

export type ScenePhase =
  | "loose-orbit"
  | "focus-inward"
  | "layer-separation"
  | "risk-momentum"
  | "signal-pulse";

export const SCENE_COLORS = {
  background: "#080a0d",
  accent: "#E5B84B",
  ivory: "#f4f0e8",
  core: "#1a1f28",
  ring: "#d4b35a",
  risk: "#ed6a6a",
  momentum: "#62c98b",
} as const;

export interface SceneAnimationState {
  smoothedProgress: number;
  phase: ScenePhase;
  orbitSpeed: number;
  cameraDistance: number;
  coreScale: number;
  coreEmissive: number;
  ringSpread: number;
  ringTilt: number;
  layerOffset: number;
  riskRingWeight: number;
  momentumRingWeight: number;
  particleIntensity: number;
  pulseStrength: number;
}

export const defaultSceneAnimation: SceneAnimationState = {
  smoothedProgress: 0,
  phase: "loose-orbit",
  orbitSpeed: 0.35,
  cameraDistance: 5.5,
  coreScale: 1,
  coreEmissive: 0,
  ringSpread: 0.3,
  ringTilt: 0.2,
  layerOffset: 0,
  riskRingWeight: 0,
  momentumRingWeight: 0,
  particleIntensity: 0.4,
  pulseStrength: 0,
};

interface SceneStore {
  scrollProgress: number;
  setScrollProgress: (v: number) => void;
  reducedMotion: boolean;
  setReducedMotion: (v: boolean) => void;
  webglFailed: boolean;
  setWebglFailed: (v: boolean) => void;
  animation: SceneAnimationState;
  setAnimation: (partial: Partial<SceneAnimationState>) => void;
}

export const useSceneStore = create<SceneStore>((set) => ({
  scrollProgress: 0,
  setScrollProgress: (v) => set({ scrollProgress: v }),
  reducedMotion: false,
  setReducedMotion: (v) => set({ reducedMotion: v }),
  webglFailed: false,
  setWebglFailed: (v) => set({ webglFailed: v }),
  animation: defaultSceneAnimation,
  setAnimation: (partial) =>
    set((state) => ({ animation: { ...state.animation, ...partial } })),
}));
