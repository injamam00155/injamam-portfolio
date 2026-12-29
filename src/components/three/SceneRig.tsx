"use client";

import { useEffect, useRef, type ComponentRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { STATION_MAP } from "@/lib/stations";
import { usePortfolioStore } from "@/store/usePortfolioStore";

interface SceneRigProps {
  avatarPosRef: React.MutableRefObject<THREE.Vector3>;
}

export function SceneRig({ avatarPosRef }: SceneRigProps) {
  const { camera, scene, size } = useThree();
  const isPortrait = size.height > size.width;
  const isNarrow = size.width < 640;
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);

  const autoFrameRef = useRef(true);
  const desiredCamPosRef = useRef(new THREE.Vector3(0.4, 10.6, 15.2));
  const desiredLookRef = useRef(new THREE.Vector3(0, 0.6, 0));
  const bgColorRef = useRef(new THREE.Color("#EAF0F6"));
  const fogColorRef = useRef(new THREE.Color("#EAF0F6"));
  const lightColorRef = useRef(new THREE.Color("#FFF9F0"));
  const ambientColorRef = useRef(new THREE.Color("#DCE7F5"));

  const activeStation = usePortfolioStore((s) => s.activeStation);
  const drawerOpen = usePortfolioStore((s) => s.drawerOpen);
  const exploreMode = usePortfolioStore((s) => s.exploreMode);
  const cameraVersion = usePortfolioStore((s) => s.cameraVersion);

  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = isPortrait ? 50 : 40;
      if (camera.fov !== targetFov) {
        camera.fov = targetFov;
        camera.updateProjectionMatrix();
      }
    }
  }, [camera, isPortrait]);

  useEffect(() => {
    const st = STATION_MAP[activeStation];
    bgColorRef.current.set(st.bgColor);
    fogColorRef.current.set(st.fogColor);
    lightColorRef.current.set(st.lightColor);
    ambientColorRef.current.set(st.ambientColor);
    autoFrameRef.current = true;
  }, [activeStation, drawerOpen, cameraVersion, isNarrow]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const lerpSpeed = Math.min(1, delta * 3.8);
    const st = STATION_MAP[activeStation];
    const controls = controlsRef.current;

    if (exploreMode) {
      const p = avatarPosRef.current;
      desiredCamPosRef.current.set(p.x, 6.2, p.z + 8.8);
      desiredLookRef.current.set(p.x, 0.9, p.z);
      camera.position.lerp(desiredCamPosRef.current, lerpSpeed);
      if (controls) {
        controls.target.lerp(desiredLookRef.current, lerpSpeed);
        controls.update();
      }
    } else if (autoFrameRef.current) {
      const [cx, cy, cz] = st.cameraPos;
      const [tx, ty, tz] = st.cameraTarget;
      const drawerOffsetX = drawerOpen && !isNarrow ? 1.5 : 0;
      desiredCamPosRef.current.set(cx + drawerOffsetX * 0.6, cy, cz);
      desiredLookRef.current.set(tx + drawerOffsetX, ty, tz);

      camera.position.lerp(desiredCamPosRef.current, lerpSpeed);
      if (controls) {
        controls.target.lerp(desiredLookRef.current, lerpSpeed);
        controls.update();
      }

      if (
        camera.position.distanceTo(desiredCamPosRef.current) < 0.08 &&
        (!controls || controls.target.distanceTo(desiredLookRef.current) < 0.08)
      ) {
        autoFrameRef.current = false;
      }
    }

    if (scene.background instanceof THREE.Color) {
      scene.background.lerp(bgColorRef.current, Math.min(1, delta * 2.4));
    }
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.lerp(fogColorRef.current, Math.min(1, delta * 2.4));
    }
    if (dirLightRef.current) {
      dirLightRef.current.color.lerp(lightColorRef.current, Math.min(1, delta * 2.4));
      dirLightRef.current.intensity = THREE.MathUtils.lerp(
        dirLightRef.current.intensity,
        st.lightIntensity,
        Math.min(1, delta * 2.4)
      );
    }
    if (ambientRef.current) {
      ambientRef.current.color.lerp(ambientColorRef.current, Math.min(1, delta * 2.4));
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        st.ambientIntensity,
        Math.min(1, delta * 2.4)
      );
    }
  });

  return (
    <>
      <color attach="background" args={["#EAF0F6"]} />
      <fog attach="fog" args={["#EAF0F6", 20, 52]} />
      <ambientLight ref={ambientRef} color="#DCE7F5" intensity={0.72} />
      <directionalLight
        ref={dirLightRef}
        position={[9, 14, 10]}
        color="#FFF9F0"
        intensity={2.35}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={11}
        shadow-camera-bottom={-11}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-bias={-0.0002}
        shadow-normalBias={0.03}
      />
      <directionalLight position={[-8, 6, -6]} color="#bfdbfe" intensity={0.65} />

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.07}
        enablePan={false}
        minDistance={4.8}
        maxDistance={isPortrait ? 26 : 23}
        minPolarAngle={0.28}
        maxPolarAngle={Math.PI / 2.22}
        target={[0, 0.6, 0]}
        onStart={() => {
          autoFrameRef.current = false;
        }}
      />
    </>
  );
}
