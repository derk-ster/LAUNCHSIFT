"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SCENE_COLORS, useSceneStore } from "@/store/scene-store";

export function ScannerCore() {
  const coreScale = useSceneStore((s) => s.animation.coreScale);
  const coreEmissive = useSceneStore((s) => s.animation.coreEmissive);
  const pulseStrength = useSceneStore((s) => s.animation.pulseStrength);
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((_, dt) => {
    if (!meshRef.current) return;
    meshRef.current.scale.setScalar(
      THREE.MathUtils.damp(meshRef.current.scale.x, coreScale, 5, dt)
    );

    if (materialRef.current) {
      const pulse =
        pulseStrength > 0
          ? (Math.sin(performance.now() * 0.004) * 0.5 + 0.5) * pulseStrength * 0.3
          : 0;
      materialRef.current.emissiveIntensity = coreEmissive + pulse;
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[0.55, 0]} />
      <meshStandardMaterial
        ref={materialRef}
        color={SCENE_COLORS.core}
        emissive={SCENE_COLORS.accent}
        emissiveIntensity={coreEmissive}
        roughness={1}
        metalness={0}
        flatShading
      />
    </mesh>
  );
}
