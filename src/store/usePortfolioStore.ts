import { create } from "zustand";
import type { StationId } from "@/types/portfolio";

export interface LiveServiceStatus {
  id: string;
  name: string;
  host: string;
  ok: boolean;
  statusCode: number;
  latencyMs: number;
}

export interface FleetStatusPayload {
  checkedAt: string;
  services: LiveServiceStatus[];
}

export type AvatarOutfitMode = "auto" | "casual" | "formal" | "builder";

interface PortfolioState {
  activeStation: StationId;
  drawerOpen: boolean;
  heroDismissed: boolean;
  exploreMode: boolean;
  aiGuideOpen: boolean;
  commandPaletteOpen: boolean;
  hoveredStation: StationId | null;
  credentialsSubTab: "about" | "experience" | "credentials";
  soundEnabled: boolean;
  cameraVersion: number;
  activeBidnetLayer: number | null;
  drawerAnchor: string | null;
  liveStatus: FleetStatusPayload | null;
  walkTarget: [number, number] | null;
  avatarOutfit: AvatarOutfitMode;
  goToStation: (id: StationId, openDrawer?: boolean, anchor?: string | null) => void;
  openDrawer: (id?: StationId) => void;
  closeDrawer: () => void;
  dismissHero: () => void;
  showHero: () => void;
  toggleExploreMode: () => void;
  toggleAiGuide: () => void;
  setAiGuideOpen: (open: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  toggleCommandPalette: () => void;
  setHoveredStation: (id: StationId | null) => void;
  setCredentialsSubTab: (tab: "about" | "experience" | "credentials") => void;
  toggleSound: () => void;
  resetCameraView: () => void;
  setActiveBidnetLayer: (idx: number | null) => void;
  setDrawerAnchor: (anchor: string | null) => void;
  setLiveStatus: (payload: FleetStatusPayload) => void;
  setWalkTarget: (pos: [number, number] | null) => void;
  cycleAvatarOutfit: () => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  activeStation: "hub",
  drawerOpen: false,
  heroDismissed: false,
  exploreMode: false,
  aiGuideOpen: false,
  commandPaletteOpen: false,
  hoveredStation: null,
  credentialsSubTab: "credentials",
  soundEnabled: false,
  cameraVersion: 0,
  activeBidnetLayer: null,
  drawerAnchor: null,
  liveStatus: null,
  walkTarget: null,
  avatarOutfit: "auto",
  goToStation: (id, openDrawer = true, anchor = null) =>
    set((state) => ({
      activeStation: id,
      heroDismissed: true,
      drawerOpen: id === "hub" ? false : openDrawer,
      exploreMode: false,
      cameraVersion: state.cameraVersion + 1,
      drawerAnchor: anchor,
      walkTarget: null,
    })),
  openDrawer: (id) =>
    set((state) => ({
      activeStation: id ?? state.activeStation,
      heroDismissed: true,
      drawerOpen: (id ?? state.activeStation) !== "hub",
    })),
  closeDrawer: () => set({ drawerOpen: false, drawerAnchor: null }),
  dismissHero: () => set({ heroDismissed: true }),
  showHero: () =>
    set((state) => ({
      heroDismissed: false,
      drawerOpen: false,
      activeStation: "hub",
      exploreMode: false,
      cameraVersion: state.cameraVersion + 1,
    })),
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
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
  toggleCommandPalette: () =>
    set((state) => ({ commandPaletteOpen: !state.commandPaletteOpen })),
  setHoveredStation: (id) => set({ hoveredStation: id }),
  setCredentialsSubTab: (tab) => set({ credentialsSubTab: tab }),
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  resetCameraView: () => set((state) => ({ cameraVersion: state.cameraVersion + 1 })),
  setActiveBidnetLayer: (idx) => set({ activeBidnetLayer: idx }),
  setDrawerAnchor: (anchor) => set({ drawerAnchor: anchor }),
  setLiveStatus: (payload) => set({ liveStatus: payload }),
  setWalkTarget: (pos) => set({ walkTarget: pos }),
  cycleAvatarOutfit: () =>
    set((state) => {
      const order: AvatarOutfitMode[] = ["auto", "casual", "formal", "builder"];
      const idx = order.indexOf(state.avatarOutfit);
      return { avatarOutfit: order[(idx + 1) % order.length] };
    }),
}));
