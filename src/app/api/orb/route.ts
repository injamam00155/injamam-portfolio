import { NextRequest, NextResponse } from "next/server";
import { loadPortfolioData } from "@/lib/content";
import { STATION_MAP } from "@/lib/stations";
import type { PortfolioData, StationId } from "@/types/portfolio";

export const dynamic = "force-dynamic";

interface OrbHistoryItem {
  role: "user" | "assistant";
  text: string;
}

interface OrbResponse {
  answer: string;
  station: StationId;
  stationLabel: string;
  drawerAnchor: "simulators" | "papers" | "status" | null;
  matchedTitles: string[];
  mode: "live-llm" | "local";
}

const VALID_STATIONS = new Set<StationId>([
  "hub",
  "teaching",
  "research",
  "fde",
  "foundry",
  "deployments",
  "credentials",
  "contact",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2);
}

function localAnswer(query: string, data: PortfolioData): OrbResponse {
  const lower = query.toLowerCase();
  const tokens = tokenize(query);

  const scoreMatch = (corpus: string, boostKeywords: string[] = []) => {
    const c = corpus.toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (c.includes(tok)) score += 2;
    }
    for (const kw of boostKeywords) {
      if (lower.includes(kw)) score += 5;
    }
    return score;
  };

  // Match individual items for rich contextual chips
  const matchedProjects = data.projects
    .map((p) => ({
      proj: p,
      score: scoreMatch(`${p.title} ${p.summary} ${p.problem} ${p.stack.join(" ")}`),
    }))
    .filter((x) => x.score >= 4)
    .sort((a, b) => b.score - a.score);

  const candidates: {
    id: StationId;
    score: number;
    anchor: "simulators" | "papers" | "status" | null;
    titles: string[];
    answer: string;
  }[] = [
    {
      id: "research",
      score: scoreMatch(
        `${data.research.summary} ${data.research.interests.join(" ")} ${data.research.papers.map((p) => `${p.title} ${p.method} ${p.venue}`).join(" ")}`,
        ["paper", "ieee", "research", "publication", "bidnet", "cnn", "lstm", "stock", "citation", "orcid", "scopus", "scholar", "review", "surveillance", "facemask"]
      ),
      anchor: "papers",
      titles: data.research.papers.map((p) => (p.id === "cnn-bidnet" ? "CNN-BIDNet (IEEE Access)" : "LSTM-DNN Stock (IEEE Access)")),
      answer: `Injamam authored ${data.research.metrics.publications} peer-reviewed IEEE Access papers (${data.research.metrics.googleScholarCitations} Google Scholar citations, ${data.research.metrics.scopusCitations} Scopus citations): "A Smart Surveillance System for Facemask Detection Using Custom CNN-BIDNet" (first author, May 2024) and "Enhancing Stock Market Prediction: A Robust LSTM-DNN Model Analysis on 26 Real-Life Datasets" (third author, July 2024), plus IEEE Access peer-reviewer recognition.`,
    },
    {
      id: "deployments",
      score: scoreMatch(
        `${data.infrastructure.summary} ${data.infrastructure.stack.map((s) => `${s.name} ${s.role}`).join(" ")}`,
        ["deploy", "docker", "vps", "caddy", "cloudflare", "infra", "host", "vercel", "render", "neon", "n8n", "resend", "brevo", "server", "status", "online", "uptime", "live"]
      ),
      anchor: "status",
      titles: ["Linux VPS + Docker", "Caddy HTTPS", "Live Fleet Status"],
      answer: `He deploys production apps on a Linux VPS with Docker and Caddy (automatic HTTPS & HTTP/3), alongside Cloudflare DNS & R2, Vercel, Render, Neon PostgreSQL, GitHub Pages, n8n, Resend, and Brevo. On-demand AI compute uses Vast.ai, RunPod, and Ollama — and you can inspect live public service telemetry right on the Deployments rack.`,
    },
    {
      id: "teaching",
      score: scoreMatch(
        `${data.teaching.summary} ${data.teaching.roles.map((r) => `${r.title} ${r.organization} ${r.detail}`).join(" ")} ${data.teaching.coursesDesigned.map((c) => c.title).join(" ")}`,
        ["teach", "ili", "glenrich", "capstone", "school", "student", "cambridge", "igcse", "simulator", "von neumann", "neumann", "trace", "pseudocode", "tutor", "classroom", "workshop"]
      ),
      anchor: /sim|neumann|trace|cpu|register/.test(lower) ? "simulators" : null,
      titles: ["Von Neumann Lab", "Trace Table Stepper", "Structured Python Course"],
      answer: `He brings 8 years of Cambridge teaching and tutoring across Physics, Chemistry, Maths, and Computer Science. He is Senior CS Teacher at Glenrich International School Uttara and founder of Inspired Learning with Injamam (2 Dhaka centres), designing structured Python and practical CS curricula alongside interactive simulators including the full Von Neumann Lab.`,
    },
    {
      id: "credentials",
      score: scoreMatch(
        `${data.site.about.join(" ")} ${data.credentials.education.map((e) => `${e.qualification} ${e.institution} ${e.result}`).join(" ")} ${data.credentials.certifications.map((c) => `${c.title} ${c.issuer}`).join(" ")} ${data.credentials.awards.map((a) => a.title).join(" ")}`,
        ["cert", "education", "degree", "gpa", "cgpa", "iub", "ielts", "award", "daily star", "dean", "anthropic", "claude", "kaggle", "hackerrank", "coursera", "experience", "timeline", "about", "who"]
      ),
      anchor: null,
      titles: ["BSc CS (3.88/4.00)", "IELTS 7.5 (C1)", `${data.credentials.certifications.length} Certifications`],
      answer: `BSc in Computer Science from Independent University, Bangladesh (CGPA 3.88/4.00, 2024), Cambridge A Level (2A* 2A) and O Level (6A* 3A), IELTS Academic 7.5 (CEFR C1, Nov 2026), ${data.credentials.certifications.length} certifications (Anthropic 2026, Cambridge PD 2026, IIT DU EDGE AI, HackerRank, Kaggle, Coursera), and Daily Star + VC/Dean's Honor List awards.`,
    },
    {
      id: "foundry",
      score: scoreMatch(
        data.projects.filter((p) => p.category === "foundry").map((p) => `${p.title} ${p.summary} ${p.stack.join(" ")}`).join(" "),
        ["foundry", "lab", "experiment", "whatsapp", "automation", "potato", "edubot", "alumni", "air quality", "khaddya", "e-school", "recommender", "skills"]
      ),
      anchor: null,
      titles: matchedProjects.filter((m) => m.proj.category === "foundry").slice(0, 3).map((m) => m.proj.title),
      answer: `The AI Foundry keeps experiments and older builds separate from client work: ILI Connect (WhatsApp Cloud API), Dockerized n8n automations, shared agent skills, earlier ML notebooks (potato leaf disease, product recommender, EduBot), and archived university apps like Student Performance Monitoring, Air Quality Index, and IUB Alumni Bridge.`,
    },
    {
      id: "fde",
      score: scoreMatch(
        data.projects.filter((p) => p.category === "fde").map((p) => `${p.title} ${p.summary} ${p.stack.join(" ")}`).join(" "),
        ["fde", "project", "client", "cms", "bkash", "event", "timetable", "solver", "cp-sat", "worksheet", "question bank", "g2i", "annotation", "data annotation", "build", "work", "software"]
      ),
      anchor: null,
      titles: matchedProjects.filter((m) => m.proj.category === "fde").slice(0, 3).map((m) => m.proj.title),
      answer: `His forward-deployed systems solve real operational bottlenecks: the ILI Coaching Management System (Next.js, FastAPI, PostgreSQL + Google Sheets master), an event registration & bKash ID platform, a CP-SAT school timetable optimiser, a structured question bank pipeline, a Node.js branded worksheet generator, and contract AI data annotation & evaluation through G2i Inc.`,
    },
    {
      id: "contact",
      score: scoreMatch(
        `${data.site.email} ${data.site.profiles.map((p) => `${p.label} ${p.handle}`).join(" ")}`,
        ["contact", "email", "hire", "reach", "github", "linkedin", "cv", "resume", "download", "connect"]
      ),
      anchor: null,
      titles: [data.site.email, "GitHub", "Printable CV"],
      answer: `You can reach Injamam at ${data.site.email}, explore his GitHub, LinkedIn, ORCID, Google Scholar, and Scopus profiles, or open the privacy-safe printable public CV directly at /cv.`,
    },
  ];

  candidates.sort((a, b) => b.score - a.score);
  const top = candidates[0].score > 0 ? candidates[0] : candidates.find((c) => c.id === "fde")!;

  return {
    answer: top.answer,
    station: top.id,
    stationLabel: STATION_MAP[top.id].label,
    drawerAnchor: top.anchor,
    matchedTitles: top.titles.length > 0 ? top.titles : [STATION_MAP[top.id].shortLabel],
    mode: "local",
  };
}

function buildContextSummary(data: PortfolioData): string {
  return JSON.stringify({
    name: data.site.name,
    headline: data.site.headline,
    location: data.site.location,
    email: data.site.email,
    about: data.site.about,
    teachingStats: data.teaching.stats,
    teachingRoles: data.teaching.roles.map((r) => `${r.title} at ${r.organization} (${r.period})`),
    researchMetrics: data.research.metrics,
    papers: data.research.papers.map((p) => ({ title: p.title, venue: p.venue, date: p.date, role: p.role, result: p.result })),
    peerReview: data.research.peerReview.recognition,
    fdeProjects: data.projects.filter((p) => p.category === "fde").map((p) => ({ title: p.title, summary: p.summary, stack: p.stack, status: p.status })),
    foundryProjects: data.projects.filter((p) => p.category === "foundry").map((p) => ({ title: p.title, summary: p.summary, status: p.status })),
    infrastructure: data.infrastructure.stack.map((s) => `${s.name}: ${s.role}`),
    education: data.credentials.education.map((e) => `${e.qualification}, ${e.institution} (${e.year}, ${e.result})`),
    ielts: `${data.credentials.languageTest.overall} (${data.credentials.languageTest.cefr}, ${data.credentials.languageTest.date})`,
    certifications: data.credentials.certifications.map((c) => `${c.title} (${c.issuer}, ${c.date})`),
    awards: data.credentials.awards.map((a) => `${a.title} (${a.issuer}, ${a.year})`),
  });
}

export async function POST(req: NextRequest) {
  let message = "";
  let history: OrbHistoryItem[] = [];
  try {
    const body = (await req.json()) as { message?: string; history?: OrbHistoryItem[] };
    message = (body.message ?? "").trim().slice(0, 600);
    history = Array.isArray(body.history) ? body.history.slice(-6) : [];
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }

  if (!message) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  const data = loadPortfolioData();
  const apiKey = process.env.LLM_API_KEY?.trim();
  const isConfigured = Boolean(apiKey && !apiKey.startsWith("your_"));

  if (isConfigured) {
    const baseUrl = (process.env.LLM_BASE_URL?.trim() || "https://api.deepseek.com/v1").replace(/\/+$/, "");
    const model = process.env.LLM_MODEL?.trim() || "deepseek-chat";
    const systemPrompt = [
      "You are the concise AI Orb Guide inside Injamam ul Haque's interactive 3D portfolio.",
      "Answer strictly from the JSON portfolio context provided below. Do not invent facts, metrics, client names, or contact details.",
      "Never mention confidential G2i clients, IP addresses, ports, home addresses, or phone numbers.",
      "Respond ONLY with valid JSON: {\"answer\":\"2-3 crisp sentences\",\"station\":\"hub|teaching|research|fde|foundry|deployments|credentials|contact\",\"drawerAnchor\":\"simulators|papers|status|null\",\"matchedTitles\":[\"short item\",...]}",
      `PORTFOLIO_CONTEXT: ${buildContextSummary(data)}`,
    ].join("\n\n");

    try {
      const llmRes = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.3,
          max_tokens: 300,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: systemPrompt },
            ...history.map((h) => ({ role: h.role, content: h.text.slice(0, 400) })),
            { role: "user", content: message },
          ],
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (llmRes.ok) {
        const json = (await llmRes.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const raw = json.choices?.[0]?.message?.content;
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<OrbResponse>;
          const st =
            parsed.station && VALID_STATIONS.has(parsed.station)
              ? parsed.station
              : localAnswer(message, data).station;
          const anchor =
            parsed.drawerAnchor === "simulators" ||
            parsed.drawerAnchor === "papers" ||
            parsed.drawerAnchor === "status"
              ? parsed.drawerAnchor
              : null;
          if (typeof parsed.answer === "string" && parsed.answer.trim().length > 0) {
            return NextResponse.json<OrbResponse>({
              answer: parsed.answer.trim(),
              station: st,
              stationLabel: STATION_MAP[st].label,
              drawerAnchor: anchor,
              matchedTitles: Array.isArray(parsed.matchedTitles)
                ? parsed.matchedTitles.slice(0, 3).map(String)
                : [STATION_MAP[st].shortLabel],
              mode: "live-llm",
            });
          }
        }
      }
    } catch {
      // Seamless fallback to local retrieval engine
    }
  }

  return NextResponse.json<OrbResponse>(localAnswer(message, data));
}
