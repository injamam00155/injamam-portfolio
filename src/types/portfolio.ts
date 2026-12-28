export type StationId =
  | "hub"
  | "teaching"
  | "research"
  | "fde"
  | "foundry"
  | "deployments"
  | "credentials"
  | "contact";

export interface SkillGroup {
  label: string;
  skills: string[];
}

export interface ProfileLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  placeholder?: boolean;
}

export interface SiteContent {
  name: string;
  shortName: string;
  headline: string;
  subheadline: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  heroSkipLabel: string;
  location: string;
  email: string;
  portrait?: string;
  cvPdfUrl?: string;
  avatarGlbUrl?: string | null;
  domains: {
    portfolio: string;
    projects: string;
  };
  about: string[];
  skillGroups: SkillGroup[];
  profiles: ProfileLink[];
  publishChecklistNote: string;
}

export interface TeachingContent {
  headline: string;
  summary: string;
  stats: { value: string; label: string }[];
  roles: { title: string; organization: string; period: string; detail: string }[];
  coursesDesigned: { title: string; audience: string; description: string }[];
  extras: { title: string; detail: string }[];
  sampleMaterialsNote: string;
  iliResources: {
    level: string;
    subject: string;
    oneNoteUrl: string;
    customGptUrl: string;
  }[];
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string;
  venue: string;
  date: string;
  volumePages: string;
  role: string;
  problem: string;
  method: string;
  result: string;
  doi: string;
  doiUrl: string;
  ieeeUrl: string;
  bibtex: string;
}

export interface ResearchContent {
  headline: string;
  summary: string;
  interests: string[];
  studyNext: string;
  metrics: {
    publications: number;
    googleScholarCitations: number;
    scopusCitations: number;
    hIndex: number;
    orcid: string;
    orcidUrl: string;
    scholarUrl: string;
    scopusUrl: string;
    researchGateUrl: string;
    checkedNote: string;
  };
  papers: ResearchPaper[];
  peerReview: {
    journal: string;
    date: string;
    manuscript: string;
    recognition: string;
    driveUrl: string;
  };
}

export interface InfraFlowStep {
  id: string;
  label: string;
  layer: string;
  description: string;
}

export interface InfrastructureContent {
  headline: string;
  summary: string;
  privacyNote: string;
  requestFlow: InfraFlowStep[];
  stack: { name: string; category: string; role: string }[];
}

export interface ExperienceContent {
  headline: string;
  timeline: {
    period: string;
    role: string;
    organization: string;
    type: string;
    highlights: string[];
  }[];
  leadership: {
    role: string;
    organization: string;
    period: string;
    detail: string;
  }[];
}

export interface CredentialsContent {
  headline: string;
  education: {
    qualification: string;
    minor?: string;
    institution: string;
    year: string;
    result: string;
    detail: string;
    link?: string;
  }[];
  languageTest: {
    name: string;
    date: string;
    overall: string;
    cefr: string;
    breakdown: { skill: string; score: string }[];
  };
  certifications: {
    title: string;
    issuer: string;
    date: string;
    credentialId: string | null;
    verifyUrl: string | null;
    verifyLabel: string | null;
  }[];
  awards: { title: string; issuer: string; year: string }[];
}

export type ProjectCategory = "fde" | "foundry";
export type ProjectStatus = "live" | "building" | "archived";

export interface ProjectItem {
  slug: string;
  category: ProjectCategory;
  title: string;
  summary: string;
  problem: string;
  built: string;
  role: string;
  stack: string[];
  status: ProjectStatus;
  impact: string;
  links: { label: string; url: string }[];
  images: string[];
  permissionToPublish: string;
  isGroupProject: boolean;
}

export interface PortfolioData {
  site: SiteContent;
  teaching: TeachingContent;
  research: ResearchContent;
  infrastructure: InfrastructureContent;
  experience: ExperienceContent;
  credentials: CredentialsContent;
  projects: ProjectItem[];
}
