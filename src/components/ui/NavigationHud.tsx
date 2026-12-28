"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Compass, FileText, LayoutList, Sparkles } from "lucide-react";
import type { SiteContent } from "@/types/portfolio";
import { STATIONS, STATION_MAP } from "@/lib/stations";
import { usePortfolioStore } from "@/store/usePortfolioStore";

export function NavigationHud({ site }: { site: SiteContent }) {
  const activeStation = usePortfolioStore((s) => s.activeStation);
  const heroDismissed = usePortfolioStore((s) => s.heroDismissed);
  const exploreMode = usePortfolioStore((s) => s.exploreMode);
  const drawerOpen = usePortfolioStore((s) => s.drawerOpen);
  const goToStation = usePortfolioStore((s) => s.goToStation);
  const showHero = usePortfolioStore((s) => s.showHero);
  const toggleExploreMode = usePortfolioStore((s) => s.toggleExploreMode);
  const toggleAiGuide = usePortfolioStore((s) => s.toggleAiGuide);
  const closeDrawer = usePortfolioStore((s) => s.closeDrawer);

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
        goToStation(match.id, match.id !== "hub");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeDrawer, goToStation]);

  const barSurface = isDark
    ? "border-slate-700/70 bg-slate-900/78 text-slate-100"
    : "border-slate-900/10 bg-white/85 text-[#141d2e]";

  return (
    <>
      {/* Top Bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-2 p-3 sm:p-5">
        <button
          type="button"
          onClick={showHero}
          className={`pointer-events-auto rounded-full border px-3.5 py-1.5 font-display text-sm font-semibold shadow-sm backdrop-blur-md transition ${barSurface}`}
        >
          {site.name}
        </button>

        <nav
          aria-label="Portfolio utility controls"
          className={`pointer-events-auto flex items-center gap-1 rounded-full border p-1 shadow-sm backdrop-blur-md ${barSurface}`}
        >
          <button
            type="button"
            onClick={toggleAiGuide}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#2563eb] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-blue-500"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Ask AI orb</span>
          </button>

          <button
            type="button"
            onClick={toggleExploreMode}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium transition ${
              exploreMode
                ? "bg-emerald-600 text-white"
                : isDark
                  ? "text-slate-200 hover:bg-slate-800"
                  : "text-slate-700 hover:bg-slate-100"
            }`}
            title="Toggle WASD free-walk mode"
          >
            <Compass className="h-3.5 w-3.5" />
            <span className="hidden md:inline">
              {exploreMode ? "Walking (WASD)" : "Explore"}
            </span>
          </button>

          <Link
            href="/plain"
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium transition ${
              isDark
                ? "text-slate-200 hover:bg-slate-800"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            <LayoutList className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Plain view</span>
          </Link>

          <Link
            href="/cv"
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium transition ${
              isDark
                ? "text-slate-200 hover:bg-slate-800"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">CV</span>
          </Link>
        </nav>
      </header>

      {/* Free-walk hint pill */}
      {exploreMode && (
        <div className="pointer-events-none fixed left-1/2 top-16 z-20 -translate-x-1/2 rounded-full border border-emerald-500/40 bg-slate-900/90 px-4 py-1.5 text-xs font-medium text-emerald-200 shadow-lg backdrop-blur-md">
          Use WASD or Arrow keys to walk · Press E near a station to open
        </div>
      )}

      {/* Hub Skill Cloud (slim strip above bottom dock so 3D stations stay completely unobstructed) */}
      {heroDismissed && activeStation === "hub" && !drawerOpen && !exploreMode && (
        <aside
          aria-label="Core skill cloud"
          className="pointer-events-none fixed inset-x-0 bottom-[4.5rem] z-20 hidden justify-center px-4 md:flex"
        >
          <div className="pointer-events-auto flex max-w-3xl flex-wrap items-center justify-center gap-1.5 rounded-full border border-slate-900/10 bg-white/82 px-3.5 py-1.5 shadow-sm backdrop-blur-md">
            <span className="mr-1 text-[11px] font-semibold text-[#141d2e]">
              Skills
            </span>
            {["Python", "TypeScript", "PyTorch", "Next.js", "FastAPI", "PostgreSQL", "Docker", "Cloudflare", "n8n", "Cambridge CS"].map((skill) => (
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

      {/* Bottom Floating Navigation Dock */}
      <nav
        aria-label="Studio stations"
        className="pointer-events-none fixed inset-x-0 bottom-3 z-20 flex justify-center px-3 sm:bottom-5"
      >
        <div
          className={`pointer-events-auto no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full border p-1.5 shadow-lg backdrop-blur-md ${barSurface}`}
        >
          {STATIONS.map((st) => {
            const isActive = activeStation === st.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => goToStation(st.id, st.id !== "hub")}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? "text-white shadow-sm"
                    : isDark
                      ? "text-slate-200 hover:bg-slate-800"
                      : "text-slate-700 hover:bg-slate-100"
                }`}
                style={isActive ? { backgroundColor: st.accentColor } : undefined}
              >
                {st.shortLabel}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
