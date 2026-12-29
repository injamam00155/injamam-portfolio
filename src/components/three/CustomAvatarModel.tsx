"use client";

import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js";
import type { StationId } from "@/types/portfolio";
import type { AvatarOutfitMode } from "@/store/usePortfolioStore";
import { STATION_MAP } from "@/lib/stations";

export type ResolvedOutfit = "casual" | "formal" | "builder";

export function resolveAvatarOutfit(
  station: StationId,
  mode: AvatarOutfitMode
): ResolvedOutfit {
  if (mode !== "auto") return mode;
  if (station === "teaching" || station === "credentials") return "formal";
  if (station === "fde" || station === "foundry" || station === "deployments") {
    return "builder";
  }
  return "casual";
}

let cachedToonGradient: THREE.DataTexture | null = null;
function getToonGradientMap(): THREE.DataTexture {
  if (cachedToonGradient) return cachedToonGradient;
  const data = new Uint8Array([
    158, 162, 174, 255,
    208, 210, 218, 255,
    242, 243, 246, 255,
    255, 255, 255, 255,
  ]);
  const tex = new THREE.DataTexture(data, 4, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  cachedToonGradient = tex;
  return tex;
}

function toCelToonMaterial(
  mat: THREE.Material,
  gradientMap: THREE.DataTexture
): THREE.Material {
  if (mat instanceof THREE.MeshToonMaterial) return mat;
  if (mat instanceof THREE.MeshStandardMaterial) {
    return new THREE.MeshToonMaterial({
      name: `${mat.name}_Toon`,
      color: mat.color.clone(),
      map: mat.map ?? null,
      normalMap: mat.normalMap ?? null,
      normalScale: mat.normalScale
        ? mat.normalScale.clone()
        : new THREE.Vector2(0.55, 0.55),
      bumpMap: mat.bumpMap ?? null,
      bumpScale: mat.bumpScale ? mat.bumpScale * 0.6 : 0.004,
      emissive: mat.emissive ? mat.emissive.clone() : new THREE.Color(0x000000),
      emissiveIntensity: mat.emissiveIntensity,
      transparent: mat.transparent,
      opacity: mat.opacity,
      side: mat.side,
      gradientMap,
    });
  }
  return mat;
}

class GlbErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function LoadedGlb({
  url,
  isMoving,
  activeStation,
  outfitMode,
}: {
  url: string;
  isMoving: boolean;
  activeStation: StationId;
  outfitMode: AvatarOutfitMode;
}) {
  const { scene, animations } = useGLTF(url);
  const clone = useMemo(() => {
    const cloned = SkeletonUtils.clone(scene);
    const gradientMap = getToonGradientMap();
    cloned.traverse((obj) => {
      if ("isMesh" in obj && obj.isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map((m) =>
            toCelToonMaterial(m, gradientMap)
          );
        } else if (mesh.material) {
          mesh.material = toCelToonMaterial(mesh.material, gradientMap);
        }
      }
    });
    return cloned;
  }, [scene]);

  const { actions, names } = useAnimations(animations, clone);

  // Refs for outfit-swap transition animation (rising glow ring + snappy scale pop)
  const avatarGroupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ringMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const blinkMeshRef = useRef<THREE.Mesh | null>(null);
  const blinkIdxRef = useRef<number>(-1);
  const blinkTimerRef = useRef<number>(2.8);

  const targetOutfit = resolveAvatarOutfit(activeStation, outfitMode);
  const [displayedOutfit, setDisplayedOutfit] =
    useState<ResolvedOutfit>(targetOutfit);

  // Transition progress: 0 = active start, >= 1 = idle (no transition)
  const swapRef = useRef<{
    progress: number;
    swapped: boolean;
    pending: ResolvedOutfit;
  }>({ progress: 1, swapped: true, pending: targetOutfit });

  // Trigger smooth outfit-swap transition whenever targetOutfit changes
  useEffect(() => {
    if (targetOutfit === swapRef.current.pending && swapRef.current.swapped) {
      return;
    }
    if (targetOutfit === displayedOutfit) return;
    swapRef.current = {
      progress: 0,
      swapped: false,
      pending: targetOutfit,
    };
  }, [targetOutfit, displayedOutfit]);

  // Apply displayed outfit visibility & locate Blink morph target
  useEffect(() => {
    blinkMeshRef.current = null;
    blinkIdxRef.current = -1;

    clone.traverse((obj) => {
      if ("isMesh" in obj && obj.isMesh) {
        const mesh = obj as THREE.Mesh;
        const lower = mesh.name.toLowerCase();
        if (lower.includes("outfit_casual")) {
          mesh.visible = displayedOutfit === "casual";
        } else if (lower.includes("outfit_formal")) {
          mesh.visible = displayedOutfit === "formal";
        } else if (lower.includes("outfit_builder")) {
          mesh.visible = displayedOutfit === "builder";
        }

        if (
          mesh.morphTargetDictionary &&
          mesh.morphTargetInfluences &&
          "Blink" in mesh.morphTargetDictionary
        ) {
          blinkMeshRef.current = mesh;
          blinkIdxRef.current = mesh.morphTargetDictionary["Blink"];
        }
      }
    });
  }, [clone, displayedOutfit]);

  // One-shot greeting wave counter (plays once when arriving at Hub or when clicked, then settles into Idle)
  const [wavePulse, setWavePulse] = useState(1);
  const [isGreetingWave, setIsGreetingWave] = useState(true);
  const prevStationRef = useRef<StationId>(activeStation);

  useEffect(() => {
    if (activeStation === "hub" && prevStationRef.current !== "hub") {
      setIsGreetingWave(true);
      setWavePulse((n) => n + 1);
    } else if (activeStation !== "hub") {
      setIsGreetingWave(false);
    }
    prevStationRef.current = activeStation;
  }, [activeStation]);

  // Automatically settle back into relaxed Idle after one greeting wave (~1.9s)
  useEffect(() => {
    if (!isGreetingWave || isMoving) return;
    const timer = window.setTimeout(() => {
      setIsGreetingWave(false);
    }, 1900);
    return () => window.clearTimeout(timer);
  }, [isGreetingWave, wavePulse, isMoving]);

  // Drive natural Blink morph target + smooth Outfit-Swap transition ring/scale pulse
  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);

    // 1. Natural eye blink
    const mesh = blinkMeshRef.current;
    const idx = blinkIdxRef.current;
    if (mesh && mesh.morphTargetInfluences && idx >= 0) {
      blinkTimerRef.current -= delta;
      let targetBlink = 0;
      if (blinkTimerRef.current <= 0) {
        if (blinkTimerRef.current > -0.14) {
          const t = -blinkTimerRef.current / 0.14;
          targetBlink = Math.sin(t * Math.PI);
        } else {
          blinkTimerRef.current = 2.8 + Math.random() * 2.4;
        }
      }
      mesh.morphTargetInfluences[idx] = targetBlink;
    }

    // 2. Animated outfit-swap transition (rising holographic ring + quick subtle scale & spin)
    const swap = swapRef.current;
    const grp = avatarGroupRef.current;
    const ring = ringRef.current;
    const ringMat = ringMatRef.current;

    if (swap.progress < 1) {
      swap.progress = Math.min(1, swap.progress + delta / 0.44);
      const p = swap.progress;

      // Swap the outfit mesh right as the scan ring crosses the torso midpoint
      if (!swap.swapped && p >= 0.42) {
        swap.swapped = true;
        setDisplayedOutfit(swap.pending);
      }

      if (grp) {
        // Gentle squash-and-pop curve + smooth 360-degree quick spin feel (subtle ±0.16 rad twist)
        const dip = Math.sin(p * Math.PI);
        const overshoot = p > 0.5 ? Math.sin((p - 0.5) * 2 * Math.PI) * 0.035 : 0;
        const s = 1 - dip * 0.075 + overshoot;
        grp.scale.set(s, 1 + dip * 0.045, s);
        grp.rotation.y = Math.sin(p * Math.PI * 2) * 0.24 * (1 - p);
      }

      if (ring && ringMat) {
        ring.visible = true;
        ring.position.y = 0.08 + p * 1.56;
        const rScale = 0.88 + Math.sin(p * Math.PI) * 0.34;
        ring.scale.set(rScale, rScale, 1);
        ringMat.opacity = Math.sin(p * Math.PI) * 0.88;
      }
    } else {
      if (grp) {
        grp.scale.set(1, 1, 1);
        grp.rotation.y = 0;
      }
      if (ring) ring.visible = false;
    }
  });

  // Cross-fade between Walk, one-shot Wave, Explain, Code, and relaxed Idle
  useEffect(() => {
    if (!names.length) return;
    const findClip = (re: RegExp) => names.find((n) => re.test(n));
    const walkClip = findClip(/walk|run|stride/i);
    const waveClip = findClip(/wave|greet|hello/i);
    const explainClip = findClip(/explain|teach|present/i);
    const codeClip = findClip(/code|type|build/i);
    const idleClip = findClip(/idle|breathe|stand/i) ?? names[0];

    let targetName = idleClip;
    if (isMoving) {
      targetName = walkClip ?? idleClip;
    } else if (isGreetingWave && waveClip) {
      targetName = waveClip;
    } else if (activeStation === "teaching" && explainClip) {
      targetName = explainClip;
    } else if (
      (activeStation === "fde" ||
        activeStation === "foundry" ||
        activeStation === "deployments") &&
      codeClip
    ) {
      targetName = codeClip;
    }

    const next = actions[targetName];
    if (!next) return;
    next.setLoop(THREE.LoopRepeat, Infinity);
    next.reset().fadeIn(0.28).play();
    return () => {
      next.fadeOut(0.28);
    };
  }, [actions, names, isMoving, activeStation, isGreetingWave]);

  const accentColor = STATION_MAP[activeStation].accentColor;

  return (
    <group>
      <group
        ref={avatarGroupRef}
        onClick={(e) => {
          e.stopPropagation();
          if (!isMoving) {
            setIsGreetingWave(true);
            setWavePulse((n) => n + 1);
          }
        }}
      >
        <primitive object={clone} scale={1} />
      </group>

      {/* Rising holographic accent ring shown briefly during outfit transitions */}
      <mesh
        ref={ringRef}
        visible={false}
        position={[0, 0.2, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.38, 0.022, 10, 36]} />
        <meshBasicMaterial
          ref={ringMatRef}
          color={accentColor}
          transparent
          opacity={0}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function AvatarLoadingRing() {
  return (
    <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.32, 0.02, 8, 28]} />
      <meshBasicMaterial color="#3b82f6" transparent opacity={0.45} />
    </mesh>
  );
}

export function CustomAvatarModel({
  url,
  isMoving,
  activeStation,
  outfitMode = "auto",
}: {
  url: string;
  isMoving: boolean;
  activeStation: StationId;
  outfitMode?: AvatarOutfitMode;
}) {
  return (
    <GlbErrorBoundary fallback={<AvatarLoadingRing />}>
      <Suspense fallback={<AvatarLoadingRing />}>
        <LoadedGlb
          url={url}
          isMoving={isMoving}
          activeStation={activeStation}
          outfitMode={outfitMode}
        />
      </Suspense>
    </GlbErrorBoundary>
  );
}

useGLTF.preload("/models/injamam-avatar.glb?v=6m");
