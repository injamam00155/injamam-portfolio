import Link from "next/link";
import { Box, FileText } from "lucide-react";
import { loadPortfolioData } from "@/lib/content";
import { TeachingSection } from "@/components/ui/sections/TeachingSection";
import { ResearchSection } from "@/components/ui/sections/ResearchSection";
import { FdeSection } from "@/components/ui/sections/FdeSection";
import { FoundrySection } from "@/components/ui/sections/FoundrySection";
import { InfrastructureSection } from "@/components/ui/sections/InfrastructureSection";
import { CredentialsSection } from "@/components/ui/sections/CredentialsSection";
import { ContactSection } from "@/components/ui/sections/ContactSection";
import { CopyEmailButton, PlainCommandTrigger } from "@/components/ui/PlainControls";

export default function PlainPortfolioPage() {
  const data = loadPortfolioData();
  const fdeProjects = data.projects.filter((p) => p.category === "fde");
  const foundryProjects = data.projects.filter((p) => p.category === "foundry");

  const navItems = [
    { href: "#about", label: "About" },
    { href: "#research", label: "Research" },
    { href: "#teaching", label: "Teaching" },
    { href: "#fde", label: "AI & FDE" },
    { href: "#foundry", label: "Foundry" },
    { href: "#deployments", label: "Infra" },
    { href: "#skills", label: "Skills" },
    { href: "#credentials", label: "Experience & Certs" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-[#141d2e]">
      <header className="sticky top-0 z-20 border-b border-slate-200/90 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Link
            href="/plain"
            className="font-display text-sm font-semibold text-[#141d2e]"
          >
            {data.site.name}
          </Link>
          <div className="flex items-center gap-2">
            <PlainCommandTrigger data={data} />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#141d2e] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
            >
              <Box className="h-3.5 w-3.5" />
              Enter 3D world
            </Link>
            <Link
              href="/cv"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-[#141d2e] hover:bg-slate-50"
            >
              <FileText className="h-3.5 w-3.5" />
              Public CV
            </Link>
          </div>
        </div>
        <nav
          aria-label="Plain page sections"
          className="no-scrollbar mx-auto flex max-w-4xl gap-1 overflow-x-auto px-5 pb-2.5"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-4xl space-y-14 px-5 py-10 pb-20">
        {/* Hero */}
        <section id="top" className="space-y-6">
          <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3">
              <div className="font-mono text-xs font-medium uppercase tracking-wider text-blue-700">
                — CS Educator & AI Engineer · {data.site.location}
              </div>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-[#141d2e] sm:text-5xl">
                {data.site.name}
              </h1>
              <p className="font-display text-xl font-medium text-slate-800 sm:text-2xl">
                {data.site.headline}
              </p>
              <p className="max-w-prose text-sm leading-relaxed text-slate-600">
                {data.site.subheadline}
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href="#fde"
                  className="rounded-full bg-[#141d2e] px-5 py-2 text-sm font-medium text-white hover:bg-slate-800"
                >
                  {data.site.heroCtaPrimary}
                </a>
                <a
                  href={data.site.cvPdfUrl ?? "/cv"}
                  download={data.site.cvPdfUrl ? "Injamam_ul_Haque_CV.pdf" : undefined}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#141d2e] hover:bg-slate-50"
                >
                  <FileText className="h-4 w-4" />
                  {data.site.heroCtaSecondary}
                </a>
                <CopyEmailButton email={data.site.email} />
              </div>
            </div>

            {data.site.portrait && (
              <div className="relative shrink-0 self-start sm:self-center">
                <div className="overflow-hidden rounded-2xl border-2 border-slate-900/10 bg-white p-1.5 shadow-lg">
                  <img
                    src={data.site.portrait}
                    alt={data.site.name}
                    className="h-36 w-36 rounded-xl object-cover sm:h-44 sm:w-44"
                  />
                </div>
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-800 shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Open to AI & FDE roles
                </div>
              </div>
            )}
          </div>

          {/* Impact metrics strip */}
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-4">
            <div>
              <div className="font-display text-2xl font-semibold text-[#141d2e]">
                {data.research.metrics.publications}
              </div>
              <div className="font-mono text-[11px] text-slate-500">
                IEEE Access papers
              </div>
            </div>
            <div>
              <div className="font-display text-2xl font-semibold text-[#141d2e]">
                {data.research.metrics.googleScholarCitations}+
              </div>
              <div className="font-mono text-[11px] text-slate-500">
                Scholar citations (as of Dec 2026)
              </div>
            </div>
            <div>
              <div className="font-display text-2xl font-semibold text-[#141d2e]">
                7+ yrs
              </div>
              <div className="font-mono text-[11px] text-slate-500">
                Cambridge CS teaching
              </div>
            </div>
            <div>
              <div className="font-display text-2xl font-semibold text-[#141d2e]">
                {data.projects.length}
              </div>
              <div className="font-mono text-[11px] text-slate-500">
                Shipped tools & labs
              </div>
            </div>
          </div>

          {/* Three Highlights instead of a skills wall */}
          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
            <a
              href="#research"
              className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-indigo-300 hover:shadow-sm"
            >
              <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-600">
                Research · IEEE Access
              </div>
              <div className="mt-1 font-display text-sm font-semibold text-slate-900 group-hover:text-indigo-700">
                CNN-BIDNet Surveillance
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                First-author custom CNN achieving 99.3% accuracy &amp; 98% precision; 60+ Scholar citations (as of Dec 2026).
              </p>
            </a>

            <a
              href="#fde"
              className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-cyan-300 hover:shadow-sm"
            >
              <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-700">
                Production Software
              </div>
              <div className="mt-1 font-display text-sm font-semibold text-slate-900 group-hover:text-cyan-700">
                ILI Coaching Management System
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Full-stack platform managing 100+ students across two Dhaka centres, plus tools saving ~10 hrs/week.
              </p>
            </a>

            <a
              href="#teaching"
              className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-teal-300 hover:shadow-sm"
            >
              <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-700">
                Interactive CS Tool
              </div>
              <div className="mt-1 font-display text-sm font-semibold text-slate-900 group-hover:text-teal-700">
                Von Neumann & Trace Simulators
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Live browser simulators built for Cambridge IGCSE 0478 & A Level 9618 students.
              </p>
            </a>
          </div>
        </section>

        <section id="about" className="scroll-mt-28 space-y-4 border-t border-slate-200 pt-10">
          <div>
            <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-blue-700">
              Background
            </div>
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              About
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
              {data.site.about.map((para, i) => (
                <p
                  key={i}
                  className="max-w-prose text-sm leading-relaxed text-slate-700"
                >
                  {para}
                </p>
              ))}
            </div>
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                  Currently
                </div>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700">
                  <li>• Senior CS Teacher at Glenrich International School</li>
                  <li>• Building edtech & automation tools at ILI</li>
                  <li>• Preparing for graduate study in applied deep learning</li>
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3 text-xs">
                <div>
                  <div className="font-mono text-[10px] uppercase text-slate-400">
                    Based in
                  </div>
                  <div className="font-medium text-slate-800">Dhaka, BD</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-slate-400">
                    Timezone
                  </div>
                  <div className="font-medium text-slate-800">UTC+6</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-slate-400">
                    Focus
                  </div>
                  <div className="font-medium text-slate-800">AI + EdTech</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-slate-400">
                    Teaching
                  </div>
                  <div className="font-medium text-slate-800">IGCSE / A-Level</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="research" className="scroll-mt-28 border-t border-slate-200 pt-10">
          <ResearchSection data={data.research} />
        </section>

        <section id="teaching" className="scroll-mt-28 border-t border-slate-200 pt-10">
          <TeachingSection data={data.teaching} />
        </section>

        <section id="fde" className="scroll-mt-28 border-t border-slate-200 pt-10">
          <FdeSection projects={fdeProjects} />
        </section>

        <section id="foundry" className="scroll-mt-28 border-t border-slate-200 pt-10">
          <FoundrySection projects={foundryProjects} />
        </section>

        <section id="deployments" className="scroll-mt-28 border-t border-slate-200 pt-10">
          <details className="group rounded-2xl border border-slate-200 bg-white p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                  Technical Appendix
                </div>
                <h2 className="font-display text-xl font-semibold text-slate-900">
                  Deployments &amp; Infrastructure
                </h2>
                <p className="mt-0.5 text-xs text-slate-600">
                  Self-hosted Linux VPS, Docker, Caddy, Cloudflare DNS/R2, and live service architecture.
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-medium text-slate-700 group-open:hidden">
                Expand details
              </span>
              <span className="hidden shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-medium text-slate-700 group-open:inline">
                Hide details
              </span>
            </summary>
            <div className="mt-5 border-t border-slate-100 pt-5">
              <InfrastructureSection data={data.infrastructure} />
            </div>
          </details>
        </section>

        <section id="skills" className="scroll-mt-28 space-y-4 border-t border-slate-200 pt-10">
          <div>
            <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-blue-700">
              Toolkit
            </div>
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              Skills &amp; Technologies
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data.site.skillGroups.map((group) => (
              <div
                key={group.label}
                className="rounded-xl border border-slate-200 bg-white p-3.5"
              >
                <div className="text-xs font-semibold text-slate-900">
                  {group.label}
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="credentials" className="scroll-mt-28 border-t border-slate-200 pt-10">
          <CredentialsSection
            site={data.site}
            experience={data.experience}
            credentials={data.credentials}
            showAllSections
            includeAbout={false}
          />
        </section>

        <section id="contact" className="scroll-mt-28 border-t border-slate-200 pt-10">
          <ContactSection site={data.site} />
        </section>
      </main>
    </div>
  );
}
