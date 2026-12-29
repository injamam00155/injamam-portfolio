"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import type { PortfolioData } from "@/types/portfolio";
import { usePortfolioStore, type FleetStatusPayload } from "@/store/usePortfolioStore";
import { HeroOverlay } from "./HeroOverlay";
import { NavigationHud } from "./NavigationHud";
import { SectionDrawer } from "./SectionDrawer";
import { AiOrbGuide } from "./AiOrbGuide";
import { CommandPalette } from "./CommandPalette";

const PortfolioCanvas = dynamic(
  () => import("../three/PortfolioCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#eaf0f6] text-sm text-[#4c5b75]">
        Loading 3D studio...
      </div>
    ),
  }
);

export function PortfolioExperience({ data }: { data: PortfolioData }) {
  const setLiveStatus = usePortfolioStore((s) => s.setLiveStatus);

  useEffect(() => {
    let active = true;
    fetch("/api/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: FleetStatusPayload | null) => {
        if (active && payload && Array.isArray(payload.services)) {
          setLiveStatus(payload);
        }
      })
      .catch(() => {
        // Leave LEDs in amber fallback cleanly if offline
      });
    return () => {
      active = false;
    };
  }, [setLiveStatus]);

  return (
    <main className="relative h-[100dvh] w-full overflow-hidden bg-[#eaf0f6]">
      <PortfolioCanvas avatarGlbUrl={data.site.avatarGlbUrl ?? null} />
      <NavigationHud site={data.site} />
      <HeroOverlay site={data.site} />
      <AiOrbGuide data={data} />
      <SectionDrawer data={data} />
      <CommandPalette data={data} mode="3d" />
    </main>
  );
}
