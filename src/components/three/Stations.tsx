"use client";

import { useRef, type RefObject } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { INTERACTIVE_STATIONS, type StationConfig } from "@/lib/stations";
import { usePortfolioStore } from "@/store/usePortfolioStore";

interface StationsProps {
  overlayRef: RefObject<HTMLDivElement | null>;
}

function TeachingProp() {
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
      {/* Sage chalkboard / presentation panel */}
      <mesh position={[0, 1.32, -0.45]} castShadow>
        <boxGeometry args={[1.95, 1.15, 0.1]} />
        <meshStandardMaterial color="#8c6239" roughness={0.68} />
      </mesh>
      <mesh position={[0, 1.32, -0.39]}>
        <boxGeometry args={[1.76, 0.96, 0.02]} />
        <meshStandardMaterial color="#1f443e" roughness={0.9} />
      </mesh>
      {/* Chalk line diagram accents */}
      {[-0.48, -0.12, 0.22].map((x, idx) => (
        <mesh key={idx} position={[x, 1.35 + (idx === 1 ? 0.12 : -0.05), -0.37]}>
          <boxGeometry args={[0.28, 0.22, 0.015]} />
          <meshStandardMaterial
            color="#e2e8f0"
            emissive="#99f6e4"
            emissiveIntensity={0.28}
          />
        </mesh>
      ))}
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

// Animated 3D BIDNet CNN Layers (signature Research Lab moment)
function ResearchBidnetProp() {
  const pulseRef = useRef<THREE.Mesh>(null);
  const layersRef = useRef<THREE.Group>(null);

  const layers = [
    { x: -0.78, h: 1.05, w: 0.72, color: "#93c5fd" },
    { x: -0.39, h: 0.92, w: 0.64, color: "#818cf8" },
    { x: 0.0, h: 0.8, w: 0.56, color: "#6366f1" },
    { x: 0.39, h: 0.62, w: 0.44, color: "#a78bfa" },
    { x: 0.76, h: 0.44, w: 0.32, color: "#34d399" },
  ];

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (pulseRef.current) {
      const u = (t * 0.65) % 1;
      pulseRef.current.position.x = THREE.MathUtils.lerp(-0.92, 0.92, u);
      pulseRef.current.position.y = 1.48 + Math.sin(u * Math.PI) * 0.12;
    }
    if (layersRef.current) {
      layersRef.current.position.y = Math.sin(t * 1.4) * 0.05;
    }
  });

  return (
    <group>
      {/* Sleek dark observatory plinth */}
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 0.84, 1.15]} />
        <meshStandardMaterial color="#1f2937" roughness={0.45} metalness={0.3} />
      </mesh>
      {/* Paper stack */}
      <mesh position={[-0.55, 0.89, 0.32]} rotation={[0, 0.15, 0]} castShadow>
        <boxGeometry args={[0.42, 0.09, 0.55]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.85} />
      </mesh>
      <mesh position={[-0.52, 0.96, 0.3]} rotation={[0, -0.08, 0]} castShadow>
        <boxGeometry args={[0.4, 0.07, 0.52]} />
        <meshStandardMaterial color="#e0e7ff" roughness={0.8} />
      </mesh>
      {/* Animated BIDNet Feature-Map Layers */}
      <group ref={layersRef}>
        {layers.map((layer, idx) => (
          <mesh key={idx} position={[layer.x, 1.48, -0.05]} castShadow>
            <boxGeometry args={[0.09, layer.h, layer.w]} />
            <meshStandardMaterial
              color={layer.color}
              emissive={layer.color}
              emissiveIntensity={0.45}
              transparent
              opacity={0.84}
              roughness={0.2}
              metalness={0.25}
            />
          </mesh>
        ))}
        {/* Connection rail */}
        <mesh position={[0, 1.48, -0.05]}>
          <boxGeometry args={[1.62, 0.035, 0.035]} />
          <meshStandardMaterial color="#c7d2fe" emissive="#818cf8" emissiveIntensity={0.6} />
        </mesh>
        {/* Signal pulse traveling through CNN layers */}
        <mesh ref={pulseRef} position={[-0.92, 1.48, -0.05]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={2.0}
          />
        </mesh>
      </group>
    </group>
  );
}

function FdeProp() {
  return (
    <group>
      {/* Brushed workstation */}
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
      {/* Dual angled monitors */}
      <group position={[-0.4, 1.05, -0.18]} rotation={[0, 0.2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.92, 0.62, 0.05]} />
          <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[0.82, 0.52, 0.015]} />
          <meshStandardMaterial color="#0ea5e9" emissive="#0284c7" emissiveIntensity={0.65} />
        </mesh>
      </group>
      <group position={[0.5, 1.02, -0.14]} rotation={[0, -0.25, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.78, 0.56, 0.05]} />
          <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[0.68, 0.46, 0.015]} />
          <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.65} />
        </mesh>
      </group>
      {/* Modular workflow blocks */}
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
      {/* Hexagonal lab forge pedestal */}
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.92, 1.05, 0.84, 6]} />
        <meshStandardMaterial color="#27272a" roughness={0.5} metalness={0.45} />
      </mesh>
      <mesh position={[0, 0.86, 0]}>
        <cylinderGeometry args={[0.56, 0.56, 0.08, 6]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#d97706"
          emissiveIntensity={0.95}
          roughness={0.25}
        />
      </mesh>
      {/* Rotating prototype icosahedron */}
      <mesh ref={coreRef} position={[0, 1.48, 0]} castShadow>
        <icosahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={0.85}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>
      {/* Orbit ring */}
      <mesh ref={ringRef} position={[0, 1.48, 0]} rotation={[Math.PI / 2.2, 0.2, 0]}>
        <torusGeometry args={[0.62, 0.032, 10, 36]} />
        <meshStandardMaterial color="#fde68a" emissive="#f59e0b" emissiveIntensity={0.65} metalness={0.7} />
      </mesh>
      {/* Side experiment canisters */}
      <mesh position={[-0.78, 0.3, 0.5]} castShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.6, 14]} />
        <meshStandardMaterial color="#0f766e" emissive="#14b8a6" emissiveIntensity={0.4} roughness={0.2} />
      </mesh>
      <mesh position={[0.78, 0.25, 0.45]} castShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.5, 14]} />
        <meshStandardMaterial color="#7c3aed" emissive="#a78bfa" emissiveIntensity={0.35} roughness={0.2} />
      </mesh>
    </group>
  );
}

function DeploymentsProp() {
  const pulse1 = useRef<THREE.Mesh>(null);
  const pulse2 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (pulse1.current) {
      pulse1.current.position.y = 0.3 + ((t * 0.9) % 1.4);
    }
    if (pulse2.current) {
      pulse2.current.position.y = 0.3 + (((t + 0.5) * 0.9) % 1.4);
    }
  });

  return (
    <group>
      {/* Dual matte server racks */}
      {[-0.46, 0.46].map((rx, rIdx) => (
        <group key={rIdx} position={[rx, 0, 0]}>
          <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.74, 2.0, 0.86]} />
            <meshStandardMaterial color="#1e293b" roughness={0.42} metalness={0.55} />
          </mesh>
          {/* Server blade LEDs */}
          {[0.38, 0.68, 0.98, 1.28, 1.58].map((ly, i) => (
            <group key={i}>
              <mesh position={[0, ly, 0.44]}>
                <boxGeometry args={[0.56, 0.14, 0.02]} />
                <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.6} />
              </mesh>
              <mesh position={[-0.2, ly, 0.46]}>
                <boxGeometry args={[0.08, 0.04, 0.02]} />
                <meshStandardMaterial
                  color="#10b981"
                  emissive="#10b981"
                  emissiveIntensity={i === 2 && rIdx === 1 ? 0.5 : 1.7}
                />
              </mesh>
              <mesh position={[0.16, ly, 0.46]}>
                <boxGeometry args={[0.16, 0.03, 0.02]} />
                <meshStandardMaterial
                  color="#38bdf8"
                  emissive="#0ea5e9"
                  emissiveIntensity={1.1}
                />
              </mesh>
            </group>
          ))}
        </group>
      ))}
      {/* Data conduit pipes + traveling pulses */}
      <mesh position={[0, 1.0, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 1.85, 12]} />
        <meshStandardMaterial color="#065f46" emissive="#10b981" emissiveIntensity={0.4} />
      </mesh>
      <mesh ref={pulse1} position={[0, 0.6, 0.06]}>
        <sphereGeometry args={[0.075, 12, 12]} />
        <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={2.0} />
      </mesh>
      <mesh ref={pulse2} position={[0, 1.3, -0.06]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={1.8} />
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
      {/* Stepped alabaster atrium base */}
      <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
        <boxGeometry args={[2.1, 0.28, 1.3]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
      </mesh>
      {/* Three academic degree monoliths */}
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
      {/* Floating brass certification shield */}
      <mesh ref={shieldRef} position={[0, 1.65, -0.08]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.08, 6]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#b45309"
          emissiveIntensity={0.45}
          roughness={0.25}
          metalness={0.82}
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
          color="#3b82f6"
          emissive="#2563eb"
          emissiveIntensity={0.95}
          roughness={0.2}
          metalness={0.5}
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
  const goToStation = usePortfolioStore((s) => s.goToStation);
  const setHoveredStation = usePortfolioStore((s) => s.setHoveredStation);

  const isActive = activeStation === station.id;
  const isHovered = hoveredStation === station.id;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetScale = isActive ? 1.07 : isHovered ? 1.04 : 1.0;
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      Math.min(1, delta * 8)
    );
  });

  const renderProp = () => {
    switch (station.id) {
      case "teaching":
        return <TeachingProp />;
      case "research":
        return <ResearchBidnetProp />;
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
        goToStation(station.id, true);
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
      {/* Subtle circular station pad */}
      <mesh position={[0, 0.025, 0]} receiveShadow>
        <cylinderGeometry args={[1.38, 1.46, 0.05, 32]} />
        <meshStandardMaterial
          color={isActive ? station.accentColor : "#d8e0eb"}
          emissive={station.accentColor}
          emissiveIntensity={isActive ? 0.35 : isHovered ? 0.2 : 0.04}
          roughness={0.62}
          metalness={0.12}
        />
      </mesh>

      {renderProp()}

      {/* Always-legible section label floating above each object */}
      {heroDismissed && (
        <Html
          portal={overlayRef as RefObject<HTMLElement>}
          position={[0, station.id === "deployments" ? 2.55 : 2.32, 0]}
          center
          zIndexRange={[10, 0]}
        >
          <button
            type="button"
            onClick={() => goToStation(station.id, true)}
            className={`pointer-events-auto whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium tracking-tight shadow-sm backdrop-blur-md transition-all border ${
              isActive
                ? "text-white border-transparent scale-105"
                : "bg-white/90 text-slate-800 border-slate-900/12 hover:bg-white"
            }`}
            style={
              isActive
                ? { backgroundColor: station.accentColor }
                : undefined
            }
          >
            {station.shortLabel}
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
