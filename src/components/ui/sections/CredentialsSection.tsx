"use client";

import { useState } from "react";
import { ExternalLink, Award, GraduationCap } from "lucide-react";
import type {
  CredentialsContent,
  ExperienceContent,
  SiteContent,
} from "@/types/portfolio";
import { usePortfolioStore } from "@/store/usePortfolioStore";

export function CredentialsSection({
  site,
  experience,
  credentials,
  showAllSections = false,
  includeAbout = true,
}: {
  site: SiteContent;
  experience: ExperienceContent;
  credentials: CredentialsContent;
  showAllSections?: boolean;
  includeAbout?: boolean;
}) {
  const subTab = usePortfolioStore((s) => s.credentialsSubTab);
  const setSubTab = usePortfolioStore((s) => s.setCredentialsSubTab);
  const [showAllCerts, setShowAllCerts] = useState(false);

  const visibleCerts = showAllCerts
    ? credentials.certifications
    : credentials.certifications.slice(0, 6);
  const hasMoreCerts = credentials.certifications.length > 6;

  const showAbout = includeAbout && (showAllSections || subTab === "about");
  const showExperience = showAllSections || subTab === "experience";
  const showCredentials = showAllSections || subTab === "credentials";

  return (
    <div className="space-y-5">
      {!showAllSections && (
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "about" as const, label: "About" },
            { id: "experience" as const, label: "Experience" },
            { id: "credentials" as const, label: "Education, certs & awards" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                subTab === tab.id
                  ? "bg-[#141d2e] text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {showAbout && (
        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            About
          </h2>
          <div className="rounded-xl border border-slate-200 bg-white/95 p-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              {site.portrait && (
                <img
                  src={site.portrait}
                  alt={site.name}
                  className="h-28 w-28 shrink-0 rounded-2xl border border-slate-200 object-cover shadow-sm"
                />
              )}
              <div className="space-y-3">
                {site.about.map((para, i) => (
                  <p
                    key={i}
                    className="max-w-prose text-sm leading-relaxed text-slate-700"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {showExperience && (
        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            {experience.headline}
          </h2>
          <div className="space-y-2.5">
            {experience.timeline.map((item) => (
              <div
                key={`${item.role}-${item.organization}-${item.period}`}
                className="rounded-xl border border-slate-200 bg-white/95 p-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {item.role}
                  </h3>
                  <span className="font-mono text-[11px] text-slate-500">
                    {item.period}
                  </span>
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-medium text-amber-800">
                    {item.organization}
                  </span>
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600">
                    {item.type}
                  </span>
                </div>
                <ul className="mt-2 space-y-1 text-xs leading-relaxed text-slate-600">
                  {item.highlights.map((h, i) => (
                    <li key={i}>• {h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <h3 className="font-display text-base font-semibold text-slate-900">
              Leadership and volunteering
            </h3>
            <div className="mt-2 space-y-2">
              {experience.leadership.map((lead) => (
                <div
                  key={`${lead.role}-${lead.organization}`}
                  className="rounded-lg border border-slate-200 bg-white/85 px-3 py-2 text-xs"
                >
                  <div className="flex flex-wrap justify-between gap-1 font-semibold text-slate-900">
                    <span>
                      {lead.role} — {lead.organization}
                    </span>
                    <span className="font-mono text-[11px] font-normal text-slate-500">
                      {lead.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-slate-600">{lead.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {showCredentials && (
        <section className="space-y-5">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              {credentials.headline}
            </h2>
          </div>

          {/* Education */}
          <div className="space-y-2.5">
            <h3 className="inline-flex items-center gap-1.5 font-display text-base font-semibold text-slate-900">
              <GraduationCap className="h-4 w-4 text-amber-700" />
              Education
            </h3>
            {credentials.education.map((edu) => (
              <div
                key={edu.qualification}
                className="rounded-xl border border-slate-200 bg-white/95 p-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-sm font-semibold text-slate-900">
                    {edu.qualification}
                  </div>
                  <span className="font-mono text-xs font-semibold text-amber-700">
                    {edu.result}
                  </span>
                </div>
                <div className="text-xs text-slate-600">
                  {edu.institution} ({edu.year})
                  {edu.minor ? ` — ${edu.minor}` : ""}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {edu.detail}
                </p>
                {edu.link && (
                  <a
                    href={edu.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-amber-800 hover:underline"
                  >
                    View certificate
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* IELTS */}
          <div className="rounded-xl border border-slate-200 bg-white/95 p-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-sm font-semibold text-slate-900">
                {credentials.languageTest.name} ({credentials.languageTest.date})
              </span>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-900">
                Overall {credentials.languageTest.overall} ({credentials.languageTest.cefr})
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {credentials.languageTest.breakdown.map((b) => (
                <div
                  key={b.skill}
                  className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-center"
                >
                  <div className="font-mono text-sm font-semibold text-slate-900">
                    {b.score}
                  </div>
                  <div className="text-[11px] text-slate-500">{b.skill}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-2">
            <h3 className="font-display text-base font-semibold text-slate-900">
              Certifications ({credentials.certifications.length})
            </h3>
            <div className="space-y-1.5">
              {visibleCerts.map((cert) => (
                <div
                  key={`${cert.title}-${cert.issuer}`}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white/90 px-3 py-2 text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-900">
                      {cert.title}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {cert.issuer} ({cert.date})
                      {cert.credentialId ? (
                        <span className="ml-1.5 font-mono text-slate-700">
                          ID: {cert.credentialId}
                        </span>
                      ) : null}
                    </div>
                  </div>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-1 text-[11px] font-medium text-amber-800 hover:bg-amber-100"
                    >
                      {cert.verifyLabel ?? "Verify"}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
            {hasMoreCerts && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowAllCerts((v) => !v)}
                  className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  {showAllCerts
                    ? "Show top 6 certifications"
                    : `Show all ${credentials.certifications.length} certifications`}
                </button>
              </div>
            )}
          </div>

          {/* Awards */}
          <div className="space-y-2">
            <h3 className="inline-flex items-center gap-1.5 font-display text-base font-semibold text-slate-900">
              <Award className="h-4 w-4 text-amber-700" />
              Honours and awards
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {credentials.awards.map((award) => (
                <div
                  key={`${award.title}-${award.year}`}
                  className="rounded-lg border border-slate-200 bg-white/90 px-3 py-2 text-xs"
                >
                  <div className="font-semibold text-slate-900">
                    {award.title}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {award.issuer} ({award.year})
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
