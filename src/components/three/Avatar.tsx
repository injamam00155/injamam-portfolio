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

export function Avatar({ avatarPosRef, glbUrl = null }: AvatarProps) {
  const rootRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const orbRef = useRef<THREE.Group>(null);
  const orbMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const keysRef = useRef<Record<string, boolean>>({});
  const walkPhaseRef = useRef(0);
  const lastStepSignRef = useRef(1);
  const headingRef = useRef(0);
  const targetColorRef = useRef(new THREE.Color("#2563EB"));
  const blinkTimerRef = useRef(3.2);

  const activeStation = usePortfolioStore((s) => s.activeStation);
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
      if (glbUrl) setIsMovingState(moving);
    }

    root.position.set(pos.x, 0, pos.z);
    let diff = headingRef.current - root.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    root.rotation.y += diff * Math.min(1, delta * 9);

    // Subtle natural eye blink
    blinkTimerRef.current -= delta;
    let eyeScaleY = 1;
    if (blinkTimerRef.current <= 0) {
      if (blinkTimerRef.current > -0.14) {
        eyeScaleY = 0.12;
      } else {
        blinkTimerRef.current = 3.0 + Math.random() * 2.2;
      }
    }
    if (leftEyeRef.current) leftEyeRef.current.scale.y = eyeScaleY;
    if (rightEyeRef.current) rightEyeRef.current.scale.y = eyeScaleY;

    // Articulated limb & gesture animation
    if (moving) {
      walkPhaseRef.current += delta * 11;
      const sinP = Math.sin(walkPhaseRef.current);
      const sign = sinP >= 0 ? 1 : -1;
      if (sign !== lastStepSignRef.current) {
        lastStepSignRef.current = sign;
        if (soundEnabled) playFootstep();
      }
      const swing = sinP * 0.52;
      if (leftLegRef.current) leftLegRef.current.rotation.x = swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -swing;
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = -swing * 0.8;
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.06, delta * 6);
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = swing * 0.8;
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.06, delta * 6);
      }
      if (bodyRef.current) {
        bodyRef.current.position.y = Math.abs(sinP) * 0.075;
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.05, delta * 6);
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, delta * 6);
      }
    } else {
      if (leftLegRef.current) leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, delta * 8);
      if (rightLegRef.current) rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, delta * 8);
      if (bodyRef.current) bodyRef.current.position.y = Math.sin(t * 2.2) * 0.024;

      if (activeStation === "hub") {
        // Friendly subtle wave on the Hub
        if (rightArmRef.current) {
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.15, delta * 5);
          rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
            rightArmRef.current.rotation.z,
            -2.45 + Math.sin(t * 5.2) * 0.28,
            delta * 5
          );
        }
        if (leftArmRef.current) {
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0.05, delta * 5);
          leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.1, delta * 5);
        }
      } else if (activeStation === "teaching") {
        if (rightArmRef.current) {
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
            rightArmRef.current.rotation.x,
            -0.95 + Math.sin(t * 3.1) * 0.16,
            delta * 6
          );
          rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.18, delta * 6);
        }
        if (leftArmRef.current) {
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.22, delta * 6);
          leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.08, delta * 6);
        }
      } else if (activeStation === "fde" || activeStation === "foundry") {
        if (leftArmRef.current) {
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
            leftArmRef.current.rotation.x,
            -0.68 + Math.sin(t * 9.5) * 0.08,
            delta * 8
          );
          leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.08, delta * 6);
        }
        if (rightArmRef.current) {
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
            rightArmRef.current.rotation.x,
            -0.68 + Math.cos(t * 10) * 0.08,
            delta * 8
          );
          rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.08, delta * 6);
        }
      } else {
        if (leftArmRef.current) {
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, Math.sin(t * 1.8) * 0.05, delta * 6);
          leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.09, delta * 6);
        }
        if (rightArmRef.current) {
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -Math.sin(t * 1.8) * 0.05, delta * 6);
          rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.09, delta * 6);
        }
      }

      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(
          headRef.current.rotation.y,
          activeStation === "hub" ? state.pointer.x * 0.35 : Math.sin(t * 0.9) * 0.1,
          delta * 5
        );
        headRef.current.rotation.x = THREE.MathUtils.lerp(
          headRef.current.rotation.x,
          activeStation === "research" ? -0.14 : activeStation === "hub" ? -state.pointer.y * 0.12 : 0,
          delta * 5
        );
      }
    }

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

  const proceduralBody = (
    <group ref={bodyRef}>
        {/* Left Leg + Shoe */}
        <group ref={leftLegRef} position={[-0.12, 0.48, 0]}>
          <mesh position={[0, -0.19, 0]} castShadow>
            <capsuleGeometry args={[0.075, 0.26, 6, 12]} />
            <meshStandardMaterial color="#1e293b" roughness={0.78} />
          </mesh>
          <mesh position={[0, -0.4, 0.04]} castShadow>
            <boxGeometry args={[0.14, 0.09, 0.22]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.44, 0.04]}>
            <boxGeometry args={[0.145, 0.03, 0.23]} />
            <meshStandardMaterial color="#334155" roughness={0.85} />
          </mesh>
        </group>

        {/* Right Leg + Shoe */}
        <group ref={rightLegRef} position={[0.12, 0.48, 0]}>
          <mesh position={[0, -0.19, 0]} castShadow>
            <capsuleGeometry args={[0.075, 0.26, 6, 12]} />
            <meshStandardMaterial color="#1e293b" roughness={0.78} />
          </mesh>
          <mesh position={[0, -0.4, 0.04]} castShadow>
            <boxGeometry args={[0.14, 0.09, 0.22]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.44, 0.04]}>
            <boxGeometry args={[0.145, 0.03, 0.23]} />
            <meshStandardMaterial color="#334155" roughness={0.85} />
          </mesh>
        </group>

        {/* Smart-casual jacket torso */}
        <mesh position={[0, 0.82, 0]} castShadow>
          <capsuleGeometry args={[0.23, 0.34, 8, 16]} />
          <meshStandardMaterial color="#1d4ed8" roughness={0.58} metalness={0.06} />
        </mesh>

        {/* Collar + crisp shirt front */}
        <mesh position={[0, 0.9, 0.19]}>
          <boxGeometry args={[0.13, 0.28, 0.08]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.68} />
        </mesh>
        <mesh position={[0, 1.08, 0]}>
          <torusGeometry args={[0.14, 0.045, 8, 18]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.6} />
        </mesh>

        {/* Minimalist laptop backpack */}
        <mesh position={[0, 0.84, -0.22]} castShadow>
          <boxGeometry args={[0.32, 0.4, 0.14]} />
          <meshStandardMaterial color="#0f172a" roughness={0.72} metalness={0.18} />
        </mesh>
        <mesh position={[0, 0.86, -0.295]}>
          <boxGeometry args={[0.22, 0.06, 0.02]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.6} />
        </mesh>

        {/* Left Arm + Cuff + Hand */}
        <group ref={leftArmRef} position={[-0.29, 0.98, 0]}>
          <mesh position={[-0.02, -0.18, 0]} castShadow>
            <capsuleGeometry args={[0.064, 0.24, 6, 12]} />
            <meshStandardMaterial color="#2563eb" roughness={0.6} />
          </mesh>
          <mesh position={[-0.02, -0.34, 0]} castShadow>
            <sphereGeometry args={[0.058, 14, 12]} />
            <meshStandardMaterial color="#eab38c" roughness={0.65} />
          </mesh>
        </group>

        {/* Right Arm + Cuff + Hand */}
        <group ref={rightArmRef} position={[0.29, 0.98, 0]}>
          <mesh position={[0.02, -0.18, 0]} castShadow>
            <capsuleGeometry args={[0.064, 0.24, 6, 12]} />
            <meshStandardMaterial color="#2563eb" roughness={0.6} />
          </mesh>
          <mesh position={[0.02, -0.34, 0]} castShadow>
            <sphereGeometry args={[0.058, 14, 12]} />
            <meshStandardMaterial color="#eab38c" roughness={0.65} />
          </mesh>
        </group>

        {/* Expressive Head */}
        <group ref={headRef} position={[0, 1.35, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.245, 24, 20]} />
            <meshStandardMaterial color="#eab38c" roughness={0.66} />
          </mesh>
          {/* Ears */}
          <mesh position={[-0.24, -0.01, -0.01]}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshStandardMaterial color="#e0a37b" roughness={0.7} />
          </mesh>
          <mesh position={[0.24, -0.01, -0.01]}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshStandardMaterial color="#e0a37b" roughness={0.7} />
          </mesh>

          {/* Hair cap + sculpted front tuft */}
          <mesh position={[0, 0.085, -0.02]} castShadow>
            <sphereGeometry args={[0.252, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
            <meshStandardMaterial color="#18181b" roughness={0.82} />
          </mesh>
          <mesh position={[0.05, 0.21, 0.14]} rotation={[0.45, 0.2, -0.25]} castShadow>
            <boxGeometry args={[0.2, 0.075, 0.11]} />
            <meshStandardMaterial color="#18181b" roughness={0.82} />
          </mesh>

          {/* Blinking eyes */}
          <mesh ref={leftEyeRef} position={[-0.085, 0.015, 0.222]}>
            <sphereGeometry args={[0.022, 10, 10]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} />
          </mesh>
          <mesh ref={rightEyeRef} position={[0.085, 0.015, 0.222]}>
            <sphereGeometry args={[0.022, 10, 10]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} />
          </mesh>

          {/* Eyebrows */}
          <mesh position={[-0.085, 0.072, 0.218]} rotation={[0, 0, 0.08]}>
            <boxGeometry args={[0.07, 0.016, 0.016]} />
            <meshStandardMaterial color="#18181b" />
          </mesh>
          <mesh position={[0.085, 0.072, 0.218]} rotation={[0, 0, -0.08]}>
            <boxGeometry args={[0.07, 0.016, 0.016]} />
            <meshStandardMaterial color="#18181b" />
          </mesh>

          {/* Stylized minimalist glasses */}
          <mesh position={[-0.085, 0.012, 0.228]}>
            <torusGeometry args={[0.054, 0.011, 8, 22]} />
            <meshStandardMaterial color="#0f172a" roughness={0.28} metalness={0.72} />
          </mesh>
          <mesh position={[0.085, 0.012, 0.228]}>
            <torusGeometry args={[0.054, 0.011, 8, 22]} />
            <meshStandardMaterial color="#0f172a" roughness={0.28} metalness={0.72} />
          </mesh>
          <mesh position={[0, 0.012, 0.232]}>
            <boxGeometry args={[0.06, 0.013, 0.013]} />
            <meshStandardMaterial color="#0f172a" roughness={0.28} metalness={0.72} />
          </mesh>
        </group>
      </group>
  );

  return (
    <group ref={rootRef} position={[0, 0, 0.2]}>
      {glbUrl ? (
        <CustomAvatarModel
          url={glbUrl}
          isMoving={isMovingState}
          isHubWave={activeStation === "hub"}
          fallback={proceduralBody}
        />
      ) : (
        proceduralBody
      )}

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
