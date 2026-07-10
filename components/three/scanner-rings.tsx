"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SCENE_COLORS, useSceneStore } from "@/store/scene-store";

const RING_CONFIG = [
  { baseRadius: 1.05, tube: 0.008, speed: 0.35, role: "inner" as const },
  { baseRadius: 1.35, tube: 0.006, speed: -0.25, role: "mid" as const },
  { baseRadius: 1.7, tube: 0.005, speed: 0.18, role: "outer" as const },
  { baseRadius: 2.05, tube: 0.004, speed: -0.12, role: "risk" as const },
  { baseRadius: 2.4, tube: 0.004, speed: 0.1, role: "momentum" as const },
];

function ringColor(
  role: (typeof RING_CONFIG)[number]["role"],
  riskWeight: number,
  momentumWeight: number
) {
  const base = new THREE.Color(SCENE_COLORS.ring);
  if (role === "risk") {
    return base.clone().lerp(new THREE.Color(SCENE_COLORS.risk), riskWeight * 0.65);
  }
  if (role === "momentum") {
    return base.clone().lerp(new THREE.Color(SCENE_COLORS.momentum), momentumWeight * 0.55);
  }
  if (role === "mid") {
    return base.clone().lerp(new THREE.Color(SCENE_COLORS.accent), 0.35);
  }
  return base;
}

function ScannerRing({
  baseRadius,
  tube,
  speed,
  role,
}: (typeof RING_CONFIG)[number]) {
  const ringSpread = useSceneStore((s) => s.animation.ringSpread);
  const layerOffset = useSceneStore((s) => s.animation.layerOffset);
  const riskWeight = useSceneStore((s) => s.animation.riskRingWeight);
  const momentumWeight = useSceneStore((s) => s.animation.momentumRingWeight);
  const smoothedProgress = useSceneStore((s) => s.animation.smoothedProgress);

  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const layerIndex = RING_CONFIG.findIndex((r) => r.role === role);

  const targetColor = useMemo(
    () => ringColor(role, riskWeight, momentumWeight),
    [role, riskWeight, momentumWeight]
  );

  useFrame((_, dt) => {
    if (!meshRef.current || !materialRef.current) return;

    const spreadOffset = (layerIndex - 2) * ringSpread * 0.22;
    const radius = baseRadius + spreadOffset;
    const separation = layerOffset * (layerIndex - 2) * 0.18;

    meshRef.current.position.y = THREE.MathUtils.damp(
      meshRef.current.position.y,
      separation,
      4,
      dt
    );
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      Math.PI * 0.5 + smoothedProgress * 0.15,
      1 - Math.exp(-4 * dt)
    );
    meshRef.current.rotation.z += speed * dt * (1 + ringSpread * 0.5);

    const scale = radius / baseRadius;
    meshRef.current.scale.setScalar(
      THREE.MathUtils.damp(meshRef.current.scale.x, scale, 4, dt)
    );

    materialRef.current.color.lerp(targetColor, 1 - Math.exp(-6 * dt));
    materialRef.current.opacity = THREE.MathUtils.lerp(
      materialRef.current.opacity,
      role === "risk" || role === "momentum"
        ? 0.25 + Math.max(riskWeight, momentumWeight) * 0.55
        : 0.45 + ringSpread * 0.2,
      1 - Math.exp(-4 * dt)
    );
  });

  return (
    <mesh ref={meshRef} rotation={[Math.PI * 0.5, 0, 0]}>
      <torusGeometry args={[baseRadius, tube, 6, 48]} />
      <meshStandardMaterial
        ref={materialRef}
        color={SCENE_COLORS.ring}
        emissive={SCENE_COLORS.accent}
        emissiveIntensity={0.15}
        metalness={0.85}
        roughness={0.25}
        transparent
        opacity={0.5}
        flatShading
      />
    </mesh>
  );
}

export function ScannerRings() {
  return (
    <group>
      {RING_CONFIG.map((config) => (
        <ScannerRing key={config.role} {...config} />
      ))}
    </group>
  );
}
