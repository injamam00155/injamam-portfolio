"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, FileText } from "lucide-react";
import type { SiteContent } from "@/types/portfolio";
import { usePortfolioStore } from "@/store/usePortfolioStore";

export function HeroOverlay({ site }: { site: SiteContent }) {
  const heroDismissed = usePortfolioStore((s) => s.heroDismissed);
  const goToStation = usePortfolioStore((s) => s.goToStation);
  const dismissHero = usePortfolioStore((s) => s.dismissHero);
  const [copied, setCopied] = useState(false);

  if (heroDismissed) return null;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-end p-4 pb-20 sm:p-8 sm:pb-24">
      <div className="pointer-events-auto max-w-lg rounded-2xl border border-slate-900/10 bg-white/90 p-5 shadow-xl backdrop-blur-md sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {site.portrait && (
              <img
                src={site.portrait}
                alt={site.name}
                className="h-12 w-12 rounded-full border border-slate-200 object-cover shadow-sm sm:h-14 sm:w-14"
              />
            )}
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                CS Educator · AI Builder
              </span>
              <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#141d2e] sm:text-3xl">
                {site.name}
              </h1>
            </div>
          </div>
        </div>

        <p className="mt-2.5 font-display text-base font-medium leading-snug text-[#1e293b] sm:text-lg">
          {site.headline}
        </p>
        <p className="mt-1.5 max-w-prose text-xs leading-relaxed text-[#4c5b75] sm:text-sm">
          {site.subheadline}
        </p>

        {/* Compact impact strip */}
        <div className="mt-3.5 grid grid-cols-3 gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2">
          <div>
            <div className="font-display text-sm font-semibold text-[#141d2e]">
              2 papers
            </div>
            <div className="font-mono text-[10px] text-slate-500">IEEE Access</div>
          </div>
          <div>
            <div className="font-display text-sm font-semibold text-[#141d2e]">
              60+ cites
            </div>
            <div className="font-mono text-[10px] text-slate-500">Google Scholar</div>
          </div>
          <div>
            <div className="font-display text-sm font-semibold text-[#141d2e]">
              7+ yrs
            </div>
            <div className="font-mono text-[10px] text-slate-500">CS Teaching</div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => goToStation("fde", true)}
            className="rounded-full bg-[#141d2e] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#1e293b] sm:px-5 sm:text-sm"
          >
            {site.heroCtaPrimary}
          </button>
          <a
            href={site.cvPdfUrl ?? "/cv"}
            download={site.cvPdfUrl ? "Injamam_ul_Haque_CV.pdf" : undefined}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-[#141d2e] transition hover:bg-slate-50 sm:text-sm"
          >
            <FileText className="h-3.5 w-3.5" />
            {site.heroCtaSecondary}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-[#141d2e] transition hover:bg-slate-50 sm:text-sm"
            title={`Copy ${site.email}`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy email
              </>
            )}
          </button>
          <button
            type="button"
            onClick={dismissHero}
            className="rounded-full px-3 py-2 text-xs font-medium text-[#2563eb] hover:bg-blue-50 sm:text-sm"
          >
            Explore 3D map
          </button>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-2.5 text-xs text-[#4c5b75]">
          <Link
            href="/plain"
            className="inline-flex items-center gap-1 font-medium text-[#141d2e] underline-offset-2 hover:underline"
          >
            {site.heroSkipLabel} (open plain view)
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <span className="font-mono text-[11px]">{site.location} · Keys 1–8 · ⌘K</span>
        </div>
      </div>
    </div>
  );
}
