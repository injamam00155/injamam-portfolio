import fs from "fs";
import path from "path";
import type {
  CredentialsContent,
  ExperienceContent,
  InfrastructureContent,
  PortfolioData,
  ProjectItem,
  ResearchContent,
  SiteContent,
  TeachingContent,
} from "@/types/portfolio";

const CONTENT_DIR = path.join(process.cwd(), "content");
const PROJECTS_DIR = path.join(CONTENT_DIR, "projects");

function readJson<T>(filePath: string): T {
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as T;
}

const FDE_ORDER = [
  "ili-cms",
  "event-registration-platform",
  "timetable-optimiser",
  "question-bank-pipeline",
  "worksheet-generator",
  "data-annotation",
];

const FOUNDRY_ORDER = [
  "ili-connect",
  "n8n-automations",
  "agent-skills-starter",
  "potato-leaf-disease",
  "product-recommender",
  "edubot",
  "student-performance-monitoring",
  "air-quality-index",
  "iub-alumni-bridge",
  "pirojpur-churashiyan",
  "khaddya-bangla",
  "e-school",
];

export function loadPortfolioData(): PortfolioData {
  const site = readJson<SiteContent>(path.join(CONTENT_DIR, "site.json"));
  const teaching = readJson<TeachingContent>(path.join(CONTENT_DIR, "teaching.json"));
  const research = readJson<ResearchContent>(path.join(CONTENT_DIR, "research.json"));
  const infrastructure = readJson<InfrastructureContent>(
    path.join(CONTENT_DIR, "infrastructure.json")
  );
  const experience = readJson<ExperienceContent>(path.join(CONTENT_DIR, "experience.json"));
  const credentials = readJson<CredentialsContent>(path.join(CONTENT_DIR, "credentials.json"));

  const projectFiles = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".json"));

  const orderIndex = (slug: string, list: string[]) => {
    const idx = list.indexOf(slug);
    return idx === -1 ? 999 : idx;
  };

  const projects = projectFiles
    .map((file) => readJson<ProjectItem>(path.join(PROJECTS_DIR, file)))
    .sort((a, b) => {
      if (a.category !== b.category) {
        return a.category === "fde" ? -1 : 1;
      }
      const list = a.category === "fde" ? FDE_ORDER : FOUNDRY_ORDER;
      return orderIndex(a.slug, list) - orderIndex(b.slug, list);
    });

  return {
    site,
    teaching,
    research,
    infrastructure,
    experience,
    credentials,
    projects,
  };
}
