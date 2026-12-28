"use client";

import { useState } from "react";
import { Send, Sparkles, X } from "lucide-react";
import type { PortfolioData, StationId } from "@/types/portfolio";
import { usePortfolioStore } from "@/store/usePortfolioStore";

interface GuideReply {
  question: string;
  answer: string;
  station: StationId;
  stationLabel: string;
}

const PRESETS = [
  "Show his IEEE papers",
  "What does he deploy on?",
  "Tell me about ILI & teaching",
  "What AI engineering systems has he built?",
  "Show education & certifications",
];

function answerQuery(q: string, data: PortfolioData): GuideReply {
  const lower = q.toLowerCase();

  if (/(paper|ieee|research|publication|bidnet|lstm|citation|orcid|scopus|scholar|review)/.test(lower)) {
    return {
      question: q,
      answer: `Injamam has ${data.research.metrics.publications} peer-reviewed IEEE Access papers (${data.research.metrics.googleScholarCitations} Google Scholar citations, ${data.research.metrics.scopusCitations} Scopus citations): CNN-BIDNet (first author, May 2024) and LSTM-DNN stock forecasting on 26 datasets (third author, July 2024), plus IEEE Access peer-reviewer recognition.`,
      station: "research",
      stationLabel: "Research & Publications",
    };
  }
  if (/(deploy|docker|vps|cloudflare|infra|host|vercel|render|neon|n8n|resend|brevo|server)/.test(lower)) {
    return {
      question: q,
      answer: `He runs production work across Cloudflare DNS & R2, Vercel, Render, Neon PostgreSQL, GitHub Pages, Linux VPS with Docker and n8n, plus Resend and Brevo for transactional email. On-demand AI compute uses Vast.ai, RunPod, and Ollama.`,
      station: "deployments",
      stationLabel: "Deployments & Infra",
    };
  }
  if (/(teach|ili|glenrich|school|student|cambridge|igcse|simulator|von neumann|trace)/.test(lower)) {
    return {
      question: q,
      answer: `He has 8 years of Cambridge teaching and tutoring across Physics, Chemistry, Maths, and CS. He teaches Senior CS at Glenrich International School Uttara and founded Inspired Learning with Injamam (2 Dhaka centres), complete with OneNote notebooks, 6 Custom GPT tutors, and interactive CS simulators.`,
      station: "teaching",
      stationLabel: "Teaching & Mentorship",
    };
  }
  if (/(cert|education|degree|gpa|iub|ielts|award|anthropic|kaggle|hackerrank|experience|about)/.test(lower)) {
    return {
      question: q,
      answer: `BSc in Computer Science from IUB (CGPA 3.88/4.00, 2024), Cambridge A Level (2A* 2A) and O Level (6A* 3A), IELTS Academic 7.5 (C1, Nov 2026), ${data.credentials.certifications.length} certifications (including Anthropic 2026, Cambridge PD 2026, IIT DU EDGE AI, HackerRank, Kaggle, Coursera), and Daily Star + Dean's/VC Honor List awards.`,
      station: "credentials",
      stationLabel: "Education, Certs & Awards",
    };
  }
  if (/(foundry|whatsapp|automation|potato|edubot|alumni|air quality|khaddya|e-school|lab)/.test(lower)) {
    return {
      question: q,
      answer: `The AI Foundry separates experiments and older projects from client case studies: ILI Connect (WhatsApp Cloud API), n8n automations, shared agent skills, earlier ML notebooks (potato leaf disease, product recommender, EduBot), and archived university web apps.`,
      station: "foundry",
      stationLabel: "AI Foundry",
    };
  }
  if (/(contact|email|github|linkedin|hire|cv|resume)/.test(lower)) {
    return {
      question: q,
      answer: `You can reach Injamam at ${data.site.email}, explore GitHub/LinkedIn/ORCID links, or open the privacy-safe printable public CV.`,
      station: "contact",
      stationLabel: "Contact",
    };
  }

  // Fallback matched across FDE case studies
  return {
    question: q,
    answer: `Injamam builds forward-deployed systems including the ILI Coaching Management System (Next.js, FastAPI, PostgreSQL + Google Sheets master), an event registration & bKash ID platform, a CP-SAT school timetable optimiser, a structured question bank pipeline, a DOCX worksheet generator, and AI data annotation work through G2i.`,
    station: "fde",
    stationLabel: "AI & Forward Deployed",
  };
}

export function AiOrbGuide({ data }: { data: PortfolioData }) {
  const aiGuideOpen = usePortfolioStore((s) => s.aiGuideOpen);
  const setAiGuideOpen = usePortfolioStore((s) => s.setAiGuideOpen);
  const goToStation = usePortfolioStore((s) => s.goToStation);

  const [input, setInput] = useState("");
  const [reply, setReply] = useState<GuideReply | null>(null);

  if (!aiGuideOpen) return null;

  const submit = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setReply(answerQuery(trimmed, data));
    setInput("");
  };

  return (
    <div
      role="dialog"
      aria-label="AI Orb Portfolio Guide"
      className="fixed left-4 top-16 z-40 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-blue-200 bg-white/95 p-4 shadow-2xl backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div>
            <div className="font-display text-sm font-semibold text-slate-900">
              AI Orb guide
            </div>
            <div className="text-[11px] text-slate-500">
              Instant local search over portfolio data
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setAiGuideOpen(false)}
          aria-label="Close AI Orb guide"
          className="rounded-full p-1 text-slate-500 hover:bg-slate-100"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Preset prompt chips */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {PRESETS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => submit(prompt)}
            className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] text-slate-700 hover:border-blue-300 hover:bg-blue-50"
          >
            {prompt}
          </button>
        ))}
      </div>

      {reply && (
        <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50/70 p-3 text-xs">
          <div className="font-medium text-slate-500">{reply.question}</div>
          <p className="mt-1 leading-relaxed text-slate-800">{reply.answer}</p>
          <button
            type="button"
            onClick={() => {
              goToStation(reply.station, true);
              setAiGuideOpen(false);
            }}
            className="mt-2.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600"
          >
            Walk to {reply.stationLabel}
          </button>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(input);
        }}
        className="mt-3 flex items-center gap-1.5"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about papers, stack, certs..."
          className="flex-1 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send question"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-500"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}
