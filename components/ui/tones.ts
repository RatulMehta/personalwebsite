export type Tone = "neutral" | "kurta" | "pitch" | "signal";

/** Soft fill + readable ink per tone (used by Chip and StatChip). */
export const toneSoft: Record<Tone, string> = {
  neutral: "bg-surface text-ink border-line",
  kurta: "bg-kurta-soft text-kurta border-kurta/15",
  pitch: "bg-pitch-soft text-pitch border-pitch/15",
  signal: "bg-signal-soft text-[#8a5a0c] border-signal/25",
};

/** Solid fill for active state. */
export const toneSolid: Record<Tone, string> = {
  neutral: "bg-ink text-paper border-ink",
  kurta: "bg-kurta text-white border-kurta",
  pitch: "bg-pitch text-white border-pitch",
  signal: "bg-signal text-ink border-signal",
};

export const toneDot: Record<Tone, string> = {
  neutral: "bg-ink-ghost",
  kurta: "bg-kurta",
  pitch: "bg-pitch",
  signal: "bg-signal",
};
