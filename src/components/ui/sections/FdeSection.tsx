"use client";

import { ExternalLink } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";

const STATUS_BADGE: Record<ProjectItem["status"], string> = {
  live: "bg-emerald-50 text-emerald-700 border-emerald-200",
  building: "bg-amber-50 text-amber-700 border-amber-200",
  archived: "bg-slate-100 text-slate-600 border-slate-200",
};

export function FdeSection({ projects }: { projects: ProjectItem[] }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold text-slate-900">
          AI and forward deployed engineering
        </h2>
        <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-slate-600">
          Systems built for real schools, coaching teams, and clients — structured as problem, what was built, stack, and practical outcome.
        </p>
      </div>

      <div className="space-y-3.5">
        {projects.map((proj) => (
          <article
            key={proj.slug}
            className="rounded-xl border border-slate-200 bg-white/95 p-4 text-slate-900"
          >
            {proj.images[0] && (
              <div className="mb-3 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                <img
                  src={proj.images[0]}
                  alt={`${proj.title} screenshot`}
                  loading="lazy"
                  className="aspect-video w-full object-cover object-top transition duration-300 hover:scale-[1.02]"
                />
              </div>
            )}
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-slate-900">
                {proj.title}
              </h3>
              <span
                className={`rounded-full border px-2 py-0.5 text-[11px] font-medium capitalize ${STATUS_BADGE[proj.status]}`}
              >
                {proj.status}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {proj.summary}
            </p>

            <dl className="mt-3 space-y-1.5 text-xs leading-relaxed">
              <div>
                <dt className="inline font-semibold text-slate-900">Problem: </dt>
                <dd className="inline text-slate-600">{proj.problem}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-slate-900">Built: </dt>
                <dd className="inline text-slate-600">{proj.built}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-slate-900">Outcome: </dt>
                <dd className="inline text-slate-600">{proj.impact}</dd>
              </div>
            </dl>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {proj.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-cyan-50 px-2 py-0.5 text-[11px] font-medium text-cyan-800"
                >
                  {tech}
                </span>
              ))}
            </div>

            {proj.links.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {proj.links.map((lnk) => (
                  <a
                    key={lnk.url}
                    href={lnk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-slate-800"
                  >
                    {lnk.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            )}

            {proj.permissionToPublish && (
              <p className="mt-2.5 text-[11px] text-slate-400">
                {proj.permissionToPublish}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
