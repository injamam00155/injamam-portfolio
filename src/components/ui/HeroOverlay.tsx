"use client";

import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import type { SiteContent } from "@/types/portfolio";
import { usePortfolioStore } from "@/store/usePortfolioStore";

export function HeroOverlay({ site }: { site: SiteContent }) {
  const heroDismissed = usePortfolioStore((s) => s.heroDismissed);
  const goToStation = usePortfolioStore((s) => s.goToStation);
  const dismissHero = usePortfolioStore((s) => s.dismissHero);

  if (heroDismissed) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-5 sm:p-8">
      <div />

      <div className="pointer-events-auto max-h-[calc(100dvh-2.5rem)] max-w-xl overflow-y-auto rounded-2xl border border-slate-900/10 bg-white/88 p-5 shadow-xl backdrop-blur-md sm:p-8">
        <div className="flex items-center gap-3.5">
          {site.portrait && (
            <img
              src={site.portrait}
              alt={site.name}
              className="h-14 w-14 rounded-full border border-slate-200 object-cover shadow-sm"
            />
          )}
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#141d2e] sm:text-4xl">
            {site.name}
          </h1>
        </div>
        <p className="mt-2 font-display text-lg font-medium leading-snug text-[#1e293b] sm:text-xl">
          {site.headline}
        </p>
        <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-[#4c5b75]">
          {site.subheadline}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => goToStation("fde", true)}
            className="rounded-full bg-[#141d2e] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#1e293b]"
          >
            {site.heroCtaPrimary}
          </button>
          <a
            href={site.cvPdfUrl ?? "/cv"}
            download={site.cvPdfUrl ? "Injamam_ul_Haque_CV.pdf" : undefined}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#141d2e] transition hover:bg-slate-50"
          >
            <FileText className="h-4 w-4" />
            {site.heroCtaSecondary}
          </a>
          <button
            type="button"
            onClick={dismissHero}
            className="rounded-full px-3 py-2 text-sm font-medium text-[#2563eb] hover:bg-blue-50"
          >
            Explore 3D map
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3 text-xs text-[#4c5b75]">
          <Link
            href="/plain"
            className="inline-flex items-center gap-1 font-medium text-[#141d2e] underline-offset-2 hover:underline"
          >
            {site.heroSkipLabel} (open plain view)
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <span>
            {site.location} ·{" "}
            <span className="sm:hidden">Tap floor or station to walk</span>
            <span className="hidden sm:inline">Keys 1–8 jump stations</span>
          </span>
        </div>
      </div>

      <div />
    </div>
  );
}
