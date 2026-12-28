"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { INTERACTIVE_STATIONS, STATION_MAP } from "@/lib/stations";
import { usePortfolioStore } from "@/store/usePortfolioStore";

interface AvatarProps {
  avatarPosRef: React.MutableRefObject<THREE.Vector3>;
}

export function Avatar({ avatarPosRef }: AvatarProps) {
  const rootRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);
  const orbRef = useRef<THREE.Group>(null);
  const orbMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const keysRef = useRef<Record<string, boolean>>({});
  const walkPhaseRef = useRef(0);
  const headingRef = useRef(0);
  const targetColorRef = useRef(new THREE.Color("#2563EB"));

  const activeStation = usePortfolioStore((s) => s.activeStation);
  const exploreMode = usePortfolioStore((s) => s.exploreMode);
  const toggleAiGuide = usePortfolioStore((s) => s.toggleAiGuide);
  const goToStation = usePortfolioStore((s) => s.goToStation);

  useEffect(() => {
    targetColorRef.current.set(STATION_MAP[activeStation].accentColor);
  }, [activeStation]);

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = true;
      if (exploreMode && (e.key === "e" || e.key === "Enter")) {
        // Interact with nearest station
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
        if (bestId) goToStation(bestId, true);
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
  }, [exploreMode, avatarPosRef, goToStation]);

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
        const speed = 3.8;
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

    root.position.set(pos.x, 0, pos.z);
    // Smooth angular wrap-safe rotation
    let diff = headingRef.current - root.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    root.rotation.y += diff * Math.min(1, delta * 9);

    // Limb & body animations
    if (moving) {
      walkPhaseRef.current += delta * 11;
      const swing = Math.sin(walkPhaseRef.current) * 0.55;
      if (leftLegRef.current) leftLegRef.current.rotation.x = swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -swing;
      if (leftArmRef.current) leftArmRef.current.rotation.x = -swing * 0.85;
      if (rightArmRef.current) rightArmRef.current.rotation.x = swing * 0.85;
      if (bodyRef.current) {
        bodyRef.current.position.y = Math.abs(Math.sin(walkPhaseRef.current)) * 0.07;
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.04, delta * 6);
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, delta * 6);
      }
    } else {
      // Zone-specific calm idle gesture
      if (leftLegRef.current) {
        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, delta * 8);
      }
      if (rightLegRef.current) {
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, delta * 8);
      }
      if (bodyRef.current) {
        bodyRef.current.position.y = Math.sin(t * 2.2) * 0.025;
      }

      if (activeStation === "teaching") {
        // Presenting gesture
        if (rightArmRef.current) {
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
            rightArmRef.current.rotation.x,
            -0.85 + Math.sin(t * 3) * 0.14,
            delta * 6
          );
        }
        if (leftArmRef.current) {
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.2, delta * 6);
        }
      } else if (activeStation === "fde" || activeStation === "foundry") {
        // Typing / tinkering hands
        if (leftArmRef.current) {
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
            leftArmRef.current.rotation.x,
            -0.65 + Math.sin(t * 9) * 0.07,
            delta * 8
          );
        }
        if (rightArmRef.current) {
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
            rightArmRef.current.rotation.x,
            -0.65 + Math.cos(t * 9.5) * 0.07,
            delta * 8
          );
        }
      } else {
        // Relaxed stance
        if (leftArmRef.current) {
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
            leftArmRef.current.rotation.x,
            Math.sin(t * 1.8) * 0.06,
            delta * 6
          );
        }
        if (rightArmRef.current) {
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
            rightArmRef.current.rotation.x,
            -Math.sin(t * 1.8) * 0.06,
            delta * 6
          );
        }
      }

      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(
          headRef.current.rotation.y,
          activeStation === "hub" ? state.pointer.x * 0.35 : Math.sin(t * 0.9) * 0.08,
          delta * 5
        );
        headRef.current.rotation.x = THREE.MathUtils.lerp(
          headRef.current.rotation.x,
          activeStation === "research" ? -0.15 : activeStation === "hub" ? -state.pointer.y * 0.14 : 0,
          delta * 5
        );
      }
    }

    // Orbiting AI companion orb
    if (orbRef.current) {
      orbRef.current.position.set(
        0.58 + Math.cos(t * 1.5) * 0.12,
        1.56 + Math.sin(t * 2.4) * 0.1,
        Math.sin(t * 1.5) * 0.16
      );
      orbRef.current.rotation.y = t * 1.1;
    }
    if (orbMatRef.current) {
      orbMatRef.current.color.lerp(targetColorRef.current, delta * 4);
      orbMatRef.current.emissive.lerp(targetColorRef.current, delta * 4);
    }
  });

  return (
    <group ref={rootRef} position={[0, 0, 0.2]}>
      <group ref={bodyRef}>
        {/* Legs */}
        <mesh ref={leftLegRef} position={[-0.12, 0.28, 0]} castShadow>
          <capsuleGeometry args={[0.075, 0.32, 6, 12]} />
          <meshStandardMaterial color="#1e293b" roughness={0.75} />
        </mesh>
        <mesh ref={rightLegRef} position={[0.12, 0.28, 0]} castShadow>
          <capsuleGeometry args={[0.075, 0.32, 6, 12]} />
          <meshStandardMaterial color="#1e293b" roughness={0.75} />
        </mesh>

        {/* Smart-casual jacket torso */}
        <mesh position={[0, 0.78, 0]} castShadow>
          <capsuleGeometry args={[0.23, 0.34, 8, 16]} />
          <meshStandardMaterial color="#1d4ed8" roughness={0.62} metalness={0.05} />
        </mesh>

        {/* Inner shirt lapel accent */}
        <mesh position={[0, 0.88, 0.19]}>
          <boxGeometry args={[0.14, 0.26, 0.08]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.7} />
        </mesh>

        {/* Arms */}
        <mesh ref={leftArmRef} position={[-0.31, 0.78, 0]} castShadow>
          <capsuleGeometry args={[0.068, 0.3, 6, 12]} />
          <meshStandardMaterial color="#2563eb" roughness={0.65} />
        </mesh>
        <mesh ref={rightArmRef} position={[0.31, 0.78, 0]} castShadow>
          <capsuleGeometry args={[0.068, 0.3, 6, 12]} />
          <meshStandardMaterial color="#2563eb" roughness={0.65} />
        </mesh>

        {/* Head */}
        <group ref={headRef} position={[0, 1.32, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.24, 24, 20]} />
            <meshStandardMaterial color="#eab38c" roughness={0.68} />
          </mesh>

          {/* Hair cap */}
          <mesh position={[0, 0.09, -0.025]} castShadow>
            <sphereGeometry args={[0.246, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
            <meshStandardMaterial color="#18181b" roughness={0.85} />
          </mesh>

          {/* Stylized minimalist glasses */}
          <mesh position={[-0.085, 0.01, 0.215]}>
            <torusGeometry args={[0.052, 0.011, 8, 20]} />
            <meshStandardMaterial color="#111827" roughness={0.3} metalness={0.6} />
          </mesh>
          <mesh position={[0.085, 0.01, 0.215]}>
            <torusGeometry args={[0.052, 0.011, 8, 20]} />
            <meshStandardMaterial color="#111827" roughness={0.3} metalness={0.6} />
          </mesh>
          <mesh position={[0, 0.01, 0.22]}>
            <boxGeometry args={[0.06, 0.014, 0.014]} />
            <meshStandardMaterial color="#111827" roughness={0.3} metalness={0.6} />
          </mesh>
        </group>
      </group>

      {/* Clickable floating AI Companion Orb */}
      <group
        ref={orbRef}
        position={[0.58, 1.56, 0]}
        onClick={(e) => {
          e.stopPropagation();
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
          <icosahedronGeometry args={[0.13, 1]} />
          <meshStandardMaterial
            ref={orbMatRef}
            color="#2563EB"
            emissive="#2563EB"
            emissiveIntensity={1.25}
            roughness={0.2}
            metalness={0.4}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.6, 0, 0]}>
          <torusGeometry args={[0.2, 0.014, 8, 32]} />
          <meshStandardMaterial
            color="#e2e8f0"
            emissive="#93c5fd"
            emissiveIntensity={0.65}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      </group>
    </group>
  );
}
