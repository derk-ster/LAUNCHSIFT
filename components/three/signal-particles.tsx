"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { isTouchDevice } from "@/lib/utils/accessibility";
import { SCENE_COLORS, useSceneStore } from "@/store/scene-store";

function pseudoRandom(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function createParticlePositions(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = pseudoRandom(i * 3.17) * Math.PI * 2;
    const phi = Math.acos(2 * pseudoRandom(i * 5.43) - 1);
    const r = radius * (0.6 + pseudoRandom(i * 7.91) * 0.5);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  return positions;
}

export function SignalParticles() {
  const count = useMemo(() => (isTouchDevice() ? 12 : 36), []);
  const particleIntensity = useSceneStore((s) => s.animation.particleIntensity);
  const pulseStrength = useSceneStore((s) => s.animation.pulseStrength);
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);

  const positions = useMemo(
    () => createParticlePositions(count, 2.8),
    [count]
  );

  const offsets = useMemo(() => {
    const arr = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      arr[i] = pseudoRandom(i * 11.13) * Math.PI * 2;
    }
    return arr;
  }, [count]);

  useFrame((state, dt) => {
    if (!pointsRef.current) return;

    const pos = pointsRef.current.geometry.attributes.position;
    const arr = pos.array as Float32Array;
    const time = state.clock.elapsedTime;
    const speed = 0.25 + particleIntensity * 0.6;

    for (let i = 0; i < count; i++) {
      const offset = offsets[i];
      const baseR = 2.2 + (i % 5) * 0.12;
      const angle = time * speed + offset;
      const wobble = Math.sin(time * 1.5 + offset) * 0.15;
      const r = baseR + wobble + pulseStrength * 0.25;

      arr[i * 3] = Math.cos(angle) * r;
      arr[i * 3 + 1] = Math.sin(angle * 0.7 + offset) * 0.35;
      arr[i * 3 + 2] = Math.sin(angle) * r;
    }

    pos.needsUpdate = true;
    pointsRef.current.rotation.y += dt * 0.08 * (1 + particleIntensity);

    if (materialRef.current) {
      materialRef.current.opacity = THREE.MathUtils.lerp(
        materialRef.current.opacity,
        0.35 + particleIntensity * 0.45 + pulseStrength * 0.2,
        1 - Math.exp(-4 * dt)
      );
      materialRef.current.size = THREE.MathUtils.lerp(
        materialRef.current.size,
        0.025 + pulseStrength * 0.015,
        1 - Math.exp(-4 * dt)
      );
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        color={SCENE_COLORS.ivory}
        size={0.028}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
      />
    </points>
  );
}
