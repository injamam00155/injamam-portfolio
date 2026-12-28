"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { ExternalLink, Maximize2, Play, RotateCcw, StepForward, X } from "lucide-react";

interface StepState {
  phase: "Fetch" | "Decode" | "Execute";
  pc: number;
  mar: number;
  mdr: string;
  cir: string;
  acc: number;
  note: string;
  activeBus: "address" | "data" | "control" | "alu";
}

const PROGRAM = [
  { addr: 0, code: "LDA 4", meaning: "Load value at address 4 (12) into ACC" },
  { addr: 1, code: "ADD 5", meaning: "Add value at address 5 (8) to ACC" },
  { addr: 2, code: "STO 6", meaning: "Store ACC result (20) into address 6" },
  { addr: 3, code: "HLT", meaning: "Stop execution" },
  { addr: 4, code: "12", meaning: "Data value" },
  { addr: 5, code: "8", meaning: "Data value" },
  { addr: 6, code: "0", meaning: "Result slot" },
];

const STEPS: StepState[] = [
  {
    phase: "Fetch",
    pc: 0,
    mar: 0,
    mdr: "—",
    cir: "—",
    acc: 0,
    activeBus: "address",
    note: "PC (0) is copied into MAR and sent along the address bus to select RAM slot 0.",
  },
  {
    phase: "Fetch",
    pc: 1,
    mar: 0,
    mdr: "LDA 4",
    cir: "LDA 4",
    acc: 0,
    activeBus: "data",
    note: "Instruction 'LDA 4' travels via the data bus into MDR and CIR, and PC increments to 1.",
  },
  {
    phase: "Decode",
    pc: 1,
    mar: 4,
    mdr: "LDA 4",
    cir: "LDA 4",
    acc: 0,
    activeBus: "control",
    note: "Control Unit decodes 'LDA 4' and places operand address 4 into MAR.",
  },
  {
    phase: "Execute",
    pc: 1,
    mar: 4,
    mdr: "12",
    cir: "LDA 4",
    acc: 12,
    activeBus: "alu",
    note: "Value 12 is fetched from RAM[4] into MDR and loaded into the Accumulator (ACC = 12).",
  },
  {
    phase: "Fetch",
    pc: 2,
    mar: 1,
    mdr: "ADD 5",
    cir: "ADD 5",
    acc: 12,
    activeBus: "data",
    note: "Next instruction 'ADD 5' is fetched from RAM[1]; PC increments to 2.",
  },
  {
    phase: "Decode",
    pc: 2,
    mar: 5,
    mdr: "ADD 5",
    cir: "ADD 5",
    acc: 12,
    activeBus: "control",
    note: "Control Unit decodes 'ADD 5' and prepares address 5 for the ALU operand.",
  },
  {
    phase: "Execute",
    pc: 2,
    mar: 5,
    mdr: "8",
    cir: "ADD 5",
    acc: 20,
    activeBus: "alu",
    note: "ALU adds RAM[5] (8) to ACC (12). Accumulator updates to 20.",
  },
  {
    phase: "Fetch",
    pc: 3,
    mar: 2,
    mdr: "STO 6",
    cir: "STO 6",
    acc: 20,
    activeBus: "data",
    note: "Instruction 'STO 6' is fetched from RAM[2]; PC increments to 3.",
  },
  {
    phase: "Execute",
    pc: 3,
    mar: 6,
    mdr: "20",
    cir: "STO 6",
    acc: 20,
    activeBus: "data",
    note: "ACC value (20) is written through MDR into RAM slot 6. Next cycle hits HLT.",
  },
];

export function VonNeumannSimulator() {
  const [stepIdx, setStepIdx] = useState(0);
  const [labOpen, setLabOpen] = useState(false);
  const step = STEPS[stepIdx];
  const storedValue = stepIdx >= STEPS.length - 1 ? "20" : "0";

  const advance = () => {
    setStepIdx((prev) => (prev < STEPS.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white/95 p-4 text-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900">
            Von Neumann Fetch–Decode–Execute simulator
          </h4>
          <p className="text-xs text-slate-600">
            Step through a 4-instruction program:{" "}
            <code className="rounded bg-slate-100 px-1 font-mono text-[11px]">LDA 4</code>,{" "}
            <code className="rounded bg-slate-100 px-1 font-mono text-[11px]">ADD 5</code>,{" "}
            <code className="rounded bg-slate-100 px-1 font-mono text-[11px]">STO 6</code>,{" "}
            <code className="rounded bg-slate-100 px-1 font-mono text-[11px]">HLT</code>.
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={advance}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f766e] px-2.5 py-1.5 text-xs font-medium text-white hover:bg-[#0d655e]"
          >
            {stepIdx < STEPS.length - 1 ? (
              <>
                <StepForward className="h-3.5 w-3.5" />
                Next step
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                Replay
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setStepIdx(0)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1.5 text-xs text-slate-700 hover:bg-slate-50"
            aria-label="Reset Von Neumann simulator"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Phase status bar */}
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        {(["Fetch", "Decode", "Execute"] as const).map((phase) => (
          <span
            key={phase}
            className={`rounded-md px-2 py-0.5 font-medium ${
              step.phase === phase
                ? "bg-[#0f766e] text-white"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            {phase}
          </span>
        ))}
        <span className="ml-auto font-mono text-[11px] text-slate-500">
          Step {stepIdx + 1}/{STEPS.length}
        </span>
      </div>

      {/* Registers + Memory Grid */}
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="mb-2 text-xs font-medium text-slate-700">CPU registers</div>
          <div className="grid grid-cols-2 gap-2 font-mono text-xs">
            {[
              { label: "PC", val: String(step.pc), active: step.activeBus === "address" },
              { label: "MAR", val: String(step.mar), active: step.activeBus === "address" },
              { label: "MDR", val: step.mdr, active: step.activeBus === "data" },
              { label: "CIR", val: step.cir, active: step.activeBus === "control" },
              { label: "ACC", val: String(step.acc), active: step.activeBus === "alu" },
            ].map((reg) => (
              <div
                key={reg.label}
                className={`flex items-center justify-between rounded-md border px-2 py-1.5 ${
                  reg.active
                    ? "border-[#0f766e] bg-[#ccfbf1]/50 text-[#134e4a]"
                    : "border-slate-200 bg-white text-slate-800"
                }`}
              >
                <span className="text-[11px] font-semibold">{reg.label}</span>
                <span>{reg.val}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="mb-2 text-xs font-medium text-slate-700">Main memory (RAM)</div>
          <div className="space-y-1 font-mono text-[11px]">
            {PROGRAM.map((cell) => {
              const isHighlighted = step.mar === cell.addr;
              const displayed = cell.addr === 6 ? storedValue : cell.code;
              return (
                <div
                  key={cell.addr}
                  className={`flex items-center justify-between rounded px-2 py-0.5 ${
                    isHighlighted
                      ? "bg-[#0f766e] text-white"
                      : "bg-white text-slate-700"
                  }`}
                >
                  <span>[{cell.addr}]</span>
                  <span>{displayed}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <p className="mt-3 rounded-lg bg-slate-100 px-3 py-2 text-xs leading-relaxed text-slate-700">
        {step.note}
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
        <button
          type="button"
          onClick={() => setLabOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#0f766e]/30 bg-[#0f766e]/10 px-3 py-1.5 text-xs font-medium text-[#0f766e] hover:bg-[#0f766e]/20"
        >
          <Maximize2 className="h-3.5 w-3.5" />
          Launch full Von Neumann lab
        </button>
        <a
          href="/simulators/von-neumann.html"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-slate-800"
        >
          Open in new tab
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {labOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-label="Full Von Neumann Simulator Lab"
            className="fixed inset-0 z-[100] flex flex-col bg-slate-950/95 p-3 backdrop-blur-sm sm:p-6"
          >
            <div className="mb-2 flex items-center justify-between text-white">
              <div>
                <div className="font-display text-sm font-semibold">
                  Von Neumann Architecture Lab
                </div>
                <div className="text-[11px] text-slate-400">
                  Full interactive CPU, buses, registers, RAM & I/O simulator
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/simulators/von-neumann.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-200 hover:bg-slate-800"
                >
                  New tab
                  <ExternalLink className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setLabOpen(false)}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
                >
                  <X className="h-3.5 w-3.5" />
                  Close
                </button>
              </div>
            </div>
            <iframe
              src="/simulators/von-neumann.html"
              title="Full Von Neumann Simulator"
              className="h-full w-full flex-1 rounded-xl border border-slate-800 bg-[#04080d]"
            />
          </div>,
          document.body
        )}
    </div>
  );
}
