"use client";

import { useState } from "react";
import { RotateCcw, StepForward } from "lucide-react";

const TRACE_ROWS = [
  { line: 1, index: "—", value: "—", total: "0", max: "0", output: "—", note: "Initialise Total ← 0 and Max ← 0." },
  { line: 3, index: "1", value: "4", total: "4", max: "4", output: "—", note: "Iteration 1: add 4 to Total (4); 4 > 0 so Max ← 4." },
  { line: 3, index: "2", value: "9", total: "13", max: "9", output: "—", note: "Iteration 2: add 9 to Total (13); 9 > 4 so Max ← 9." },
  { line: 3, index: "3", value: "6", total: "19", max: "9", output: "—", note: "Iteration 3: add 6 to Total (19); 6 is not > 9 so Max stays 9." },
  { line: 3, index: "4", value: "11", total: "30", max: "11", output: "—", note: "Iteration 4: add 11 to Total (30); 11 > 9 so Max ← 11." },
  { line: 8, index: "—", value: "—", total: "30", max: "11", output: "30, 11", note: "Loop ends. Output Total (30) and Max (11)." },
];

export function TraceTableSimulator() {
  const [visibleCount, setVisibleCount] = useState(1);
  const current = TRACE_ROWS[visibleCount - 1];

  return (
    <div className="rounded-xl border border-slate-200 bg-white/95 p-4 text-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-900">
            Pseudocode trace table stepper
          </h4>
          <p className="text-xs text-slate-600">
            Input list: <span className="font-mono">[4, 9, 6, 11]</span>
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              setVisibleCount((prev) => (prev < TRACE_ROWS.length ? prev + 1 : 1))
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f766e] px-2.5 py-1.5 text-xs font-medium text-white hover:bg-[#0d655e]"
          >
            <StepForward className="h-3.5 w-3.5" />
            {visibleCount < TRACE_ROWS.length ? "Trace next row" : "Restart"}
          </button>
          <button
            type="button"
            onClick={() => setVisibleCount(1)}
            className="inline-flex items-center rounded-lg border border-slate-200 px-2 py-1.5 text-xs text-slate-700 hover:bg-slate-50"
            aria-label="Reset trace table"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-3 font-mono text-[11px] leading-relaxed text-slate-100">
{`1  Total ← 0 ; Max ← 0
2  FOR Index ← 1 TO 4
3      INPUT Value
4      Total ← Total + Value
5      IF Value > Max THEN Max ← Value
6  NEXT Index
8  OUTPUT Total, Max`}
      </pre>

      <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full text-left font-mono text-[11px]">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="px-2.5 py-1.5">Index</th>
              <th className="px-2.5 py-1.5">Value</th>
              <th className="px-2.5 py-1.5">Total</th>
              <th className="px-2.5 py-1.5">Max</th>
              <th className="px-2.5 py-1.5">Output</th>
            </tr>
          </thead>
          <tbody>
            {TRACE_ROWS.slice(0, visibleCount).map((row, idx) => (
              <tr
                key={idx}
                className={
                  idx === visibleCount - 1
                    ? "bg-[#ccfbf1]/50 font-semibold text-[#134e4a]"
                    : "border-t border-slate-100 text-slate-700"
                }
              >
                <td className="px-2.5 py-1.5">{row.index}</td>
                <td className="px-2.5 py-1.5">{row.value}</td>
                <td className="px-2.5 py-1.5">{row.total}</td>
                <td className="px-2.5 py-1.5">{row.max}</td>
                <td className="px-2.5 py-1.5">{row.output}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-2.5 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-700">
        {current.note}
      </p>
    </div>
  );
}
