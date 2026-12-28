"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Sparkles, Stars } from "@react-three/drei";
import { usePortfolioStore } from "@/store/usePortfolioStore";

export function Atmosphere() {
  const starsGroupRef = useRef<THREE.Group>(null);
  const isDarkMood = usePortfolioStore((s) =>
    ["research", "foundry", "deployments"].includes(s.activeStation)
  );

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (!starsGroupRef.current) return;
    // Gently scale/reveal the twilight starfield when entering dark stations
    const targetScale = isDarkMood ? 1 : 0.01;
    const s = THREE.MathUtils.lerp(starsGroupRef.current.scale.x, targetScale, Math.min(1, delta * 2.5));
    starsGroupRef.current.scale.setScalar(s);
    starsGroupRef.current.visible = s > 0.05;
    if (starsGroupRef.current.visible) {
      starsGroupRef.current.rotation.y += delta * 0.012;
    }
  });

  return (
    <>
      <group ref={starsGroupRef} visible={false} scale={[0.01, 0.01, 0.01]}>
        <Stars
          radius={44}
          depth={30}
          count={1300}
          factor={2.5}
          saturation={0.25}
          fade
          speed={0.45}
        />
      </group>

      {/* Subtle ambient motes anchored to Research and AI Foundry */}
      <Sparkles
        position={[-5.7, 1.8, -2.5]}
        count={20}
        scale={[3.2, 2.2, 2.6]}
        size={1.8}
        speed={0.25}
        opacity={0.55}
        color="#818cf8"
      />
      <Sparkles
        position={[3.6, 1.7, -5.1]}
        count={22}
        scale={[2.6, 2.0, 2.6]}
        size={2.0}
        speed={0.35}
        opacity={0.6}
        color="#fbbf24"
      />
    </>
  );
}
