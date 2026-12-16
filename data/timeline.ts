import type { TimelineEntry } from "@/types/content";

/**
 * Journey timeline (Dec 15, round 3), rebuilt from the "LinkedIn experience"
 * section of docs/content-source.md (source of truth). Six entries, so the
 * horizontal layout fits at xl. `chips` is local to this module (the shared
 * TimelineEntry type has none); consumers typed as TimelineEntry[] still work.
 */
export type TimelineItem = TimelineEntry & { chips?: string[] };

export const timeline: TimelineItem[] = [
  {
    id: "gurugram",
    year: "early days",
    place: "Gurugram 🇮🇳",
    title: "Outdoors, athletics & a first hospital project",
    detail:
      "Football and athletics were constants, and I've always loved being outdoors. A first taste of tech came at Artemis Hospitals in 2012–13, helping Philips engineers build a DICOM medical-imaging network.",
  },
  {
    id: "waterloo-engineering",
    year: "engineering",
    place: "University of Waterloo 🇨🇦",
    title: "Computer Engineering, UWaterloo",
    detail:
      "Co-op terms took me from business analyst to product integration and product solutions engineer at Accedo, then QA automation at OpenText and BI data engineering at Bell.",
    chips: ["Accedo · 2017–18", "OpenText · 2019", "Bell · 2019"],
  },
  {
    id: "accedo-pm",
    year: "nov 2020 – aug 2024",
    place: "Accedo.tv · Toronto",
    title: "Project Manager",
    detail:
      "Product roadmaps for 15 streaming apps, Accedo's first Comcast app certification in North America, the Euro Cup 2024 AR PoC and a 90% contract renewal rate.",
  },
  {
    id: "artemis-research",
    year: "nov 2024 – aug 2025",
    place: "Artemis Hospitals · remote, India 🇮🇳",
    title: "Clinical Research Project Lead",
    detail:
      "Back at Artemis, this time as a non-clinician co-authoring and leading the design of a stratified RCT with physicians, nutritionists and data analysts.",
  },
  {
    id: "laurier-mba",
    year: "sep 2025 – aug 2026",
    place: "Wilfrid Laurier · Waterloo 🎓",
    title: "MBA ’26 & Lead Consultant",
    detail:
      "At the Laurier Consulting Club, led a 5-person team on a 10-province, 20+ competitor market assessment for health-tech startup Caddie Health.",
  },
  {
    id: "utilio",
    year: "feb 2026 – now",
    place: "Utilio · Waterloo 🇨🇦 & Gurugram 🇮🇳",
    title: "Founded Utilio",
    detail:
      "Co-founder and product owner of an AI medical transcription platform, now part of a research project with Queen's University. Founded in Waterloo, with a second base in Gurugram.",
    chips: ["based in Waterloo"],
  },
];
