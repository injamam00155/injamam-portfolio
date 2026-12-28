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

export default function PlainPortfolioPage() {
  const data = loadPortfolioData();
  const fdeProjects = data.projects.filter((p) => p.category === "fde");
  const foundryProjects = data.projects.filter((p) => p.category === "foundry");

  const navItems = [
    { href: "#about", label: "About" },
    { href: "#teaching", label: "Teaching" },
    { href: "#research", label: "Research" },
    { href: "#fde", label: "AI & FDE" },
    { href: "#foundry", label: "Foundry" },
    { href: "#deployments", label: "Infra" },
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
        <section id="top" className="space-y-4">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#141d2e] sm:text-5xl">
            {data.site.name}
          </h1>
          <p className="font-display text-xl font-medium text-slate-800 sm:text-2xl">
            {data.site.headline}
          </p>
          <p className="max-w-prose text-sm leading-relaxed text-slate-600">
            {data.site.subheadline}
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href="#fde"
              className="rounded-full bg-[#141d2e] px-5 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              {data.site.heroCtaPrimary}
            </a>
            <Link
              href="/cv"
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#141d2e] hover:bg-slate-50"
            >
              {data.site.heroCtaSecondary}
            </Link>
          </div>

          {/* Skill summary */}
          <div className="mt-6 grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-3">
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

        <section id="about" className="scroll-mt-28 space-y-3 border-t border-slate-200 pt-10">
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            About
          </h2>
          <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-start">
            {data.site.portrait && (
              <img
                src={data.site.portrait}
                alt={data.site.name}
                className="h-32 w-32 shrink-0 rounded-2xl border border-slate-200 object-cover shadow-sm"
              />
            )}
            <div className="space-y-3">
              {data.site.about.map((para, i) => (
                <p
                  key={i}
                  className="max-w-prose text-sm leading-relaxed text-slate-700"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section id="teaching" className="scroll-mt-28 border-t border-slate-200 pt-10">
          <TeachingSection data={data.teaching} />
        </section>

        <section id="research" className="scroll-mt-28 border-t border-slate-200 pt-10">
          <ResearchSection data={data.research} />
        </section>

        <section id="fde" className="scroll-mt-28 border-t border-slate-200 pt-10">
          <FdeSection projects={fdeProjects} />
        </section>

        <section id="foundry" className="scroll-mt-28 border-t border-slate-200 pt-10">
          <FoundrySection projects={foundryProjects} />
        </section>

        <section id="deployments" className="scroll-mt-28 border-t border-slate-200 pt-10">
          <InfrastructureSection data={data.infrastructure} />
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
