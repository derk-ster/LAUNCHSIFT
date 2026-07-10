"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  useSceneStore,
  type SceneAnimationState,
  type ScenePhase,
} from "@/store/scene-store";

const DAMP_LAMBDA = 4;

function damp(current: number, target: number, dt: number) {
  return THREE.MathUtils.damp(current, target, DAMP_LAMBDA, dt);
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

function segmentT(progress: number, start: number, end: number) {
  if (progress <= start) return 0;
  if (progress >= end) return 1;
  return (progress - start) / (end - start);
}

function getPhase(progress: number): ScenePhase {
  if (progress < 0.22) return "loose-orbit";
  if (progress < 0.45) return "focus-inward";
  if (progress < 0.68) return "layer-separation";
  if (progress < 0.88) return "risk-momentum";
  return "signal-pulse";
}

function computeTargetState(progress: number): SceneAnimationState {
  const phase = getPhase(progress);
  const focusT = segmentT(progress, 0.22, 0.45);
  const layerT = segmentT(progress, 0.45, 0.68);
  const riskT = segmentT(progress, 0.68, 0.88);
  const pulseT = segmentT(progress, 0.88, 1);

  const orbitSpeed = lerp(0.35, 0.08, focusT) * (1 - pulseT * 0.4);
  const cameraDistance = lerp(lerp(5.5, 3.6, focusT), 4.1, layerT);
  const coreScale = lerp(1, 1.18, focusT) + pulseT * 0.08;
  const coreEmissive = lerp(0, 0.25, focusT) + pulseT * 0.45;
  const ringSpread = lerp(0.3, 0.12, focusT) + layerT * 0.7;
  const ringTilt = lerp(0.2, 0.35, focusT) + layerT * 0.25;
  const layerOffset = layerT * 0.65;
  const riskRingWeight = riskT * (1 - pulseT * 0.3);
  const momentumRingWeight = clamp01(riskT * 1.1 - 0.15) * (1 - pulseT * 0.2);
  const particleIntensity = lerp(0.4, 0.7, layerT) + pulseT * 0.3;
  const pulseStrength = pulseT;

  return {
    smoothedProgress: progress,
    phase,
    orbitSpeed,
    cameraDistance,
    coreScale,
    coreEmissive,
    ringSpread,
    ringTilt,
    layerOffset,
    riskRingWeight,
    momentumRingWeight,
    particleIntensity,
    pulseStrength,
  };
}

export function SceneController({ children }: { children: React.ReactNode }) {
  const scrollProgress = useSceneStore((s) => s.scrollProgress);
  const animation = useSceneStore((s) => s.animation);
  const setAnimation = useSceneStore((s) => s.setAnimation);
  const orbitRef = useRef<THREE.Group>(null);
  const smoothed = useRef({ ...animation });
  const pulsePhase = useRef(0);

  useFrame((state, dt) => {
    const target = computeTargetState(scrollProgress);
    const current = smoothed.current;

    current.smoothedProgress = damp(current.smoothedProgress, scrollProgress, dt);
    current.orbitSpeed = damp(current.orbitSpeed, target.orbitSpeed, dt);
    current.cameraDistance = damp(current.cameraDistance, target.cameraDistance, dt);
    current.coreScale = damp(current.coreScale, target.coreScale, dt);
    current.coreEmissive = damp(current.coreEmissive, target.coreEmissive, dt);
    current.ringSpread = damp(current.ringSpread, target.ringSpread, dt);
    current.ringTilt = damp(current.ringTilt, target.ringTilt, dt);
    current.layerOffset = damp(current.layerOffset, target.layerOffset, dt);
    current.riskRingWeight = damp(current.riskRingWeight, target.riskRingWeight, dt);
    current.momentumRingWeight = damp(
      current.momentumRingWeight,
      target.momentumRingWeight,
      dt
    );
    current.particleIntensity = damp(
      current.particleIntensity,
      target.particleIntensity,
      dt
    );
    current.pulseStrength = damp(current.pulseStrength, target.pulseStrength, dt);
    current.phase = target.phase;

    pulsePhase.current += dt * (1 + current.pulseStrength * 3);
    if (current.pulseStrength > 0.01) {
      const pulse = Math.sin(pulsePhase.current * 4) * 0.5 + 0.5;
      current.coreEmissive += pulse * current.pulseStrength * 0.35;
    }

    setAnimation({ ...current });

    if (orbitRef.current) {
      orbitRef.current.rotation.y += current.orbitSpeed * dt;
      orbitRef.current.rotation.x = THREE.MathUtils.lerp(
        orbitRef.current.rotation.x,
        current.ringTilt * 0.4,
        1 - Math.exp(-DAMP_LAMBDA * dt)
      );
    }

    const cam = state.camera;
    cam.position.z = damp(cam.position.z, current.cameraDistance, dt);
    cam.position.y = damp(cam.position.y, current.layerOffset * 0.35, dt);
    cam.lookAt(0, 0, 0);
  });

  return <group ref={orbitRef}>{children}</group>;
}
