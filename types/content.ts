// Shared content contracts. Owned by Tempo Lead. Agents import these; do not edit without the lead.

/** Mark any text that is a stand-in until Ratul supplies the real copy. */
export type Placeholder = { placeholder?: boolean };

export type Stat = { label: string; value: string };

/** The 7 fixed case-study sections, in this exact order. */
export const CASE_STUDY_SECTIONS = [
  { key: "productContext", title: "Product Context" },
  { key: "problemStatement", title: "Problem Statement" },
  { key: "previousSolution", title: "What was the Previous Solution?" },
  { key: "ideation", title: "Ideation and Brainstorming" },
  { key: "finalProduct", title: "The Final Product" },
  { key: "impact", title: "Impact" },
  { key: "reflection", title: "Pausing to Reflect" },
] as const;

export type CaseStudySectionKey = (typeof CASE_STUDY_SECTIONS)[number]["key"];

/** Each section is a list of paragraphs; optional bullets render as a list after them. */
export type CaseStudySection = Placeholder & {
  paragraphs: string[];
  bullets?: string[];
};

export type CaseStudy = Placeholder & {
  slug: string;
  title: string;
  shortTitle: string; // used on cards when the title is long
  oneLiner: string; // one-sentence outcome for the work row
  client: string;
  role: string;
  timeframe?: string;
  budget?: string; // e.g. "$500K"
  platforms: string[];
  readMinutes: number;
  accent: "kurta" | "pitch" | "signal";
  chips: string[]; // floating stat chips beside the work row
  status: "live" | "coming-soon";
  /** Optional link to a related route (e.g. "/projects-portfolio"). */
  relatedHref?: string;
  relatedLabel?: string;
  sections: Record<CaseStudySectionKey, CaseStudySection>;
  impactStats?: Stat[];
  /** 3 lines Mini-Ratul reads out as a TL;DR: problem, solution, impact. */
  tldr: [string, string, string];
};

export type AgenticTool = Placeholder & {
  id: string;
  name: string;
  tagline: string;
  problem: string;
  stack: string[];
  result: string;
  demoHref?: string;
  tldr: [string, string, string];
};

export type TimelineEntry = Placeholder & {
  id: string;
  year: string;
  place: string; // e.g. "Gurugram 🇮🇳"
  title: string;
  detail: string;
};

export type Platform =
  | "Roku"
  | "Samsung"
  | "Comcast"
  | "Fire TV"
  | "Android TV"
  | "iOS"
  | "Android"
  | "Web"
  | "UWP"
  | "Apple Vision Pro"
  | "Meta Quest 3"
  | "Chromebook"
  | "AT&T STB"
  | "Verizon +play"
  | "AWS Lambda";

export type ProjectType =
  | "New build"
  | "Feature dev"
  | "Migration"
  | "Integration"
  | "Discovery"
  | "Staff aug"
  | "POC";

export type StreamingApp = Placeholder & {
  slug: string;
  legacyAnchor: string; // e.g. "project1" from the old /professional-projects page
  name: string;
  client: string;
  budget?: string;
  budgetUsd?: number;
  year?: string;
  platforms: Platform[];
  platformNote?: string; // e.g. "7 platform teams"
  types: ProjectType[];
  role: string;
  context: string;
  challenge: string;
  approach: string[];
  outcome?: string;
  tldr: [string, string, string];
};

export type Brand = { name: string; group: "client" | "platform" | "agency" };
