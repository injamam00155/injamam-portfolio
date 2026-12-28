"use client";

import { useState } from "react";
import { ArrowDown, ShieldCheck } from "lucide-react";
import type { InfrastructureContent } from "@/types/portfolio";

export function InfrastructureSection({
  data,
  dark = false,
}: {
  data: InfrastructureContent;
  dark?: boolean;
}) {
  const [selectedStepId, setSelectedStepId] = useState(data.requestFlow[0]?.id ?? "");
  const activeStep =
    data.requestFlow.find((s) => s.id === selectedStepId) ?? data.requestFlow[0];

  const headingCls = dark ? "text-white" : "text-slate-900";
  const mutedCls = dark ? "text-slate-300" : "text-slate-600";
  const cardCls = dark
    ? "rounded-xl border border-slate-700/70 bg-slate-900/75 p-4 text-slate-100"
    : "rounded-xl border border-slate-200 bg-white/95 p-4 text-slate-900";

  return (
    <div className="space-y-5">
      <div>
        <h2 className={`font-display text-2xl font-semibold ${headingCls}`}>
          {data.headline}
        </h2>
        <p className={`mt-1.5 max-w-prose text-sm leading-relaxed ${mutedCls}`}>
          {data.summary}
        </p>
      </div>

      {/* Interactive Request Flow Diagram */}
      <div className={cardCls}>
        <div className="flex items-center justify-between gap-2">
          <h3 className={`font-display text-sm font-semibold ${headingCls}`}>
            Interactive request flow
          </h3>
          <span className={`text-[11px] ${mutedCls}`}>Click any stage</span>
        </div>

        <div className="mt-3 space-y-2">
          {data.requestFlow.map((step, idx) => {
            const isSelected = step.id === activeStep?.id;
            return (
              <div key={step.id} className="flex flex-col items-stretch">
                <button
                  type="button"
                  onClick={() => setSelectedStepId(step.id)}
                  className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition ${
                    isSelected
                      ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                      : dark
                        ? "border-slate-700 bg-slate-800/60 text-slate-200 hover:border-slate-600"
                        : "border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  <span className="font-semibold">{step.label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isSelected
                        ? dark
                          ? "text-emerald-200"
                          : "text-emerald-800"
                        : mutedCls
                    }`}
                  >
                    {step.layer}
                  </span>
                </button>
                {idx < data.requestFlow.length - 1 && (
                  <div className="flex justify-center py-0.5">
                    <ArrowDown className="h-3.5 w-3.5 text-emerald-500/70" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {activeStep && (
          <div
            className={`mt-3 rounded-lg p-3 text-xs leading-relaxed ${
              dark ? "bg-slate-800 text-slate-200" : "bg-emerald-50 text-slate-800"
            }`}
          >
            <div className="font-semibold text-emerald-400">
              {activeStep.label}
            </div>
            <p className="mt-0.5">{activeStep.description}</p>
          </div>
        )}
      </div>

      {/* Hosted stack */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {data.stack.map((item) => (
          <div key={item.name} className={`${cardCls} !p-3`}>
            <div className="flex items-baseline justify-between gap-2">
              <span className={`text-xs font-semibold ${headingCls}`}>
                {item.name}
              </span>
              <span className="text-[10px] text-emerald-400">
                {item.category}
              </span>
            </div>
            <p className={`mt-1 text-xs leading-relaxed ${mutedCls}`}>
              {item.role}
            </p>
          </div>
        ))}
      </div>

      <div
        className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-xs ${
          dark
            ? "border-emerald-500/30 bg-emerald-950/40 text-emerald-200"
            : "border-emerald-200 bg-emerald-50 text-emerald-900"
        }`}
      >
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
        <span>{data.privacyNote}</span>
      </div>
    </div>
  );
}
