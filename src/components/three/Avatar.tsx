"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { INTERACTIVE_STATIONS, STATION_MAP } from "@/lib/stations";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { playClick, playFootstep } from "@/lib/sound";
import { CustomAvatarModel } from "./CustomAvatarModel";

interface AvatarProps {
  avatarPosRef: React.MutableRefObject<THREE.Vector3>;
  glbUrl?: string | null;
}

const DEFAULT_AVATAR_GLB = "/models/injamam-avatar.glb?v=6m";

export function Avatar({ avatarPosRef, glbUrl = DEFAULT_AVATAR_GLB }: AvatarProps) {
  const rootRef = useRef<THREE.Group>(null);
  const orbRef = useRef<THREE.Group>(null);
  const orbMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const keysRef = useRef<Record<string, boolean>>({});
  const walkPhaseRef = useRef(0);
  const lastStepSignRef = useRef(1);
  const headingRef = useRef(0);
  const targetColorRef = useRef(new THREE.Color("#2563EB"));

  const activeStation = usePortfolioStore((s) => s.activeStation);
  const avatarOutfit = usePortfolioStore((s) => s.avatarOutfit);
  const exploreMode = usePortfolioStore((s) => s.exploreMode);
  const soundEnabled = usePortfolioStore((s) => s.soundEnabled);
  const walkTarget = usePortfolioStore((s) => s.walkTarget);
  const setWalkTarget = usePortfolioStore((s) => s.setWalkTarget);
  const toggleAiGuide = usePortfolioStore((s) => s.toggleAiGuide);
  const goToStation = usePortfolioStore((s) => s.goToStation);
  const [isMovingState, setIsMovingState] = useState(false);
  const wasMovingRef = useRef(false);

  useEffect(() => {
    targetColorRef.current.set(STATION_MAP[activeStation].accentColor);
  }, [activeStation]);

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = true;
      if (exploreMode && (e.key === "e" || e.key === "Enter")) {
        let bestId: (typeof INTERACTIVE_STATIONS)[number]["id"] | null = null;
        let bestDist = 2.6;
        for (const st of INTERACTIVE_STATIONS) {
          const d = Math.hypot(
            avatarPosRef.current.x - st.position[0],
            avatarPosRef.current.z - st.position[2]
          );
          if (d < bestDist) {
            bestDist = d;
            bestId = st.id;
          }
        }
        if (bestId) {
          if (soundEnabled) playClick();
          goToStation(bestId, true);
        }
      }
    };
    const onUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, [exploreMode, avatarPosRef, goToStation, soundEnabled]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const root = rootRef.current;
    if (!root) return;

    const pos = avatarPosRef.current;
    let moving = false;

    if (exploreMode) {
      const k = keysRef.current;
      let dx = 0;
      let dz = 0;
      if (k["w"] || k["arrowup"]) dz -= 1;
      if (k["s"] || k["arrowdown"]) dz += 1;
      if (k["a"] || k["arrowleft"]) dx -= 1;
      if (k["d"] || k["arrowright"]) dx += 1;
      if (dx !== 0 || dz !== 0) {
        const len = Math.hypot(dx, dz);
        const speed = 3.9;
        pos.x += (dx / len) * speed * delta;
        pos.z += (dz / len) * speed * delta;
        const r = Math.hypot(pos.x, pos.z);
        if (r > 7.1) {
          pos.x = (pos.x / r) * 7.1;
          pos.z = (pos.z / r) * 7.1;
        }
        headingRef.current = Math.atan2(dx, dz);
        moving = true;
      }
    } else if (walkTarget) {
      const dx = walkTarget[0] - pos.x;
      const dz = walkTarget[1] - pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.12) {
        const step = Math.min(dist, 4.1 * delta);
        pos.x += (dx / dist) * step;
        pos.z += (dz / dist) * step;
        headingRef.current = Math.atan2(dx, dz);
        moving = true;
      } else {
        setWalkTarget(null);
      }
    } else {
      const st = STATION_MAP[activeStation];
      const tx = st.avatarStandPos[0];
      const tz = st.avatarStandPos[2];
      const dx = tx - pos.x;
      const dz = tz - pos.z;
      const dist = Math.hypot(dx, dz);

      if (dist > 0.08) {
        const step = Math.min(dist, 4.4 * delta);
        pos.x += (dx / dist) * step;
        pos.z += (dz / dist) * step;
        headingRef.current = Math.atan2(dx, dz);
        moving = true;
      } else {
        const fx = st.avatarFacePos[0] - pos.x;
        const fz = st.avatarFacePos[2] - pos.z;
        headingRef.current = Math.atan2(fx, fz);
      }
    }

    if (moving !== wasMovingRef.current) {
      wasMovingRef.current = moving;
      setIsMovingState(moving);
    }

    if (moving) {
      walkPhaseRef.current += delta * 11;
      const sign = Math.sin(walkPhaseRef.current) >= 0 ? 1 : -1;
      if (sign !== lastStepSignRef.current) {
        lastStepSignRef.current = sign;
        if (soundEnabled) playFootstep();
      }
    }

    root.position.set(pos.x, 0, pos.z);
    let diff = headingRef.current - root.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    root.rotation.y += diff * Math.min(1, delta * 9);

    // Orbiting blooming AI companion orb
    if (orbRef.current) {
      orbRef.current.position.set(
        0.62 + Math.cos(t * 1.5) * 0.12,
        1.62 + Math.sin(t * 2.4) * 0.1,
        Math.sin(t * 1.5) * 0.16
      );
      orbRef.current.rotation.y = t * 1.25;
      orbRef.current.rotation.x = Math.sin(t * 0.8) * 0.25;
    }
    if (orbMatRef.current) {
      orbMatRef.current.color.lerp(targetColorRef.current, delta * 4);
      orbMatRef.current.emissive.lerp(targetColorRef.current, delta * 4);
    }
  });

  return (
    <group ref={rootRef} position={[0, 0, 0.2]}>
      <CustomAvatarModel
        url={glbUrl || DEFAULT_AVATAR_GLB}
        isMoving={isMovingState}
        activeStation={activeStation}
        outfitMode={avatarOutfit}
      />

      {/* Clickable floating AI Companion Orb (blooms softly via toneMapped={false}) */}
      <group
        ref={orbRef}
        position={[0.62, 1.62, 0]}
        onClick={(e) => {
          e.stopPropagation();
          if (soundEnabled) playClick();
          toggleAiGuide();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <mesh>
          <icosahedronGeometry args={[0.135, 1]} />
          <meshStandardMaterial
            ref={orbMatRef}
            color="#2563EB"
            emissive="#3b82f6"
            emissiveIntensity={1.65}
            roughness={0.18}
            metalness={0.35}
            toneMapped={false}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.6, 0, 0]}>
          <torusGeometry args={[0.21, 0.015, 8, 32]} />
          <meshStandardMaterial
            color="#e2e8f0"
            emissive="#93c5fd"
            emissiveIntensity={1.15}
            roughness={0.2}
            metalness={0.8}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}
