"use client";

import { Component, Suspense, useEffect, useMemo, type ReactNode } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js";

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
  isHubWave,
}: {
  url: string;
  isMoving: boolean;
  isHubWave: boolean;
}) {
  const { scene, animations } = useGLTF(url);
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);
  const { actions, names } = useAnimations(animations, clone);

  useEffect(() => {
    clone.traverse((obj) => {
      if ("isMesh" in obj && obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
  }, [clone]);

  useEffect(() => {
    if (!names.length) return;
    const findClip = (re: RegExp) => names.find((n) => re.test(n));
    const walkClip = findClip(/walk|run|stride/i);
    const waveClip = findClip(/wave|greet|hello/i);
    const idleClip = findClip(/idle|breathe|stand/i) ?? names[0];

    const targetName = isMoving
      ? walkClip ?? idleClip
      : isHubWave && waveClip
        ? waveClip
        : idleClip;

    const next = actions[targetName];
    if (!next) return;
    next.reset().fadeIn(0.22).play();
    return () => {
      next.fadeOut(0.22);
    };
  }, [actions, names, isMoving, isHubWave]);

  return <primitive object={clone} scale={1} />;
}

export function CustomAvatarModel({
  url,
  isMoving,
  isHubWave,
  fallback,
}: {
  url: string;
  isMoving: boolean;
  isHubWave: boolean;
  fallback: ReactNode;
}) {
  return (
    <GlbErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <LoadedGlb url={url} isMoving={isMoving} isHubWave={isHubWave} />
      </Suspense>
    </GlbErrorBoundary>
  );
}
