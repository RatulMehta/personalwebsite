import type { AgenticToolEntry } from "@/data/agenticTools";

export function ToolStatusBadge({ status }: { status: AgenticToolEntry["status"] }) {
  const live = status === "live";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] lowercase ${
        live ? "border-pitch/30 bg-pitch-soft text-ink" : "border-dashed border-line-strong text-ink-soft"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${live ? "bg-pitch" : "bg-signal"}`}
      />
      {live ? "live" : "in the works"}
    </span>
  );
}
