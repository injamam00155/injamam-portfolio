"use client";

import { useState } from "react";
import { Loader2, Send, Sparkles, X } from "lucide-react";
import type { PortfolioData, StationId } from "@/types/portfolio";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { playChime } from "@/lib/sound";

interface OrbReply {
  question: string;
  answer: string;
  station: StationId;
  stationLabel: string;
  drawerAnchor: string | null;
  matchedTitles: string[];
  mode: "live-llm" | "local";
}

const PRESETS = [
  "Walk me through CNN-BIDNet",
  "What does he deploy on?",
  "Launch the teaching simulators",
  "What AI systems has he built?",
  "Show education & certifications",
];

const STATION_PRESETS: Partial<Record<StationId, string[]>> = {
  teaching: [
    "Launch the teaching simulators",
    "What Cambridge CS levels does he teach?",
  ],
  research: [
    "Walk me through CNN-BIDNet",
    "Summarize his IEEE Access papers",
  ],
  fde: [
    "What AI systems has he built?",
    "Tell me about ILI CMS & Question Bank",
  ],
  foundry: [
    "Show his n8n & automation experiments",
    "What ML prototypes are in Foundry?",
  ],
  deployments: [
    "What does he deploy on?",
    "How does Cloudflare & Caddy route traffic?",
  ],
  credentials: [
    "Show education & certifications",
    "Summarize his industry experience",
  ],
};

export function AiOrbGuide({ data }: { data: PortfolioData }) {
  const aiGuideOpen = usePortfolioStore((s) => s.aiGuideOpen);
  const setAiGuideOpen = usePortfolioStore((s) => s.setAiGuideOpen);
  const goToStation = usePortfolioStore((s) => s.goToStation);
  const activeStation = usePortfolioStore((s) => s.activeStation);
  const soundEnabled = usePortfolioStore((s) => s.soundEnabled);

  const contextualPrompts = STATION_PRESETS[activeStation] ?? [];
  const displayedPresets = [
    ...contextualPrompts,
    ...PRESETS.filter((p) => !contextualPrompts.includes(p)),
  ].slice(0, 5);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [autoWalk, setAutoWalk] = useState(true);
  const [reply, setReply] = useState<OrbReply | null>(null);
  const [history, setHistory] = useState<{ role: "user" | "assistant"; text: string }[]>([]);

  if (!aiGuideOpen) return null;

  const submit = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setLoading(true);
    setInput("");

    try {
      const res = await fetch("/api/orb", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history: history.slice(-6) }),
      });
      if (!res.ok) throw new Error("Failed");
      const json = (await res.json()) as Omit<OrbReply, "question">;
      const fullReply: OrbReply = { question: trimmed, ...json };
      setReply(fullReply);
      setHistory((prev) => [
        ...prev.slice(-4),
        { role: "user", text: trimmed },
        { role: "assistant", text: json.answer },
      ]);
      if (soundEnabled) playChime();
      if (autoWalk) {
        // Walk the 3D avatar to the station immediately while keeping the answer open
        goToStation(json.station, false, json.drawerAnchor);
      }
    } catch {
      setReply({
        question: trimmed,
        answer: `Could not reach the assistant right now. You can jump straight to any station using the bottom dock or contact ${data.site.email}.`,
        station: "fde",
        stationLabel: "AI & Forward Deployed",
        drawerAnchor: null,
        matchedTitles: [],
        mode: "local",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-label="AI Orb Portfolio Guide"
      className="fixed left-4 top-16 z-40 max-h-[calc(100dvh-6rem)] w-[calc(100vw-2rem)] max-w-sm overflow-y-auto rounded-2xl border border-blue-200 bg-white/96 p-4 shadow-2xl backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div>
            <div className="flex items-center gap-1.5 font-display text-sm font-semibold text-slate-900">
              <span>AI Orb guide</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[9px] font-medium ${
                  reply?.mode === "live-llm"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {reply?.mode === "live-llm" ? "AI Live" : "Local Index"}
              </span>
            </div>
            <div className="text-[11px] text-slate-500">
              Ask anything — the avatar guides you there
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setAiGuideOpen(false)}
          aria-label="Close AI Orb guide"
          className="rounded-full p-1 text-slate-500 hover:bg-slate-100"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Auto-walk preference */}
      <label className="mt-2.5 flex cursor-pointer items-center gap-2 text-[11px] text-slate-600">
        <input
          type="checkbox"
          checked={autoWalk}
          onChange={(e) => setAutoWalk(e.target.checked)}
          className="accent-blue-600"
        />
        Auto-walk avatar to matching 3D station
      </label>

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {displayedPresets.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={loading}
            onClick={() => submit(prompt)}
            className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] text-slate-700 hover:border-blue-300 hover:bg-blue-50 disabled:opacity-50"
          >
            {prompt}
          </button>
        ))}
      </div>

      {loading && (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50/60 p-3 text-xs text-blue-700">
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          Searching portfolio & routing avatar...
        </div>
      )}

      {!loading && reply && (
        <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50/70 p-3 text-xs">
          <div className="font-medium text-slate-500">{reply.question}</div>
          <p className="mt-1 leading-relaxed text-slate-800">{reply.answer}</p>
          {reply.matchedTitles.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {reply.matchedTitles.map((title) => (
                <span
                  key={title}
                  className="rounded bg-white/85 px-1.5 py-0.5 text-[10px] font-medium text-blue-800"
                >
                  {title}
                </span>
              ))}
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              goToStation(reply.station, true, reply.drawerAnchor);
              setAiGuideOpen(false);
            }}
            className="mt-2.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600"
          >
            Open {reply.stationLabel}
          </button>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(input);
        }}
        className="mt-3 flex items-center gap-1.5"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about papers, stack, certs..."
          className="flex-1 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          aria-label="Send question"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-50"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}
