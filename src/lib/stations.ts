import type { StationId } from "@/types/portfolio";

export interface StationConfig {
  id: StationId;
  label: string;
  shortLabel: string;
  tagline: string;
  position: [number, number, number];
  avatarStandPos: [number, number, number];
  avatarFacePos: [number, number, number];
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  accentColor: string;
  bgColor: string;
  fogColor: string;
  lightColor: string;
  lightIntensity: number;
  ambientColor: string;
  ambientIntensity: number;
  isDarkMood: boolean;
  shortcut: string;
}

export const STATIONS: StationConfig[] = [
  {
    id: "hub",
    label: "Hub",
    shortLabel: "Hub",
    tagline: "Studio map & skill cloud",
    position: [0, 0, 0],
    avatarStandPos: [0, 0, 0.2],
    avatarFacePos: [0, 0, 5],
    cameraPos: [0.4, 10.6, 15.2],
    cameraTarget: [0, 0.6, 0],
    accentColor: "#2563EB",
    bgColor: "#EAF0F6",
    fogColor: "#EAF0F6",
    lightColor: "#FFF9F0",
    lightIntensity: 2.35,
    ambientColor: "#DCE7F5",
    ambientIntensity: 0.72,
    isDarkMood: false,
    shortcut: "1",
  },
  {
    id: "teaching",
    label: "Teaching & Mentorship",
    shortLabel: "Teaching",
    tagline: "Glenrich, ILI & simulators",
    position: [-5.4, 0, 3.0],
    avatarStandPos: [-3.9, 0, 2.7],
    avatarFacePos: [-5.6, 0, 3.0],
    cameraPos: [-2.2, 4.7, 9.6],
    cameraTarget: [-3.9, 1.0, 2.8],
    accentColor: "#0F766E",
    bgColor: "#F2EDE4",
    fogColor: "#F2EDE4",
    lightColor: "#FFF1DA",
    lightIntensity: 2.6,
    ambientColor: "#E8DDD0",
    ambientIntensity: 0.78,
    isDarkMood: false,
    shortcut: "2",
  },
  {
    id: "research",
    label: "Research & Publications",
    shortLabel: "Research",
    tagline: "IEEE Access & BIDNet layers",
    position: [-5.7, 0, -2.5],
    avatarStandPos: [-4.1, 0, -2.0],
    avatarFacePos: [-5.7, 0, -2.5],
    cameraPos: [-2.0, 4.9, 3.6],
    cameraTarget: [-3.8, 1.15, -2.3],
    accentColor: "#6366F1",
    bgColor: "#171E33",
    fogColor: "#171E33",
    lightColor: "#C7D2FE",
    lightIntensity: 1.9,
    ambientColor: "#312E81",
    ambientIntensity: 0.62,
    isDarkMood: true,
    shortcut: "3",
  },
  {
    id: "fde",
    label: "AI & Forward Deployed",
    shortLabel: "AI & FDE",
    tagline: "Production systems & case studies",
    position: [-1.6, 0, -5.8],
    avatarStandPos: [-1.2, 0, -4.1],
    avatarFacePos: [-1.6, 0, -5.8],
    cameraPos: [1.5, 4.8, 1.1],
    cameraTarget: [-0.2, 1.0, -5.2],
    accentColor: "#0891B2",
    bgColor: "#E6EEF5",
    fogColor: "#E6EEF5",
    lightColor: "#F0F9FF",
    lightIntensity: 2.4,
    ambientColor: "#CBDCEB",
    ambientIntensity: 0.72,
    isDarkMood: false,
    shortcut: "4",
  },
  {
    id: "foundry",
    label: "AI Foundry",
    shortLabel: "Foundry",
    tagline: "Labs, automations & prototypes",
    position: [3.6, 0, -5.1],
    avatarStandPos: [2.6, 0, -3.7],
    avatarFacePos: [3.6, 0, -5.1],
    cameraPos: [6.4, 4.7, 0.9],
    cameraTarget: [4.2, 1.1, -4.6],
    accentColor: "#F59E0B",
    bgColor: "#1F1D24",
    fogColor: "#1F1D24",
    lightColor: "#FDE68A",
    lightIntensity: 2.0,
    ambientColor: "#3F3A47",
    ambientIntensity: 0.62,
    isDarkMood: true,
    shortcut: "5",
  },
  {
    id: "deployments",
    label: "Deployments & Infra",
    shortLabel: "Deployments",
    tagline: "VPS, Docker, Cloudflare & flow",
    position: [5.9, 0, -0.3],
    avatarStandPos: [4.2, 0, -0.2],
    avatarFacePos: [5.9, 0, -0.3],
    cameraPos: [7.8, 5.0, 6.2],
    cameraTarget: [6.1, 1.1, -0.4],
    accentColor: "#10B981",
    bgColor: "#111A26",
    fogColor: "#111A26",
    lightColor: "#A7F3D0",
    lightIntensity: 1.95,
    ambientColor: "#1E3A5F",
    ambientIntensity: 0.6,
    isDarkMood: true,
    shortcut: "6",
  },
  {
    id: "credentials",
    label: "About, Experience & Certs",
    shortLabel: "Credentials",
    tagline: "Story, roles, degrees & awards",
    position: [4.3, 0, 4.5],
    avatarStandPos: [3.0, 0, 3.3],
    avatarFacePos: [4.3, 0, 4.5],
    cameraPos: [6.2, 4.8, 10.7],
    cameraTarget: [4.6, 1.0, 4.0],
    accentColor: "#B45309",
    bgColor: "#EDF0F3",
    fogColor: "#EDF0F3",
    lightColor: "#FFFBEB",
    lightIntensity: 2.45,
    ambientColor: "#E2E6EC",
    ambientIntensity: 0.78,
    isDarkMood: false,
    shortcut: "7",
  },
  {
    id: "contact",
    label: "Contact",
    shortLabel: "Contact",
    tagline: "Email, profiles & public CV",
    position: [-0.3, 0, 5.5],
    avatarStandPos: [-0.2, 0, 3.9],
    avatarFacePos: [-0.3, 0, 5.5],
    cameraPos: [2.2, 4.4, 11.4],
    cameraTarget: [0.6, 0.9, 5.0],
    accentColor: "#1D4ED8",
    bgColor: "#E8EFF8",
    fogColor: "#E8EFF8",
    lightColor: "#EFF6FF",
    lightIntensity: 2.35,
    ambientColor: "#CBD5E1",
    ambientIntensity: 0.76,
    isDarkMood: false,
    shortcut: "8",
  },
];

export const STATION_MAP: Record<StationId, StationConfig> = STATIONS.reduce(
  (acc, station) => {
    acc[station.id] = station;
    return acc;
  },
  {} as Record<StationId, StationConfig>
);

export const INTERACTIVE_STATIONS = STATIONS.filter((s) => s.id !== "hub");
