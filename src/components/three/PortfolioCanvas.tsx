"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import Link from "next/link";
import { CourtyardBase } from "./CourtyardBase";
import { Avatar } from "./Avatar";
import { Stations } from "./Stations";
import { SceneRig } from "./SceneRig";
import { Atmosphere } from "./Atmosphere";

class WebGLErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    if (typeof window !== "undefined") {
      window.location.replace("/plain");
    }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 z-50 flex h-full w-full flex-col items-center justify-center bg-[#eaf0f6] px-6 text-center text-[#141d2e]">
          <h2 className="font-display text-2xl font-semibold">
            Opening fast plain portfolio…
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#4c5b75]">
            Your browser doesn&apos;t support WebGL 3D rendering. Redirecting you to the plain portfolio with every section, simulator, paper, and link.
          </p>
          <Link
            href="/plain"
            className="mt-5 rounded-full bg-[#141d2e] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1e293b]"
          >
            Open plain portfolio
          </Link>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function PortfolioCanvas({
  avatarGlbUrl = null,
}: {
  avatarGlbUrl?: string | null;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const avatarPosRef = useRef(new THREE.Vector3(0, 0, 0.2));
  const [isMobile, setIsMobile] = useState(false);
  const [dpr, setDpr] = useState<number | [number, number]>([1, 2]);
  const [bloomEnabled, setBloomEnabled] = useState(true);
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  useEffect(() => {
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") ||
        testCanvas.getContext("webgl") ||
        testCanvas.getContext("experimental-webgl");
      if (!gl) {
        setWebglUnsupported(true);
        window.location.replace("/plain");
        return;
      }
    } catch {
      setWebglUnsupported(true);
      window.location.replace("/plain");
      return;
    }

    const mq = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const sync = () => {
      const mobile = mq.matches;
      setIsMobile(mobile);
      setDpr(mobile ? [1, 1.5] : [1, 2]);
      setBloomEnabled(!mobile);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (webglUnsupported) {
    return (
      <div className="fixed inset-0 z-50 flex h-full w-full flex-col items-center justify-center bg-[#eaf0f6] px-6 text-center text-[#141d2e]">
        <h2 className="font-display text-2xl font-semibold">
          Opening fast plain portfolio…
        </h2>
        <p className="mt-2 max-w-md text-sm text-[#4c5b75]">
          WebGL 3D is unavailable in this browser. Redirecting you to the plain portfolio.
        </p>
        <Link
          href="/plain"
          className="mt-5 rounded-full bg-[#141d2e] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1e293b]"
        >
          Open plain portfolio
        </Link>
      </div>
    );
  }

  return (
    <WebGLErrorBoundary>
      <div className="relative h-full w-full touch-none overflow-hidden">
        <Canvas
          shadows="percentage"
          dpr={dpr}
          camera={{ position: [0.4, 10.6, 15.2], fov: 40, near: 0.1, far: 120 }}
          gl={{ antialias: true, powerPreference: isMobile ? "default" : "high-performance" }}
          role="img"
          aria-label="Interactive 3D courtyard portfolio map with seven navigable stations"
        >
          <PerformanceMonitor
            onDecline={() => setDpr(1)}
            onIncline={() => setDpr(isMobile ? [1, 1.5] : [1, 2])}
            flipflops={3}
            onFallback={() => {
              setDpr(1);
              setBloomEnabled(false);
            }}
          />
          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={1.6}
              position={[0, 8, 5]}
              rotation={[-Math.PI / 3, 0, 0]}
              scale={[14, 6, 1]}
              color="#ffffff"
            />
            <Lightformer
              form="ring"
              intensity={0.9}
              position={[-6, 4, -6]}
              scale={6}
              color="#dbeafe"
            />
          </Environment>

          <SceneRig avatarPosRef={avatarPosRef} />
          <Atmosphere />
          <CourtyardBase />
          <Stations overlayRef={overlayRef} />
          <Avatar avatarPosRef={avatarPosRef} glbUrl={avatarGlbUrl} />

          <ContactShadows
            position={[0, 0.01, 0]}
            opacity={0.34}
            scale={22}
            blur={2.2}
            far={7}
            frames={1}
          />

          {bloomEnabled && (
            <EffectComposer multisampling={4}>
              <Bloom
                mipmapBlur
                luminanceThreshold={1.08}
                intensity={0.42}
                radius={0.62}
              />
            </EffectComposer>
          )}
        </Canvas>
        <div
          ref={overlayRef}
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        />
      </div>
    </WebGLErrorBoundary>
  );
}
