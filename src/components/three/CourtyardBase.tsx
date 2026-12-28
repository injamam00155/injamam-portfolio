"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { INTERACTIVE_STATIONS } from "@/lib/stations";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { playClick } from "@/lib/sound";

function WalkTargetMarker({ target }: { target: [number, number] }) {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ringRef.current) return;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 6) * 0.16;
    ringRef.current.scale.set(pulse, pulse, 1);
  });
  return (
    <mesh
      ref={ringRef}
      position={[target[0], 0.045, target[1]]}
      rotation-x={-Math.PI / 2}
    >
      <ringGeometry args={[0.24, 0.34, 32]} />
      <meshStandardMaterial
        color="#38bdf8"
        emissive="#0ea5e9"
        emissiveIntensity={1.6}
        transparent
        opacity={0.85}
        toneMapped={false}
      />
    </mesh>
  );
}

export function CourtyardBase() {
  const isDarkMood = usePortfolioStore((s) =>
    ["research", "foundry", "deployments"].includes(s.activeStation)
  );
  const walkTarget = usePortfolioStore((s) => s.walkTarget);
  const setWalkTarget = usePortfolioStore((s) => s.setWalkTarget);
  const dismissHero = usePortfolioStore((s) => s.dismissHero);
  const closeDrawer = usePortfolioStore((s) => s.closeDrawer);
  const soundEnabled = usePortfolioStore((s) => s.soundEnabled);

  const handleFloorClick = (e: ThreeEvent<MouseEvent>) => {
    // Ignore OrbitControls drag releases
    if (e.delta > 6) return;
    e.stopPropagation();
    let x = e.point.x;
    let z = e.point.z;
    const r = Math.hypot(x, z);
    if (r > 6.85) {
      x = (x / r) * 6.85;
      z = (z / r) * 6.85;
    }
    if (soundEnabled) playClick();
    dismissHero();
    closeDrawer();
    setWalkTarget([x, z]);
  };

  const walkways = useMemo(() => {
    return INTERACTIVE_STATIONS.map((st) => {
      const target = new THREE.Vector3(...st.position);
      const len = target.length() - 0.6;
      const angle = Math.atan2(target.x, target.z);
      const mid = target.clone().multiplyScalar(0.5);
      return {
        id: st.id,
        position: [mid.x, 0.012, mid.z] as [number, number, number],
        rotation: [0, angle, 0] as [number, number, number],
        length: Math.max(len, 1),
        accent: st.accentColor,
      };
    });
  }, []);

  const stoneColor = isDarkMood ? "#273145" : "#dce3ec";
  const rimColor = isDarkMood ? "#1a2232" : "#bfc9d6";
  const hubRingColor = isDarkMood ? "#384660" : "#cdd6e2";
  const pathColor = isDarkMood ? "#323f57" : "#edf2f7";

  return (
    <group>
      {/* Main architectural octagonal plinth (supports mobile/desktop tap-to-walk) */}
      <mesh
        position={[0, -0.35, 0]}
        receiveShadow
        castShadow
        onClick={handleFloorClick}
      >
        <cylinderGeometry args={[8.1, 8.5, 0.7, 16]} />
        <meshStandardMaterial color={stoneColor} roughness={0.86} metalness={0.05} />
      </mesh>

      {walkTarget && <WalkTargetMarker target={walkTarget} />}

      <mesh position={[0, -0.95, 0]} receiveShadow>
        <cylinderGeometry args={[7.4, 5.8, 0.52, 16]} />
        <meshStandardMaterial color={rimColor} roughness={0.88} metalness={0.08} />
      </mesh>

      <mesh position={[0, 0.015, 0]} rotation-x={-Math.PI / 2} receiveShadow>
        <ringGeometry args={[7.55, 7.66, 64]} />
        <meshStandardMaterial
          color={isDarkMood ? "#4f5f7d" : "#a8b6c9"}
          roughness={0.7}
          metalness={0.2}
        />
      </mesh>

      <mesh position={[0, 0.03, 0]} receiveShadow>
        <cylinderGeometry args={[1.55, 1.65, 0.06, 32]} />
        <meshStandardMaterial color={hubRingColor} roughness={0.75} metalness={0.12} />
      </mesh>
      <mesh position={[0, 0.065, 0]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[1.18, 1.28, 48]} />
        <meshStandardMaterial
          color="#2563EB"
          emissive="#2563EB"
          emissiveIntensity={isDarkMood ? 0.55 : 0.18}
          roughness={0.4}
        />
      </mesh>

      {walkways.map((w) => (
        <group key={w.id} position={w.position} rotation={w.rotation}>
          <mesh receiveShadow>
            <boxGeometry args={[0.72, 0.025, w.length]} />
            <meshStandardMaterial color={pathColor} roughness={0.82} metalness={0.05} />
          </mesh>
          <mesh position={[0, 0.016, 0]}>
            <boxGeometry args={[0.055, 0.012, w.length - 0.6]} />
            <meshStandardMaterial
              color={w.accent}
              emissive={w.accent}
              emissiveIntensity={isDarkMood ? 0.45 : 0.12}
              roughness={0.45}
            />
          </mesh>
        </group>
      ))}

      <mesh position={[-9.8, -1.6, 5.2]} rotation={[0, 0.4, 0]}>
        <boxGeometry args={[1.4, 0.5, 1.4]} />
        <meshStandardMaterial color={rimColor} roughness={0.85} />
      </mesh>
      <mesh position={[9.9, -1.2, -4.6]} rotation={[0, -0.3, 0]}>
        <boxGeometry args={[1.2, 0.4, 1.6]} />
        <meshStandardMaterial color={rimColor} roughness={0.85} />
      </mesh>
      <mesh position={[0.8, -2.0, -9.8]} rotation={[0, 0.6, 0]}>
        <boxGeometry args={[1.8, 0.36, 1.1]} />
        <meshStandardMaterial color={rimColor} roughness={0.85} />
      </mesh>
      <mesh position={[-8.6, -1.3, -6.2]} rotation={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.65, 0.72, 0.42, 6]} />
        <meshStandardMaterial color={rimColor} roughness={0.85} />
      </mesh>

      {[
        [-3.2, 0, 6.2],
        [2.8, 0, 6.1],
        [-7.0, 0, 0.4],
        [1.1, 0, -6.9],
      ].map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.36, 0.3, 0.32, 8]} />
            <meshStandardMaterial
              color={isDarkMood ? "#394459" : "#d0d8e3"}
              roughness={0.85}
            />
          </mesh>
          <mesh position={[0, 0.52, 0]} castShadow>
            <dodecahedronGeometry args={[0.34, 0]} />
            <meshStandardMaterial
              color={isDarkMood ? "#2f6b5a" : "#3f7d65"}
              roughness={0.78}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
