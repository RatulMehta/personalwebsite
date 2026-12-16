/** Subtle mono tag for sections/objects that are still `placeholder: true`. */
export function DraftTag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-dashed border-line-strong px-2.5 py-0.5 font-mono text-[11px] lowercase tracking-[0.02em] text-ink-soft ${className}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink-ghost" />
      draft — content coming soon
    </span>
  );
}
