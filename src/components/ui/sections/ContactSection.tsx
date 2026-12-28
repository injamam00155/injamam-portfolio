"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, ExternalLink, FileText, Mail } from "lucide-react";
import type { SiteContent } from "@/types/portfolio";

export function ContactSection({ site }: { site: SiteContent }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold text-slate-900">
          Contact
        </h2>
        <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-slate-600">
          Open to forward-deployed AI engineering roles, research collaborations, graduate opportunities, and Cambridge CS speaking or advisory work.
        </p>
      </div>

      {/* Primary email box */}
      <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4">
        <div className="text-xs font-medium text-blue-900">Direct email</div>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-blue-800 hover:underline"
          >
            <Mail className="h-4 w-4" />
            {site.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-1 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy email
              </>
            )}
          </button>
        </div>
        <p className="mt-2 text-xs text-slate-600">{site.location}</p>
      </div>

      {/* Profiles Grid */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {site.profiles
          .filter((p) => p.id !== "email")
          .map((profile) => (
            <a
              key={profile.id}
              href={profile.url}
              target={profile.placeholder ? undefined : "_blank"}
              rel={profile.placeholder ? undefined : "noopener noreferrer"}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2.5 text-xs transition hover:border-blue-300"
            >
              <div>
                <div className="font-semibold text-slate-900">
                  {profile.label}
                </div>
                <div className="text-[11px] text-slate-500">
                  {profile.handle}
                </div>
              </div>
              {!profile.placeholder && (
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
              )}
            </a>
          ))}
      </div>

      {/* CV Download & Domains */}
      <div className="flex flex-wrap items-center gap-2.5">
        {site.cvPdfUrl && (
          <a
            href={site.cvPdfUrl}
            download="Injamam_ul_Haque_CV.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-[#141d2e] px-4 py-2 text-xs font-medium text-white hover:bg-slate-800"
          >
            <FileText className="h-3.5 w-3.5" />
            Download PDF CV
          </a>
        )}
        <Link
          href="/cv"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
        >
          View printable CV
        </Link>
        <Link
          href="/plain"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
        >
          View plain portfolio
        </Link>
      </div>

      <p className="text-[11px] leading-relaxed text-slate-500">
        {site.publishChecklistNote}
      </p>
    </div>
  );
}
