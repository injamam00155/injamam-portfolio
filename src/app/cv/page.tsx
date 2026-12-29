import Link from "next/link";
import { ArrowLeft, Box } from "lucide-react";
import { loadPortfolioData } from "@/lib/content";
import { PrintButton } from "@/components/ui/PrintButton";

export default function PublicCvPage() {
  const data = loadPortfolioData();
  const fdeProjects = data.projects.filter((p) => p.category === "fde");

  return (
    <div className="min-h-screen bg-[#eef2f6] py-6 px-4 text-slate-900">
      {/* Screen-only toolbar */}
      <div className="print-hidden mx-auto mb-4 flex max-w-3xl flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50"
          >
            <Box className="h-3.5 w-3.5" />
            3D Studio
          </Link>
          <Link
            href="/plain"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Plain View
          </Link>
        </div>
        <div className="flex items-center gap-2">
          {data.site.cvPdfUrl && (
            <a
              href={data.site.cvPdfUrl}
              download="Injamam_ul_Haque_CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50"
            >
              Download PDF
            </a>
          )}
          <PrintButton />
        </div>
      </div>

      {/* Printable A4 Sheet */}
      <article className="print-surface mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <header className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-900">
              {data.site.name}
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-700">
              {data.site.headline}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
              <span>{data.site.location}</span>
              <a href={`mailto:${data.site.email}`} className="hover:underline">
                {data.site.email}
              </a>
              <a href="https://github.com/injamam00155" className="hover:underline">
                github.com/injamam00155
              </a>
              <a href="https://www.linkedin.com/in/injamam00155/" className="hover:underline">
                linkedin.com/in/injamam00155
              </a>
              <a href={data.research.metrics.orcidUrl} className="hover:underline">
                ORCID: {data.research.metrics.orcid}
              </a>
            </div>
          </div>
          {data.site.portrait && (
            <img
              src={data.site.portrait}
              alt={data.site.name}
              className="h-20 w-20 shrink-0 rounded-xl border border-slate-200 object-cover"
            />
          )}
        </header>

        {/* Summary */}
        <section className="mt-5">
          <h2 className="font-display text-sm font-semibold text-slate-900">
            Profile
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-700">
            {data.site.about[0]} {data.site.about[2]}
          </p>
        </section>

        {/* Experience */}
        <section className="mt-5">
          <h2 className="border-b border-slate-200 pb-1 font-display text-sm font-semibold text-slate-900">
            Experience
          </h2>
          <div className="mt-2.5 space-y-2.5">
            {data.experience.timeline.map((item) => (
              <div key={`${item.role}-${item.organization}-${item.period}`}>
                <div className="flex items-baseline justify-between gap-4 text-xs">
                  <span className="font-semibold text-slate-900">
                    {item.role} — {item.organization}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-slate-500">
                    {item.period}
                  </span>
                </div>
                <ul className="mt-0.5 space-y-0.5 text-[11px] leading-relaxed text-slate-700">
                  {item.highlights.map((h, i) => (
                    <li key={i}>• {h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Publications */}
        <section className="mt-5">
          <h2 className="border-b border-slate-200 pb-1 font-display text-sm font-semibold text-slate-900">
            Publications & Peer Review
          </h2>
          <div className="mt-2 space-y-2 text-[11px] leading-relaxed text-slate-700">
            {data.research.papers.map((p) => (
              <div key={p.id}>
                <span className="font-semibold text-slate-900">{p.title}.</span>{" "}
                {p.authors}. <em>{p.venue}</em>, {p.date}, {p.volumePages}. DOI:{" "}
                <a href={p.doiUrl} className="underline">
                  {p.doi}
                </a>{" "}
                ({p.role}).
              </div>
            ))}
            <div>
              <span className="font-semibold text-slate-900">
                Peer Reviewer, {data.research.peerReview.journal}
              </span>{" "}
              ({data.research.peerReview.date}) — {data.research.peerReview.recognition}.
            </div>
          </div>
        </section>

        {/* Selected Systems */}
        <section className="mt-5">
          <h2 className="border-b border-slate-200 pb-1 font-display text-sm font-semibold text-slate-900">
            Selected Systems & Engineering
          </h2>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {fdeProjects.slice(0, 5).map((p) => (
              <div key={p.slug} className="text-[11px] leading-relaxed text-slate-700">
                <span className="font-semibold text-slate-900">{p.title}:</span>{" "}
                {p.summary} ({p.stack.slice(0, 3).join(", ")}).
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-5">
          <h2 className="border-b border-slate-200 pb-1 font-display text-sm font-semibold text-slate-900">
            Education & Language Proficiency
          </h2>
          <div className="mt-2 space-y-1.5 text-xs">
            {data.credentials.education.map((edu) => (
              <div key={edu.qualification} className="flex flex-wrap justify-between gap-2">
                <span>
                  <span className="font-semibold text-slate-900">
                    {edu.qualification}
                  </span>
                  , {edu.institution} ({edu.year})
                </span>
                <span className="font-mono text-[11px] text-slate-700">
                  {edu.result}
                </span>
              </div>
            ))}
            <div className="pt-1 text-[11px] text-slate-700">
              <span className="font-semibold text-slate-900">
                {data.credentials.languageTest.name} ({data.credentials.languageTest.date}):
              </span>{" "}
              Overall {data.credentials.languageTest.overall} ({data.credentials.languageTest.cefr}) —{" "}
              {data.credentials.languageTest.breakdown.map((b) => `${b.skill} ${b.score}`).join(", ")}.
            </div>
          </div>
        </section>

        {/* Certifications & Awards */}
        <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <h2 className="border-b border-slate-200 pb-1 font-display text-sm font-semibold text-slate-900">
              Certifications
            </h2>
            <ul className="mt-2 space-y-1 text-[11px] text-slate-700">
              {data.credentials.certifications.map((c) => (
                <li key={`${c.title}-${c.issuer}`}>
                  •{" "}
                  {c.verifyUrl ? (
                    <a
                      href={c.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-slate-900 underline decoration-slate-300 underline-offset-2 hover:decoration-slate-700"
                    >
                      {c.title}
                    </a>
                  ) : (
                    <span className="font-medium text-slate-900">{c.title}</span>
                  )}{" "}
                  — {c.issuer} ({c.date})
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="border-b border-slate-200 pb-1 font-display text-sm font-semibold text-slate-900">
              Honours & Awards
            </h2>
            <ul className="mt-2 space-y-1 text-[11px] text-slate-700">
              {data.credentials.awards.map((a) => (
                <li key={`${a.title}-${a.year}`}>
                  • <span className="font-medium text-slate-900">{a.title}</span> — {a.issuer} ({a.year})
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mt-5">
          <h2 className="border-b border-slate-200 pb-1 font-display text-sm font-semibold text-slate-900">
            Skills
          </h2>
          <div className="mt-2 space-y-1 text-[11px] text-slate-700">
            {data.site.skillGroups.map((g) => (
              <div key={g.label}>
                <span className="font-semibold text-slate-900">{g.label}:</span>{" "}
                {g.skills.join(", ")}
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-6 border-t border-slate-200 pt-2 text-[10px] text-slate-400">
          Public CV edition — home address, phone number, date of birth, and referees omitted intentionally.
        </footer>
      </article>
    </div>
  );
}
