import type { CaseStudy } from "@/types/content";

type Accent = CaseStudy["accent"];

/** Literal class strings per accent so Tailwind can see them. */
export const accentClasses: Record<
  Accent,
  { dot: string; text: string; soft: string; border: string }
> = {
  kurta: {
    dot: "bg-kurta",
    text: "text-kurta",
    soft: "bg-kurta-soft",
    border: "border-kurta",
  },
  pitch: {
    dot: "bg-pitch",
    text: "text-pitch",
    soft: "bg-pitch-soft",
    border: "border-pitch",
  },
  signal: {
    dot: "bg-signal",
    text: "text-signal",
    soft: "bg-signal-soft",
    border: "border-signal",
  },
};
