"use client";

import { useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { INTERACTIVE_STATIONS, type StationConfig } from "@/lib/stations";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { playClick } from "@/lib/sound";

interface StationsProps {
  overlayRef: RefObject<HTMLDivElement | null>;
}

const BIDNET_LAYERS = [
  { name: "Input Frame", spec: "224×224 RGB surveillance feed", x: -0.78, h: 1.05, w: 0.72, color: "#93c5fd" },
  { name: "Conv Feature Blocks", spec: "Spatial edge & mask cue extraction", x: -0.39, h: 0.92, w: 0.64, color: "#818cf8" },
  { name: "Bi-Directional Fusion", spec: "Custom BIDNet dual-path context", x: 0.0, h: 0.8, w: 0.56, color: "#6366f1" },
  { name: "Spatial Pooling", spec: "Compact high-signal embeddings", x: 0.39, h: 0.62, w: 0.44, color: "#a78bfa" },
  { name: "Mask Classifier", spec: "Real-time compliant / alert output", x: 0.76, h: 0.44, w: 0.32, color: "#34d399" },
];

function TeachingProp({ onOpenSimulators }: { onOpenSimulators: () => void }) {
  return (
    <group>
      {/* Oak teaching desk */}
      <mesh position={[0, 0.45, 0.35]} castShadow receiveShadow>
        <boxGeometry args={[1.55, 0.09, 0.72]} />
        <meshStandardMaterial color="#b07d4f" roughness={0.62} />
      </mesh>
      {[
        [-0.65, 0.22, 0.08],
        [0.65, 0.22, 0.08],
        [-0.65, 0.22, 0.62],
        [0.65, 0.22, 0.62],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <boxGeometry args={[0.08, 0.44, 0.08]} />
          <meshStandardMaterial color="#475569" roughness={0.5} metalness={0.35} />
        </mesh>
      ))}
      {/* Stacked books */}
      <mesh position={[-0.45, 0.55, 0.38]} rotation={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[0.38, 0.1, 0.28]} />
        <meshStandardMaterial color="#0f766e" roughness={0.7} />
      </mesh>
      <mesh position={[-0.43, 0.64, 0.36]} rotation={[0, -0.1, 0]} castShadow>
        <boxGeometry args={[0.34, 0.08, 0.25]} />
        <meshStandardMaterial color="#d97706" roughness={0.7} />
      </mesh>
      {/* Interactive Sage Chalkboard (click jumps straight to simulators!) */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onOpenSimulators();
        }}
      >
        <mesh position={[0, 1.32, -0.45]} castShadow>
          <boxGeometry args={[1.95, 1.15, 0.1]} />
          <meshStandardMaterial color="#8c6239" roughness={0.68} />
        </mesh>
        <mesh position={[0, 1.32, -0.39]}>
          <boxGeometry args={[1.76, 0.96, 0.02]} />
          <meshStandardMaterial color="#1f443e" roughness={0.9} />
        </mesh>
        {[-0.48, -0.12, 0.22].map((x, idx) => (
          <mesh key={idx} position={[x, 1.35 + (idx === 1 ? 0.12 : -0.05), -0.37]}>
            <boxGeometry args={[0.28, 0.22, 0.015]} />
            <meshStandardMaterial
              color="#e2e8f0"
              emissive="#5eead4"
              emissiveIntensity={0.42}
            />
          </mesh>
        ))}
      </group>
      {/* Board stand legs */}
      <mesh position={[-0.78, 0.62, -0.45]} castShadow>
        <boxGeometry args={[0.1, 1.24, 0.1]} />
        <meshStandardMaterial color="#6b4a2b" roughness={0.7} />
      </mesh>
      <mesh position={[0.78, 0.62, -0.45]} castShadow>
        <boxGeometry args={[0.1, 1.24, 0.1]} />
        <meshStandardMaterial color="#6b4a2b" roughness={0.7} />
      </mesh>
    </group>
  );
}

// Interactive 3D BIDNet CNN Layers
function ResearchBidnetProp({
  overlayRef,
  onSelectStation,
}: {
  overlayRef: RefObject<HTMLDivElement | null>;
  onSelectStation: () => void;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);
  const layersRef = useRef<THREE.Group>(null);
  const [hoveredLayer, setHoveredLayer] = useState<number | null>(null);
  const activeBidnetLayer = usePortfolioStore((s) => s.activeBidnetLayer);
  const setActiveBidnetLayer = usePortfolioStore((s) => s.setActiveBidnetLayer);
  const activeStation = usePortfolioStore((s) => s.activeStation);

  const inspectedIdx = hoveredLayer ?? (activeStation === "research" ? activeBidnetLayer : null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (pulseRef.current) {
      const u = (t * 0.65) % 1;
      pulseRef.current.position.x = THREE.MathUtils.lerp(-0.92, 0.92, u);
      pulseRef.current.position.y = 1.48 + Math.sin(u * Math.PI) * 0.12;
    }
    if (layersRef.current) {
      layersRef.current.position.y = Math.sin(t * 1.4) * 0.04;
    }
  });

  return (
    <group>
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 0.84, 1.15]} />
        <meshStandardMaterial color="#1f2937" roughness={0.45} metalness={0.3} />
      </mesh>
      <mesh position={[-0.55, 0.89, 0.32]} rotation={[0, 0.15, 0]} castShadow>
        <boxGeometry args={[0.42, 0.09, 0.55]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.85} />
      </mesh>
      <mesh position={[-0.52, 0.96, 0.3]} rotation={[0, -0.08, 0]} castShadow>
        <boxGeometry args={[0.4, 0.07, 0.52]} />
        <meshStandardMaterial color="#e0e7ff" roughness={0.8} />
      </mesh>
      <group ref={layersRef}>
        {BIDNET_LAYERS.map((layer, idx) => {
          const isHot = inspectedIdx === idx;
          return (
            <mesh
              key={layer.name}
              position={[layer.x, isHot ? 1.58 : 1.48, -0.05]}
              castShadow
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredLayer(idx);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={(e) => {
                e.stopPropagation();
                setHoveredLayer(null);
                document.body.style.cursor = "auto";
              }}
              onClick={(e) => {
                e.stopPropagation();
                setActiveBidnetLayer(idx);
                onSelectStation();
              }}
            >
              <boxGeometry args={[isHot ? 0.12 : 0.09, layer.h, layer.w]} />
              <meshStandardMaterial
                color={layer.color}
                emissive={layer.color}
                emissiveIntensity={isHot ? 1.45 : 0.52}
                transparent
                opacity={isHot ? 0.96 : 0.82}
                roughness={0.18}
                metalness={0.25}
                toneMapped={!isHot}
              />
            </mesh>
          );
        })}
        <mesh position={[0, 1.48, -0.05]}>
          <boxGeometry args={[1.62, 0.035, 0.035]} />
          <meshStandardMaterial color="#c7d2fe" emissive="#818cf8" emissiveIntensity={0.65} />
        </mesh>
        <mesh ref={pulseRef} position={[-0.92, 1.48, -0.05]}>
          <sphereGeometry args={[0.095, 16, 16]} />
          <meshStandardMaterial
            color="#7dd3fc"
            emissive="#38bdf8"
            emissiveIntensity={2.2}
            toneMapped={false}
          />
        </mesh>
      </group>

      {inspectedIdx !== null && BIDNET_LAYERS[inspectedIdx] && (
        <Html
          portal={overlayRef as RefObject<HTMLElement>}
          position={[BIDNET_LAYERS[inspectedIdx].x, 2.75, 0]}
          center
          zIndexRange={[15, 0]}
        >
          <div className="pointer-events-none whitespace-nowrap rounded-lg border border-indigo-400/50 bg-slate-950/92 px-2.5 py-1.5 text-center shadow-lg backdrop-blur-md">
            <div className="text-[11px] font-semibold text-indigo-200">
              {BIDNET_LAYERS[inspectedIdx].name}
            </div>
            <div className="text-[10px] text-slate-300">
              {BIDNET_LAYERS[inspectedIdx].spec}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

function FdeProp() {
  return (
    <group>
      <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 0.1, 1.05]} />
        <meshStandardMaterial color="#334155" roughness={0.45} metalness={0.4} />
      </mesh>
      <mesh position={[-0.82, 0.24, 0]} castShadow>
        <boxGeometry args={[0.12, 0.48, 0.85]} />
        <meshStandardMaterial color="#64748b" roughness={0.4} metalness={0.5} />
      </mesh>
      <mesh position={[0.82, 0.24, 0]} castShadow>
        <boxGeometry args={[0.12, 0.48, 0.85]} />
        <meshStandardMaterial color="#64748b" roughness={0.4} metalness={0.5} />
      </mesh>
      <group position={[-0.4, 1.05, -0.18]} rotation={[0, 0.2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.92, 0.62, 0.05]} />
          <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[0.82, 0.52, 0.015]} />
          <meshStandardMaterial color="#0ea5e9" emissive="#0284c7" emissiveIntensity={1.1} toneMapped={false} />
        </mesh>
      </group>
      <group position={[0.5, 1.02, -0.14]} rotation={[0, -0.25, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.78, 0.56, 0.05]} />
          <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[0.68, 0.46, 0.015]} />
          <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={1.05} toneMapped={false} />
        </mesh>
      </group>
      <mesh position={[-0.55, 0.63, 0.28]} castShadow>
        <boxGeometry args={[0.24, 0.2, 0.24]} />
        <meshStandardMaterial color="#0891b2" roughness={0.35} />
      </mesh>
      <mesh position={[-0.22, 0.6, 0.3]} castShadow>
        <boxGeometry args={[0.22, 0.14, 0.22]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.35} />
      </mesh>
    </group>
  );
}

function FoundryProp() {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.8;
      coreRef.current.rotation.x += dt * 0.35;
      coreRef.current.position.y = 1.48 + Math.sin(state.clock.elapsedTime * 2) * 0.08;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= dt * 0.7;
    }
  });

  return (
    <group>
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.92, 1.05, 0.84, 6]} />
        <meshStandardMaterial color="#27272a" roughness={0.5} metalness={0.45} />
      </mesh>
      <mesh position={[0, 0.86, 0]}>
        <cylinderGeometry args={[0.56, 0.56, 0.08, 6]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#d97706"
          emissiveIntensity={1.25}
          roughness={0.25}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={coreRef} position={[0, 1.48, 0]} castShadow>
        <icosahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial
          color="#fde68a"
          emissive="#f59e0b"
          emissiveIntensity={1.55}
          roughness={0.18}
          metalness={0.5}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={ringRef} position={[0, 1.48, 0]} rotation={[Math.PI / 2.2, 0.2, 0]}>
        <torusGeometry args={[0.62, 0.032, 10, 36]} />
        <meshStandardMaterial color="#fde68a" emissive="#f59e0b" emissiveIntensity={0.85} metalness={0.7} />
      </mesh>
      <mesh position={[-0.78, 0.3, 0.5]} castShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.6, 14]} />
        <meshStandardMaterial color="#0f766e" emissive="#14b8a6" emissiveIntensity={0.65} roughness={0.2} />
      </mesh>
      <mesh position={[0.78, 0.25, 0.45]} castShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.5, 14]} />
        <meshStandardMaterial color="#7c3aed" emissive="#a78bfa" emissiveIntensity={0.6} roughness={0.2} />
      </mesh>
    </group>
  );
}

function DeploymentsProp() {
  const pulse1 = useRef<THREE.Mesh>(null);
  const pulse2 = useRef<THREE.Mesh>(null);
  const liveStatus = usePortfolioStore((s) => s.liveStatus);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (pulse1.current) pulse1.current.position.y = 0.3 + ((t * 0.9) % 1.4);
    if (pulse2.current) pulse2.current.position.y = 0.3 + (((t + 0.5) * 0.9) % 1.4);
  });

  return (
    <group>
      {[-0.46, 0.46].map((rx, rIdx) => (
        <group key={rIdx} position={[rx, 0, 0]}>
          <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.74, 2.0, 0.86]} />
            <meshStandardMaterial color="#1e293b" roughness={0.42} metalness={0.55} />
          </mesh>
          {[0.38, 0.68, 0.98, 1.28, 1.58].map((ly, i) => {
            const svc = liveStatus?.services[i];
            const ledColor = !svc ? "#f59e0b" : svc.ok ? "#10b981" : "#f59e0b";
            return (
              <group key={i}>
                <mesh position={[0, ly, 0.44]}>
                  <boxGeometry args={[0.56, 0.14, 0.02]} />
                  <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.6} />
                </mesh>
                <mesh position={[-0.2, ly, 0.46]}>
                  <boxGeometry args={[0.09, 0.045, 0.02]} />
                  <meshStandardMaterial
                    color={ledColor}
                    emissive={ledColor}
                    emissiveIntensity={1.9}
                    toneMapped={false}
                  />
                </mesh>
                <mesh position={[0.16, ly, 0.46]}>
                  <boxGeometry args={[0.16, 0.03, 0.02]} />
                  <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={1.2} />
                </mesh>
              </group>
            );
          })}
        </group>
      ))}
      <mesh position={[0, 1.0, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 1.85, 12]} />
        <meshStandardMaterial color="#065f46" emissive="#10b981" emissiveIntensity={0.5} />
      </mesh>
      <mesh ref={pulse1} position={[0, 0.6, 0.06]}>
        <sphereGeometry args={[0.078, 12, 12]} />
        <meshStandardMaterial color="#6ee7b7" emissive="#10b981" emissiveIntensity={2.2} toneMapped={false} />
      </mesh>
      <mesh ref={pulse2} position={[0, 1.3, -0.06]}>
        <sphereGeometry args={[0.072, 12, 12]} />
        <meshStandardMaterial color="#7dd3fc" emissive="#0ea5e9" emissiveIntensity={2.0} toneMapped={false} />
      </mesh>
    </group>
  );
}

function CredentialsProp() {
  const shieldRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (shieldRef.current) {
      shieldRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.35;
      shieldRef.current.position.y = 1.65 + Math.sin(state.clock.elapsedTime * 1.8) * 0.06;
    }
  });
  return (
    <group>
      <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
        <boxGeometry args={[2.1, 0.28, 1.3]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
      </mesh>
      {[
        { x: -0.62, h: 0.72, color: "#cbd5e1" },
        { x: 0, h: 1.08, color: "#f8fafc" },
        { x: 0.62, h: 0.88, color: "#cbd5e1" },
      ].map((m, i) => (
        <mesh key={i} position={[m.x, 0.28 + m.h / 2, -0.08]} castShadow receiveShadow>
          <boxGeometry args={[0.42, m.h, 0.42]} />
          <meshStandardMaterial color={m.color} roughness={0.48} metalness={0.08} />
        </mesh>
      ))}
      <mesh ref={shieldRef} position={[0, 1.65, -0.08]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.08, 6]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#b45309"
          emissiveIntensity={0.85}
          roughness={0.22}
          metalness={0.84}
        />
      </mesh>
    </group>
  );
}

function ContactProp() {
  const beaconRef = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (beaconRef.current) {
      beaconRef.current.rotation.y += dt * 0.9;
      beaconRef.current.position.y = 1.48 + Math.sin(state.clock.elapsedTime * 2.1) * 0.08;
    }
  });
  return (
    <group>
      <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.38, 0.5, 1.04, 8]} />
        <meshStandardMaterial color="#1e3a8a" roughness={0.42} metalness={0.35} />
      </mesh>
      <mesh ref={beaconRef} position={[0, 1.48, 0]} castShadow>
        <octahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#2563eb"
          emissiveIntensity={1.6}
          roughness={0.2}
          metalness={0.45}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function StationNode({
  station,
  overlayRef,
}: {
  station: StationConfig;
  overlayRef: RefObject<HTMLDivElement | null>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const activeStation = usePortfolioStore((s) => s.activeStation);
  const hoveredStation = usePortfolioStore((s) => s.hoveredStation);
  const heroDismissed = usePortfolioStore((s) => s.heroDismissed);
  const soundEnabled = usePortfolioStore((s) => s.soundEnabled);
  const liveStatus = usePortfolioStore((s) => s.liveStatus);
  const goToStation = usePortfolioStore((s) => s.goToStation);
  const setHoveredStation = usePortfolioStore((s) => s.setHoveredStation);

  const isActive = activeStation === station.id;
  const isHovered = hoveredStation === station.id;

  const onlineCount = liveStatus
    ? `${liveStatus.services.filter((s) => s.ok).length}/${liveStatus.services.length}`
    : null;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetScale = isActive ? 1.07 : isHovered ? 1.04 : 1.0;
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      Math.min(1, delta * 8)
    );
  });

  const handleSelect = (anchor: string | null = null) => {
    if (soundEnabled) playClick();
    goToStation(station.id, true, anchor);
  };

  const renderProp = () => {
    switch (station.id) {
      case "teaching":
        return <TeachingProp onOpenSimulators={() => handleSelect("simulators")} />;
      case "research":
        return (
          <ResearchBidnetProp
            overlayRef={overlayRef}
            onSelectStation={() => handleSelect("papers")}
          />
        );
      case "fde":
        return <FdeProp />;
      case "foundry":
        return <FoundryProp />;
      case "deployments":
        return <DeploymentsProp />;
      case "credentials":
        return <CredentialsProp />;
      case "contact":
        return <ContactProp />;
      default:
        return null;
    }
  };

  return (
    <group
      position={station.position}
      ref={groupRef}
      onClick={(e) => {
        e.stopPropagation();
        handleSelect(null);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHoveredStation(station.id);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHoveredStation(null);
        document.body.style.cursor = "auto";
      }}
    >
      <mesh position={[0, 0.025, 0]} receiveShadow>
        <cylinderGeometry args={[1.38, 1.46, 0.05, 32]} />
        <meshStandardMaterial
          color={isActive ? station.accentColor : "#d8e0eb"}
          emissive={station.accentColor}
          emissiveIntensity={isActive ? 0.45 : isHovered ? 0.25 : 0.05}
          roughness={0.62}
          metalness={0.12}
        />
      </mesh>

      {renderProp()}

      {heroDismissed && (
        <Html
          portal={overlayRef as RefObject<HTMLElement>}
          position={[0, station.id === "deployments" ? 2.58 : 2.34, 0]}
          center
          zIndexRange={[10, 0]}
        >
          <button
            type="button"
            onClick={() => handleSelect(null)}
            className={`pointer-events-auto inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium tracking-tight shadow-sm backdrop-blur-md transition-all ${
              isActive
                ? "scale-105 border-transparent text-white"
                : isHovered
                  ? "scale-105 border-slate-900/20 bg-white text-slate-900 shadow-md"
                  : "border-slate-900/12 bg-white/90 text-slate-800 hover:bg-white"
            }`}
            style={isActive ? { backgroundColor: station.accentColor } : undefined}
          >
            <span className="font-mono text-[9px] opacity-60">
              {station.shortcut}
            </span>
            <span>{station.shortLabel}</span>
            {station.id === "deployments" && onlineCount && (
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] font-semibold ${
                  isActive
                    ? "bg-white/25 text-white"
                    : "bg-emerald-100 text-emerald-800"
                }`}
              >
                {onlineCount}
              </span>
            )}
          </button>
        </Html>
      )}
    </group>
  );
}

export function Stations({ overlayRef }: StationsProps) {
  return (
    <group>
      {INTERACTIVE_STATIONS.map((station) => (
        <StationNode key={station.id} station={station} overlayRef={overlayRef} />
      ))}
    </group>
  );
}
