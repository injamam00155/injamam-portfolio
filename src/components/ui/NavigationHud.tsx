"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Compass, FileText, LayoutList, RotateCcw, Search, Shirt, Sparkles, Volume2, VolumeX } from "lucide-react";
import type { SiteContent } from "@/types/portfolio";
import { STATIONS, STATION_MAP } from "@/lib/stations";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { playClick } from "@/lib/sound";

export function NavigationHud({ site }: { site: SiteContent }) {
  const activeStation = usePortfolioStore((s) => s.activeStation);
  const hoveredStation = usePortfolioStore((s) => s.hoveredStation);
  const heroDismissed = usePortfolioStore((s) => s.heroDismissed);
  const exploreMode = usePortfolioStore((s) => s.exploreMode);
  const drawerOpen = usePortfolioStore((s) => s.drawerOpen);
  const soundEnabled = usePortfolioStore((s) => s.soundEnabled);
  const avatarOutfit = usePortfolioStore((s) => s.avatarOutfit);
  const goToStation = usePortfolioStore((s) => s.goToStation);
  const showHero = usePortfolioStore((s) => s.showHero);
  const toggleExploreMode = usePortfolioStore((s) => s.toggleExploreMode);
  const toggleAiGuide = usePortfolioStore((s) => s.toggleAiGuide);
  const setCommandPaletteOpen = usePortfolioStore((s) => s.setCommandPaletteOpen);
  const closeDrawer = usePortfolioStore((s) => s.closeDrawer);
  const toggleSound = usePortfolioStore((s) => s.toggleSound);
  const resetCameraView = usePortfolioStore((s) => s.resetCameraView);
  const cycleAvatarOutfit = usePortfolioStore((s) => s.cycleAvatarOutfit);

  const outfitLabel =
    avatarOutfit === "auto"
      ? "Outfit: Auto"
      : avatarOutfit === "casual"
        ? "Outfit: Tee"
        : avatarOutfit === "formal"
          ? "Outfit: Blazer"
          : "Outfit: Hoodie";

  const isDark = STATION_MAP[activeStation].isDarkMood;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "Escape") {
        closeDrawer();
        return;
      }
      const match = STATIONS.find((s) => s.shortcut === e.key);
      if (match) {
        if (soundEnabled) playClick();
        goToStation(match.id, match.id !== "hub");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeDrawer, goToStation, soundEnabled]);

  const barSurface = isDark
    ? "border-slate-700/70 bg-slate-900/78 text-slate-100"
    : "border-slate-900/10 bg-white/85 text-[#141d2e]";

  const iconBtnCls = isDark
    ? "text-slate-200 hover:bg-slate-800"
    : "text-slate-700 hover:bg-slate-100";

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-2 p-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:p-5">
        <button
          type="button"
          onClick={() => {
            if (soundEnabled) playClick();
            showHero();
          }}
          className={`pointer-events-auto whitespace-nowrap rounded-full border px-3 py-1.5 font-display text-xs font-semibold shadow-sm backdrop-blur-md transition sm:px-3.5 sm:text-sm ${barSurface}`}
        >
          {site.name}
        </button>

        <nav
          aria-label="Portfolio utility controls"
          className={`pointer-events-auto flex items-center gap-1 rounded-full border p-1 shadow-sm backdrop-blur-md ${barSurface}`}
        >
          <button
            type="button"
            onClick={() => {
              if (soundEnabled) playClick();
              toggleAiGuide();
            }}
            aria-label="Ask AI orb guide"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#2563eb] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-blue-500"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Ask AI orb</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (soundEnabled) playClick();
              toggleExploreMode();
            }}
            aria-label={exploreMode ? "Exit WASD free-walk mode" : "Toggle WASD free-walk mode"}
            className={`hidden items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium transition md:inline-flex ${
              exploreMode ? "bg-emerald-600 text-white" : iconBtnCls
            }`}
            title="Toggle WASD free-walk mode"
          >
            <Compass className="h-3.5 w-3.5" />
            <span>{exploreMode ? "Walking (WASD)" : "Explore"}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (soundEnabled) playClick();
              cycleAvatarOutfit();
            }}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium transition ${
              avatarOutfit !== "auto" ? "bg-indigo-600 text-white" : iconBtnCls
            }`}
            title="Switch avatar outfit (Auto adapts by zone)"
            aria-label={outfitLabel}
          >
            <Shirt className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">{outfitLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (soundEnabled) playClick();
              resetCameraView();
            }}
            className={`inline-flex items-center justify-center rounded-full p-1.5 transition ${iconBtnCls}`}
            title="Reset camera framing"
            aria-label="Reset camera view"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              toggleSound();
            }}
            className={`inline-flex items-center justify-center rounded-full p-1.5 transition ${
              soundEnabled ? "bg-blue-600/15 text-blue-600" : iconBtnCls
            }`}
            title={soundEnabled ? "Mute subtle UI audio" : "Enable subtle UI audio"}
            aria-label={soundEnabled ? "Mute sound" : "Enable sound"}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              if (soundEnabled) playClick();
              setCommandPaletteOpen(true);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium transition ${iconBtnCls}`}
            title="Quick jump (Ctrl+K / Cmd+K)"
            aria-label="Open quick jump command palette"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Jump</span>
            <kbd className="hidden rounded border border-current/20 px-1 py-0.2 font-mono text-[10px] opacity-70 lg:inline">
              ⌘K
            </kbd>
          </button>

          <Link
            href="/plain"
            aria-label="Open plain view"
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium transition ${iconBtnCls}`}
          >
            <LayoutList className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Plain view</span>
          </Link>

          <Link
            href="/cv"
            aria-label="Open public CV"
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium transition ${iconBtnCls}`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">CV</span>
          </Link>
        </nav>
      </header>

      {exploreMode && (
        <div className="pointer-events-none fixed left-1/2 top-16 z-20 -translate-x-1/2 rounded-full border border-emerald-500/40 bg-slate-900/90 px-4 py-1.5 text-xs font-medium text-emerald-200 shadow-lg backdrop-blur-md">
          Use WASD or Arrow keys to walk · Press E near a station to open
        </div>
      )}

      {hoveredStation && hoveredStation !== activeStation && !drawerOpen && (
        <div className="pointer-events-none fixed inset-x-0 bottom-[4.75rem] z-20 flex justify-center px-4">
          <div className="flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/92 px-3.5 py-1.5 text-xs shadow-md backdrop-blur-md">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: STATION_MAP[hoveredStation].accentColor }}
            />
            <span className="font-display font-semibold text-slate-900">
              {STATION_MAP[hoveredStation].label}
            </span>
            <span className="hidden text-slate-500 sm:inline">
              — {STATION_MAP[hoveredStation].tagline}
            </span>
            <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
              {STATION_MAP[hoveredStation].shortcut}
            </kbd>
          </div>
        </div>
      )}

      {heroDismissed && activeStation === "hub" && !drawerOpen && !exploreMode && !hoveredStation && (
        <aside
          aria-label="Core skill cloud"
          className="pointer-events-none fixed inset-x-0 bottom-[4.5rem] z-20 hidden justify-center px-4 md:flex"
        >
          <div className="pointer-events-auto flex max-w-3xl flex-wrap items-center justify-center gap-1.5 rounded-full border border-slate-900/10 bg-white/82 px-3.5 py-1.5 shadow-sm backdrop-blur-md">
            <span className="mr-1 text-[11px] font-semibold text-[#141d2e]">
              Skills
            </span>
            {[
              "Python",
              "TypeScript",
              "PyTorch",
              "Next.js",
              "FastAPI",
              "PostgreSQL",
              "Docker",
              "Caddy",
              "Cloudflare",
              "n8n",
              "Cambridge CS",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-slate-100/90 px-2 py-0.5 text-[11px] font-medium text-slate-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </aside>
      )}

      <nav
        aria-label="Studio stations"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center px-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-3 sm:pb-5"
      >
        <div
          className={`pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border p-1.5 shadow-lg backdrop-blur-md sm:flex-nowrap sm:rounded-full ${barSurface}`}
        >
          {STATIONS.map((st) => {
            const isActive = activeStation === st.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  if (soundEnabled) playClick();
                  goToStation(st.id, st.id !== "hub");
                }}
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium transition sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs ${
                  isActive ? "text-white shadow-sm" : iconBtnCls
                }`}
                style={isActive ? { backgroundColor: st.accentColor } : undefined}
              >
                <span className="hidden font-mono text-[10px] opacity-65 sm:inline">
                  {st.shortcut}
                </span>
                <span>{st.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
