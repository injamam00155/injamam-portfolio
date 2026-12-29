"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Box,
  Check,
  Compass,
  Copy,
  Cpu,
  FileText,
  FolderGit2,
  LayoutList,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type { PortfolioData, StationId } from "@/types/portfolio";
import { STATIONS } from "@/lib/stations";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { playClick } from "@/lib/sound";

interface CommandItem {
  id: string;
  group: "Sections" | "Projects & Simulators" | "Actions";
  label: string;
  hint?: string;
  keywords?: string;
  shortcut?: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

const PLAIN_ANCHORS: Record<StationId, string> = {
  hub: "#top",
  teaching: "#teaching",
  research: "#research",
  fde: "#fde",
  foundry: "#foundry",
  deployments: "#deployments",
  credentials: "#credentials",
  contact: "#contact",
};

export function CommandPalette({
  data,
  mode = "3d",
}: {
  data: PortfolioData;
  mode?: "3d" | "plain";
}) {
  const router = useRouter();
  const open = usePortfolioStore((s) => s.commandPaletteOpen);
  const setOpen = usePortfolioStore((s) => s.setCommandPaletteOpen);
  const goToStation = usePortfolioStore((s) => s.goToStation);
  const toggleAiGuide = usePortfolioStore((s) => s.toggleAiGuide);
  const soundEnabled = usePortfolioStore((s) => s.soundEnabled);

  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const jumpTo = (station: StationId, anchor: string | null = null) => {
    if (soundEnabled) playClick();
    setOpen(false);
    if (mode === "3d") {
      goToStation(station, station !== "hub", anchor);
    } else {
      const hash = anchor ? `#${anchor}` : PLAIN_ANCHORS[station];
      const el = document.querySelector(hash);
      if (el instanceof HTMLElement) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.site.email);
      setCopiedEmail(true);
      setTimeout(() => {
        setCopiedEmail(false);
        setOpen(false);
      }, 900);
    } catch {
      setOpen(false);
    }
  };

  const items = useMemo<CommandItem[]>(() => {
    const sectionItems: CommandItem[] = STATIONS.map((st) => ({
      id: `station-${st.id}`,
      group: "Sections",
      label: st.label,
      hint: st.tagline,
      keywords: `${st.shortLabel} ${st.tagline}`,
      shortcut: mode === "3d" ? st.shortcut : undefined,
      icon: (
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: st.accentColor }}
        />
      ),
      onSelect: () => jumpTo(st.id),
    }));

    const simulatorItems: CommandItem[] = [
      {
        id: "sim-trace",
        group: "Projects & Simulators",
        label: "Trace Table Simulator",
        hint: "Interactive Cambridge CS dry-run tool",
        keywords: "teaching simulator igcse 0478 pseudocode",
        icon: <Cpu className="h-3.5 w-3.5 text-teal-600" />,
        onSelect: () => jumpTo("teaching", "simulators"),
      },
      {
        id: "sim-von-neumann",
        group: "Projects & Simulators",
        label: "Von Neumann Fetch-Decode-Execute Simulator",
        hint: "Interactive CPU register & bus visualizer",
        keywords: "teaching simulator cpu registers 9618",
        icon: <Cpu className="h-3.5 w-3.5 text-teal-600" />,
        onSelect: () => jumpTo("teaching", "simulators"),
      },
    ];

    const projectItems: CommandItem[] = data.projects.map((p) => ({
      id: `proj-${p.slug}`,
      group: "Projects & Simulators",
      label: p.title,
      hint: p.category === "fde" ? "AI & FDE" : "AI Foundry",
      keywords: `${p.summary} ${p.stack.join(" ")}`,
      icon: <FolderGit2 className="h-3.5 w-3.5 text-cyan-600" />,
      onSelect: () => jumpTo(p.category === "fde" ? "fde" : "foundry"),
    }));

    const actionItems: CommandItem[] = [
      {
        id: "act-copy-email",
        group: "Actions",
        label: copiedEmail ? "Copied email!" : `Copy email (${data.site.email})`,
        hint: "Clipboard",
        keywords: "email contact mail copy",
        icon: copiedEmail ? (
          <Check className="h-3.5 w-3.5 text-emerald-600" />
        ) : (
          <Copy className="h-3.5 w-3.5 text-slate-600" />
        ),
        onSelect: copyEmail,
      },
      {
        id: "act-cv",
        group: "Actions",
        label: "Open Public CV",
        hint: "Printable & PDF",
        keywords: "resume cv pdf download",
        icon: <FileText className="h-3.5 w-3.5 text-slate-600" />,
        onSelect: () => {
          setOpen(false);
          router.push("/cv");
        },
      },
      mode === "3d"
        ? {
            id: "act-ai-orb",
            group: "Actions",
            label: "Ask AI Orb guide",
            hint: "Natural language portfolio search",
            keywords: "ai orb chat assistant search",
            icon: <Sparkles className="h-3.5 w-3.5 text-blue-600" />,
            onSelect: () => {
              setOpen(false);
              toggleAiGuide();
            },
          }
        : {
            id: "act-3d",
            group: "Actions",
            label: "Enter 3D Studio",
            hint: "Interactive Three.js courtyard",
            keywords: "3d world studio avatar",
            icon: <Box className="h-3.5 w-3.5 text-blue-600" />,
            onSelect: () => {
              setOpen(false);
              router.push("/");
            },
          },
      ...(mode === "3d"
        ? [
            {
              id: "act-plain",
              group: "Actions" as const,
              label: "Switch to Plain view",
              hint: "Fast scannable single-page layout",
              keywords: "plain text accessible simple",
              icon: <LayoutList className="h-3.5 w-3.5 text-slate-600" />,
              onSelect: () => {
                setOpen(false);
                router.push("/plain");
              },
            },
          ]
        : []),
    ];

    return [...sectionItems, ...simulatorItems, ...projectItems, ...actionItems];
  }, [copiedEmail, data.projects, data.site.email, mode, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q)) ||
        (item.keywords && item.keywords.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[selectedIdx]) {
      e.preventDefault();
      filtered[selectedIdx].onSelect();
    }
  };

  const groups: CommandItem["group"][] = [
    "Sections",
    "Actions",
    "Projects & Simulators",
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/50 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-2.5 border-b border-slate-200 px-4 py-3">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, project, simulator, or action…"
            className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="drawer-scroll max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-3 py-8 text-center text-xs text-slate-500">
              No matching sections, projects, or actions.
            </div>
          ) : (
            groups.map((groupName) => {
              const groupItems = filtered.filter((i) => i.group === groupName);
              if (groupItems.length === 0) return null;
              return (
                <div key={groupName} className="mb-2 last:mb-0">
                  <div className="px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {groupName}
                  </div>
                  <div className="space-y-0.5">
                    {groupItems.map((item) => {
                      const flatIdx = filtered.indexOf(item);
                      const active = flatIdx === selectedIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIdx(flatIdx)}
                          onClick={item.onSelect}
                          className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs transition ${
                            active
                              ? "bg-blue-50 text-blue-950"
                              : "text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                              {item.icon}
                            </span>
                            <div className="min-w-0">
                              <div className="truncate font-medium">
                                {item.label}
                              </div>
                              {item.hint && (
                                <div className="truncate text-[11px] text-slate-500">
                                  {item.hint}
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            {item.shortcut && (
                              <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
                                {item.shortcut}
                              </kbd>
                            )}
                            {active && (
                              <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2 font-mono text-[10px] text-slate-500">
          <span>↑↓ navigate · ↵ select · esc close</span>
          <span className="inline-flex items-center gap-1">
            <Compass className="h-3 w-3" />
            Quick jump
          </span>
        </div>
      </div>
    </div>
  );
}
