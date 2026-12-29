"use client";

import { ExternalLink } from "lucide-react";
import type { TeachingContent } from "@/types/portfolio";
import { VonNeumannSimulator } from "./VonNeumannSimulator";
import { TraceTableSimulator } from "./TraceTableSimulator";

export function TeachingSection({ data }: { data: TeachingContent }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-slate-900">
          {data.headline}
        </h2>
        <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-slate-600">
          {data.summary}
        </p>
      </div>

      {/* Key numbers */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {data.stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white/90 px-4 py-3"
          >
            <div className="font-display text-xl font-semibold text-[#0f766e]">
              {stat.value}
            </div>
            <div className="mt-0.5 text-xs text-slate-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Interactive Classroom Simulators */}
      <div id="simulators" className="scroll-mt-4 space-y-3">
        <h3 className="font-display text-base font-semibold text-slate-900">
          Try the classroom simulators
        </h3>
        <VonNeumannSimulator />
        <TraceTableSimulator />
      </div>

      {/* Roles */}
      <div className="space-y-3">
        <h3 className="font-display text-base font-semibold text-slate-900">
          Schools and coaching
        </h3>
        <div className="space-y-2.5">
          {data.roles.map((role) => (
            <div
              key={`${role.title}-${role.organization}`}
              className="rounded-xl border border-slate-200 bg-white/90 p-3.5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-slate-900">
                  {role.title}
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  {role.period}
                </span>
              </div>
              <div className="text-xs font-medium text-[#0f766e]">
                {role.organization}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {role.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Courses Designed */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {data.coursesDesigned.map((course) => (
          <div
            key={course.title}
            className="rounded-xl border border-slate-200 bg-white/90 p-3.5"
          >
            <div className="text-sm font-semibold text-slate-900">
              {course.title}
            </div>
            <div className="text-xs text-slate-500">{course.audience}</div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {course.description}
            </p>
          </div>
        ))}
      </div>

      {/* Extras */}
      <div className="space-y-2">
        <h3 className="font-display text-base font-semibold text-slate-900">
          Contests and workshops
        </h3>
        <ul className="space-y-1.5">
          {data.extras.map((ex) => (
            <li
              key={ex.title}
              className="rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-xs text-slate-700"
            >
              <span className="font-semibold text-slate-900">{ex.title}:</span>{" "}
              {ex.detail}
              <ExternalLink className="ml-1 inline h-3 w-3 text-transparent" aria-hidden />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
