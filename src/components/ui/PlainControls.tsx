"use client";

import { useState } from "react";
import { Check, Copy, Search } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { CommandPalette } from "./CommandPalette";

export function PlainCommandTrigger({ data }: { data: PortfolioData }) {
  const setCommandPaletteOpen = usePortfolioStore(
    (s) => s.setCommandPaletteOpen
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setCommandPaletteOpen(true)}
        aria-label="Open quick jump command palette"
        className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-[#141d2e] transition hover:bg-slate-50"
        title="Quick jump (Ctrl+K / Cmd+K)"
      >
        <Search className="h-3.5 w-3.5 text-slate-500" />
        <span className="hidden sm:inline">Jump</span>
        <kbd className="hidden rounded border border-slate-200 bg-slate-100 px-1 font-mono text-[10px] text-slate-500 sm:inline">
          ⌘K
        </kbd>
      </button>
      <CommandPalette data={data} mode="plain" />
    </>
  );
}

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#141d2e] transition hover:bg-slate-50"
      title={`Copy ${email}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-emerald-600" />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" />
          Copy email
        </>
      )}
    </button>
  );
}
