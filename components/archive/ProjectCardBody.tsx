import type { ReactNode } from "react";
import type { StreamingApp } from "@/types/content";
import { Chip } from "@/components/ui/Chip";

/**
 * Presentational card contents, shared by the interactive grid and the static
 * Suspense fallback. `title` lets the caller wrap the name in a button.
 */
export function ProjectCardBody({ app, title }: { app: StreamingApp; title?: ReactNode }) {
  const platformLabels = app.platforms.length ? app.platforms : app.platformNote ? [app.platformNote] : [];
  return (
    <div className="flex h-full flex-col gap-4 p-5 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink-soft">{app.client}</p>
        <p className="shrink-0 font-mono text-[13px] text-ink">
          {app.budget ?? <span className="text-ink-soft">budget n/a</span>}
        </p>
      </div>
      <h3 className="font-display text-[22px] font-bold leading-[1.15] tracking-[-0.025em] text-ink md:text-[24px]">
        {title ?? app.name}
      </h3>
      <p className="line-clamp-2 text-[15px] leading-[1.55] text-ink-soft">{app.challenge}</p>
      <ul className="mt-auto flex flex-wrap gap-1.5" aria-label="platforms">
        {platformLabels.map((p) => (
          <li key={p}>
            <Chip size="sm">{p}</Chip>
          </li>
        ))}
        {app.types.map((t) => (
          <li key={t}>
            <Chip size="sm" tone="pitch">
              {t}
            </Chip>
          </li>
        ))}
        {app.year ? (
          <li>
            <Chip size="sm" tone="signal">
              {app.year}
            </Chip>
          </li>
        ) : null}
      </ul>
    </div>
  );
}
