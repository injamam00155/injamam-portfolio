"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { STATION_MAP } from "@/lib/stations";
import { usePortfolioStore } from "@/store/usePortfolioStore";

interface SceneRigProps {
  avatarPosRef: React.MutableRefObject<THREE.Vector3>;
}

export function SceneRig({ avatarPosRef }: SceneRigProps) {
  const { camera, scene } = useThree();
  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);

  const lookTargetRef = useRef(new THREE.Vector3(0, 0.6, 0));
  const desiredCamPosRef = useRef(new THREE.Vector3(0.4, 10.6, 15.2));
  const desiredLookRef = useRef(new THREE.Vector3(0, 0.6, 0));
  const bgColorRef = useRef(new THREE.Color("#EAF0F6"));
  const fogColorRef = useRef(new THREE.Color("#EAF0F6"));
  const lightColorRef = useRef(new THREE.Color("#FFF9F0"));
  const ambientColorRef = useRef(new THREE.Color("#DCE7F5"));

  const activeStation = usePortfolioStore((s) => s.activeStation);
  const drawerOpen = usePortfolioStore((s) => s.drawerOpen);
  const exploreMode = usePortfolioStore((s) => s.exploreMode);

  useEffect(() => {
    const st = STATION_MAP[activeStation];
    bgColorRef.current.set(st.bgColor);
    fogColorRef.current.set(st.fogColor);
    lightColorRef.current.set(st.lightColor);
    ambientColorRef.current.set(st.ambientColor);
  }, [activeStation]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const lerpSpeed = Math.min(1, delta * 3.8);
    const st = STATION_MAP[activeStation];

    if (exploreMode) {
      const p = avatarPosRef.current;
      desiredCamPosRef.current.set(p.x, 6.2, p.z + 8.6);
      desiredLookRef.current.set(p.x, 0.9, p.z);
    } else {
      const [cx, cy, cz] = st.cameraPos;
      const [tx, ty, tz] = st.cameraTarget;
      // Shift look target slightly right when right-hand drawer is open so the station stays visible on the left
      const drawerOffsetX = drawerOpen ? 1.5 : 0;
      desiredCamPosRef.current.set(cx + drawerOffsetX * 0.6, cy, cz);
      desiredLookRef.current.set(tx + drawerOffsetX, ty, tz);
    }

    camera.position.lerp(desiredCamPosRef.current, lerpSpeed);
    lookTargetRef.current.lerp(desiredLookRef.current, lerpSpeed);
    camera.lookAt(lookTargetRef.current);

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
      <fog attach="fog" args={["#EAF0F6", 20, 48]} />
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
    </>
  );
}
