import { create } from "zustand";
import type { StationId } from "@/types/portfolio";

interface PortfolioState {
  activeStation: StationId;
  drawerOpen: boolean;
  heroDismissed: boolean;
  exploreMode: boolean;
  aiGuideOpen: boolean;
  hoveredStation: StationId | null;
  credentialsSubTab: "about" | "experience" | "credentials";
  goToStation: (id: StationId, openDrawer?: boolean) => void;
  openDrawer: (id?: StationId) => void;
  closeDrawer: () => void;
  dismissHero: () => void;
  showHero: () => void;
  toggleExploreMode: () => void;
  toggleAiGuide: () => void;
  setAiGuideOpen: (open: boolean) => void;
  setHoveredStation: (id: StationId | null) => void;
  setCredentialsSubTab: (tab: "about" | "experience" | "credentials") => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  activeStation: "hub",
  drawerOpen: false,
  heroDismissed: false,
  exploreMode: false,
  aiGuideOpen: false,
  hoveredStation: null,
  credentialsSubTab: "credentials",
  goToStation: (id, openDrawer = true) =>
    set({
      activeStation: id,
      heroDismissed: true,
      drawerOpen: id === "hub" ? false : openDrawer,
      exploreMode: false,
    }),
  openDrawer: (id) =>
    set((state) => ({
      activeStation: id ?? state.activeStation,
      heroDismissed: true,
      drawerOpen: (id ?? state.activeStation) !== "hub",
    })),
  closeDrawer: () => set({ drawerOpen: false }),
  dismissHero: () => set({ heroDismissed: true }),
  showHero: () =>
    set({
      heroDismissed: false,
      drawerOpen: false,
      activeStation: "hub",
      exploreMode: false,
    }),
  toggleExploreMode: () =>
    set((state) => ({
      exploreMode: !state.exploreMode,
      heroDismissed: true,
      drawerOpen: false,
    })),
  toggleAiGuide: () =>
    set((state) => ({
      aiGuideOpen: !state.aiGuideOpen,
      heroDismissed: true,
    })),
  setAiGuideOpen: (open) => set({ aiGuideOpen: open }),
  setHoveredStation: (id) => set({ hoveredStation: id }),
  setCredentialsSubTab: (tab) => set({ credentialsSubTab: tab }),
}));
