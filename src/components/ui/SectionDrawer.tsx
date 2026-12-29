"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
import { INTERACTIVE_STATIONS, STATION_MAP } from "@/lib/stations";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { playClick } from "@/lib/sound";
import { TeachingSection } from "./sections/TeachingSection";
import { ResearchSection } from "./sections/ResearchSection";
import { FdeSection } from "./sections/FdeSection";
import { FoundrySection } from "./sections/FoundrySection";
import { InfrastructureSection } from "./sections/InfrastructureSection";
import { CredentialsSection } from "./sections/CredentialsSection";
import { ContactSection } from "./sections/ContactSection";

export function SectionDrawer({ data }: { data: PortfolioData }) {
  const activeStation = usePortfolioStore((s) => s.activeStation);
  const drawerOpen = usePortfolioStore((s) => s.drawerOpen);
  const drawerAnchor = usePortfolioStore((s) => s.drawerAnchor);
  const setDrawerAnchor = usePortfolioStore((s) => s.setDrawerAnchor);
  const closeDrawer = usePortfolioStore((s) => s.closeDrawer);
  const goToStation = usePortfolioStore((s) => s.goToStation);
  const soundEnabled = usePortfolioStore((s) => s.soundEnabled);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    if (drawerOpen && drawerAnchor) {
      const targetEl = container.querySelector(`#${drawerAnchor}`);
      if (targetEl instanceof HTMLElement) {
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          setDrawerAnchor(null);
        }, 60);
        return;
      }
    }
    container.scrollTop = 0;
  }, [activeStation, drawerOpen, drawerAnchor, setDrawerAnchor]);

  if (!drawerOpen || activeStation === "hub") return null;

  const st = STATION_MAP[activeStation];
  const dark = st.isDarkMood;
  const fdeProjects = data.projects.filter((p) => p.category === "fde");
  const foundryProjects = data.projects.filter((p) => p.category === "foundry");
  const stationIdx = INTERACTIVE_STATIONS.findIndex((s) => s.id === activeStation);
  const prevStation =
    stationIdx > 0 ? INTERACTIVE_STATIONS[stationIdx - 1] : null;
  const nextStation =
    stationIdx >= 0 && stationIdx < INTERACTIVE_STATIONS.length - 1
      ? INTERACTIVE_STATIONS[stationIdx + 1]
      : null;

  return (
    <aside
      role="dialog"
      aria-label={st.label}
      className={`fixed inset-x-0 bottom-0 top-14 z-30 flex flex-col border-l shadow-2xl backdrop-blur-xl transition-colors sm:inset-x-auto sm:bottom-0 sm:right-0 sm:top-0 sm:w-[540px] sm:max-w-[92vw] lg:w-[600px] ${
        dark
          ? "border-slate-700/70 bg-slate-950/92 text-slate-100"
          : "border-slate-900/10 bg-[#f8fafc]/94 text-[#141d2e]"
      }`}
    >
      <div
        className={`flex items-center justify-between border-b px-5 py-3.5 ${
          dark ? "border-slate-800" : "border-slate-200/90"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: st.accentColor }}
          />
          <div>
            <div className="font-display text-sm font-semibold">{st.label}</div>
            <div
              className={`text-[11px] ${
                dark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              {st.tagline}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={closeDrawer}
          aria-label="Close panel"
          className={`rounded-full p-1.5 transition ${
            dark
              ? "text-slate-300 hover:bg-slate-800"
              : "text-slate-600 hover:bg-slate-200/70"
          }`}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div
        ref={scrollRef}
        className="drawer-scroll flex-1 overflow-y-auto px-5 py-5 pb-24 sm:pb-10"
      >
        {activeStation === "teaching" && (
          <TeachingSection data={data.teaching} />
        )}
        {activeStation === "research" && (
          <ResearchSection data={data.research} dark />
        )}
        {activeStation === "fde" && <FdeSection projects={fdeProjects} />}
        {activeStation === "foundry" && (
          <FoundrySection projects={foundryProjects} dark />
        )}
        {activeStation === "deployments" && (
          <InfrastructureSection data={data.infrastructure} dark />
        )}
        {activeStation === "credentials" && (
          <CredentialsSection
            site={data.site}
            experience={data.experience}
            credentials={data.credentials}
          />
        )}
        {activeStation === "contact" && <ContactSection site={data.site} />}
      </div>

      {/* Guided tour footer */}
      <div
        className={`flex items-center justify-between gap-2 border-t px-5 py-3 text-xs ${
          dark
            ? "border-slate-800 bg-slate-950/90 text-slate-300"
            : "border-slate-200/90 bg-white/85 text-slate-600"
        }`}
      >
        {prevStation ? (
          <button
            type="button"
            onClick={() => {
              if (soundEnabled) playClick();
              goToStation(prevStation.id, true);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium transition ${
              dark ? "hover:bg-slate-800" : "hover:bg-slate-100"
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{prevStation.shortLabel}</span>
          </button>
        ) : (
          <span />
        )}

        <span className="font-mono text-[10px] opacity-60">
          {stationIdx + 1} / {INTERACTIVE_STATIONS.length}
        </span>

        {nextStation ? (
          <button
            type="button"
            onClick={() => {
              if (soundEnabled) playClick();
              goToStation(nextStation.id, true);
            }}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-medium text-white shadow-sm transition hover:opacity-90"
            style={{ backgroundColor: nextStation.accentColor }}
          >
            <span>Next: {nextStation.shortLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (soundEnabled) playClick();
              goToStation("hub", false);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium transition ${
              dark ? "hover:bg-slate-800" : "hover:bg-slate-100"
            }`}
          >
            <span>Back to Hub</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </aside>
  );
}
