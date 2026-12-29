"use client";

import { useState } from "react";
import { ExternalLink, Users } from "lucide-react";
import type { ProjectItem, ProjectStatus } from "@/types/portfolio";

type Filter = "all" | ProjectStatus;

export function FoundrySection({
  projects,
  dark = false,
}: {
  projects: ProjectItem[];
  dark?: boolean;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [showAll, setShowAll] = useState(false);

  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.status === filter);
  const visibleProjects =
    showAll || filter !== "all" ? filtered : filtered.slice(0, 4);
  const hasMore = filter === "all" && filtered.length > 4;

  const headingCls = dark ? "text-white" : "text-slate-900";
  const mutedCls = dark ? "text-slate-300" : "text-slate-600";
  const cardCls = dark
    ? "rounded-xl border border-slate-700/70 bg-slate-900/75 p-3.5 text-slate-100"
    : "rounded-xl border border-slate-200 bg-white/95 p-3.5 text-slate-900";

  return (
    <div className="space-y-5">
      <div>
        <h2 className={`font-display text-2xl font-semibold ${headingCls}`}>
          AI Foundry
        </h2>
        <p className={`mt-1.5 max-w-prose text-sm leading-relaxed ${mutedCls}`}>
          Lab experiments, live internal automations, earlier ML notebooks, and archived university builds — kept separate from client case studies.
        </p>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-1.5">
        {(["all", "live", "building", "archived"] as Filter[]).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
              filter === tab
                ? "bg-amber-500 text-slate-950"
                : dark
                  ? "border border-slate-700 bg-slate-800/70 text-slate-200 hover:bg-slate-800"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {visibleProjects.map((proj) => (
          <article key={proj.slug} className={cardCls}>
            {proj.images[0] && (
              <div className="mb-2.5 overflow-hidden rounded-lg border border-slate-700/40 bg-slate-900">
                <img
                  src={proj.images[0]}
                  alt={`${proj.title} preview`}
                  loading="lazy"
                  className="aspect-video w-full object-cover object-top transition duration-300 hover:scale-[1.02]"
                />
              </div>
            )}
            <div className="flex items-start justify-between gap-2">
              <h3 className={`font-display text-sm font-semibold ${headingCls}`}>
                {proj.title}
              </h3>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium capitalize ${
                  proj.status === "live"
                    ? "bg-emerald-500/20 text-emerald-300"
                    : proj.status === "building"
                      ? "bg-amber-500/20 text-amber-300"
                      : dark
                        ? "bg-slate-700 text-slate-300"
                        : "bg-slate-100 text-slate-600"
                }`}
              >
                {proj.status}
              </span>
            </div>

            {proj.isGroupProject && (
              <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-amber-400">
                <Users className="h-3 w-3" />
                Group project
              </div>
            )}

            <p className={`mt-1.5 text-xs leading-relaxed ${mutedCls}`}>
              {proj.summary}
            </p>

            <div className="mt-2.5 flex flex-wrap gap-1">
              {proj.stack.map((tech) => (
                <span
                  key={tech}
                  className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                    dark
                      ? "bg-slate-800 text-slate-200"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>

            {proj.links.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-2">
                {proj.links.map((lnk) => (
                  <a
                    key={lnk.url}
                    href={lnk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 text-xs font-medium hover:underline ${
                      dark ? "text-amber-400" : "text-amber-700"
                    }`}
                  >
                    {lnk.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

      {hasMore && (
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
              dark
                ? "border-slate-700 bg-slate-800/70 text-slate-200 hover:bg-slate-800"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {showAll
              ? "Show fewer projects"
              : `Show all ${filtered.length} lab & university projects`}
          </button>
        </div>
      )}
    </div>
  );
}
