import { Eyebrow } from "@/components/ui/Eyebrow";
import type { CaseStudy } from "@/types/content";
import { accentClasses } from "./accent";
import { DraftTag } from "./DraftTag";

export function CaseStudyHeader({ study }: { study: CaseStudy }) {
  const accent = accentClasses[study.accent];
  const long = study.title.length > 80;
  const comingSoon = study.status === "coming-soon";

  const meta: { label: string; value: string }[] = [
    { label: "budget", value: study.budget ?? "—" },
    {
      label: "platforms",
      value: study.platforms.length ? study.platforms.join(" · ") : "—",
    },
    { label: "timeframe", value: study.timeframe ?? "—" },
  ];
  // Only coming-soon studies get a status cell; for live studies the
  // project's own state lives in `timeframe` (e.g. "under ICMR review").
  if (comingSoon) meta.push({ label: "status", value: "case study coming soon 🔒" });

  return (
    <header className="pt-10 md:pt-16">
      <Eyebrow>
        {study.client} · {study.role}
      </Eyebrow>
      <h1
        className={`mt-5 max-w-5xl font-display font-extrabold tracking-[-0.025em] text-ink text-balance break-words hyphens-auto ${
          long
            ? "text-[28px] leading-[1.12] sm:text-[34px] lg:text-[42px]"
            : "text-[38px] leading-[1.03] sm:text-[48px] lg:text-[60px]"
        }`}
      >
        {study.title}
        <span
          aria-hidden="true"
          className={`ml-1 inline-block h-[0.18em] w-[0.18em] rounded-full ${accent.dot}`}
        />
      </h1>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <p className="font-mono text-xs lowercase text-ink-soft">
          case study · {study.readMinutes} min read
        </p>
        {study.placeholder ? <DraftTag /> : null}
      </div>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{study.oneLiner}</p>

      <dl
        className={`mt-10 grid grid-cols-1 gap-x-8 gap-y-5 border-y border-line py-6 sm:grid-cols-2 ${
          meta.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"
        }`}
      >
        {meta.map((m) => (
          <div key={m.label} className="min-w-0">
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
              {m.label}
            </dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-ink break-words">{m.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
