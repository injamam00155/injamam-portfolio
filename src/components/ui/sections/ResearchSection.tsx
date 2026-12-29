"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, FileText } from "lucide-react";
import type { ResearchContent } from "@/types/portfolio";

export function ResearchSection({
  data,
  dark = false,
}: {
  data: ResearchContent;
  dark?: boolean;
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyBibtex = async (id: string, bibtex: string) => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback ignored cleanly
    }
  };

  const cardCls = dark
    ? "rounded-xl border border-slate-700/70 bg-slate-900/70 p-4 text-slate-100"
    : "rounded-xl border border-slate-200 bg-white/95 p-4 text-slate-900";
  const mutedCls = dark ? "text-slate-300" : "text-slate-600";
  const headingCls = dark ? "text-white" : "text-slate-900";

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

      {/* Scholarly Metrics */}
      <div className="space-y-1.5">
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: "IEEE Access papers", val: data.metrics.publications },
            { label: "Google Scholar cites", val: data.metrics.googleScholarCitations },
            { label: "Scopus citations", val: data.metrics.scopusCitations },
          ].map((m) => (
            <div key={m.label} className={`${cardCls} !p-3`}>
              <div className="font-display text-xl font-semibold text-indigo-400">
                {m.val}
              </div>
              <div className={`text-[11px] ${mutedCls}`}>{m.label}</div>
            </div>
          ))}
        </div>
        <div className={`font-mono text-[10px] ${mutedCls}`}>
          Citation counts as of Dec 2026
        </div>
      </div>

      {/* Profile Links */}
      <div className="flex flex-wrap gap-2 text-xs">
        {[
          { label: `ORCID: ${data.metrics.orcid}`, url: data.metrics.orcidUrl },
          { label: "Google Scholar", url: data.metrics.scholarUrl },
          { label: "Scopus", url: data.metrics.scopusUrl },
          { label: "ResearchGate", url: data.metrics.researchGateUrl },
        ].map((lnk) => (
          <a
            key={lnk.label}
            href={lnk.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 font-medium transition ${
              dark
                ? "border-indigo-400/35 bg-indigo-500/15 text-indigo-200 hover:bg-indigo-500/25"
                : "border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
            }`}
          >
            {lnk.label}
            <ExternalLink className="h-3 w-3" />
          </a>
        ))}
      </div>

      {/* Papers */}
      <div className="space-y-3.5">
        {data.papers.map((paper) => (
          <article key={paper.id} className={cardCls}>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-medium text-indigo-400">
                {paper.venue}, {paper.date}
              </span>
              <span
                className={`rounded-md px-2 py-0.5 text-[11px] ${
                  dark ? "bg-indigo-500/20 text-indigo-200" : "bg-indigo-50 text-indigo-700"
                }`}
              >
                {paper.role}
              </span>
            </div>
            <h3 className={`mt-1.5 font-display text-base font-semibold ${headingCls}`}>
              {paper.title}
            </h3>
            <p className={`mt-1 text-xs ${mutedCls}`}>{paper.authors}</p>

            <dl className="mt-3 space-y-1.5 text-xs leading-relaxed">
              <div>
                <dt className={`inline font-semibold ${headingCls}`}>Problem: </dt>
                <dd className={`inline ${mutedCls}`}>{paper.problem}</dd>
              </div>
              <div>
                <dt className={`inline font-semibold ${headingCls}`}>Method: </dt>
                <dd className={`inline ${mutedCls}`}>{paper.method}</dd>
              </div>
              <div>
                <dt className={`inline font-semibold ${headingCls}`}>Result: </dt>
                <dd className={`inline ${mutedCls}`}>{paper.result}</dd>
              </div>
            </dl>

            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <a
                href={paper.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500"
              >
                DOI: {paper.doi}
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={paper.ieeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                  dark
                    ? "border-slate-600 text-slate-200 hover:bg-slate-800"
                    : "border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                <FileText className="h-3 w-3" />
                IEEE Xplore
              </a>
              <button
                type="button"
                onClick={() => handleCopyBibtex(paper.id, paper.bibtex)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                  dark
                    ? "border-slate-600 text-slate-200 hover:bg-slate-800"
                    : "border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {copiedId === paper.id ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    Copied BibTeX
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy BibTeX
                  </>
                )}
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Peer Review Credit */}
      <div className={cardCls}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className={`font-display text-sm font-semibold ${headingCls}`}>
            Peer review service — {data.peerReview.journal}
          </h3>
          <span className={`font-mono text-[11px] ${mutedCls}`}>
            {data.peerReview.date}
          </span>
        </div>
        <p className={`mt-1 text-xs leading-relaxed ${mutedCls}`}>
          Reviewed manuscript: “{data.peerReview.manuscript}”. {data.peerReview.recognition}.
        </p>
        <a
          href={data.peerReview.driveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-indigo-400 hover:underline"
        >
          View reviewer certificate
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* Research Interests & Next */}
      <div className={cardCls}>
        <h3 className={`font-display text-sm font-semibold ${headingCls}`}>
          What I want to study next
        </h3>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {data.interests.map((topic) => (
            <span
              key={topic}
              className={`rounded-md px-2 py-0.5 text-xs ${
                dark ? "bg-indigo-500/20 text-indigo-200" : "bg-indigo-50 text-indigo-700"
              }`}
            >
              {topic}
            </span>
          ))}
        </div>
        <p className={`mt-2.5 text-xs leading-relaxed ${mutedCls}`}>
          {data.studyNext}
        </p>
      </div>
    </div>
  );
}
