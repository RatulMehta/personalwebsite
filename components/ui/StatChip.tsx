import { cn } from "./cn";
import { toneDot, toneSoft, type Tone } from "./tones";

/** Floating stat pill: mono value + optional label. */
export function StatChip({
  value,
  label,
  tone = "neutral",
  className,
}: {
  value: string;
  label?: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[14px] leading-none",
        toneSoft[tone],
        className,
      )}
    >
      <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", toneDot[tone])} />
      <span className="font-mono font-semibold tracking-[-0.01em]">{value}</span>
      {label ? <span className="text-ink-soft">{label}</span> : null}
    </span>
  );
}
