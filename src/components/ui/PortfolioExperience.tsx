"use client";

import dynamic from "next/dynamic";
import type { PortfolioData } from "@/types/portfolio";
import { HeroOverlay } from "./HeroOverlay";
import { NavigationHud } from "./NavigationHud";
import { SectionDrawer } from "./SectionDrawer";
import { AiOrbGuide } from "./AiOrbGuide";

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
  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#eaf0f6]">
      <PortfolioCanvas />
      <NavigationHud site={data.site} />
      <HeroOverlay site={data.site} />
      <AiOrbGuide data={data} />
      <SectionDrawer data={data} />
    </main>
  );
}
