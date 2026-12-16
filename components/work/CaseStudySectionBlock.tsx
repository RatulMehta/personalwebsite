import type { CaseStudySection, Stat } from "@/types/content";
import { DraftTag } from "./DraftTag";

type Props = {
  id: string;
  index: number;
  title: string;
  section: CaseStudySection;
  /** Only passed for the Impact section. */
  stats?: Stat[];
};

export function CaseStudySectionBlock({ id, index, title, section, stats }: Props) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-28 border-t border-line pt-10 first:border-t-0 first:pt-0">
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-mono text-xs text-ink-soft">
          {String(index + 1).padStart(2, "0")}
        </span>
        {section.placeholder ? <DraftTag /> : null}
      </div>
      <h2
        id={headingId}
        className="mt-3 font-display text-[28px] font-bold leading-tight tracking-[-0.025em] text-ink text-balance md:text-[34px]"
      >
        {title}
      </h2>

      {stats && stats.length > 0 ? (
        <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col-reverse rounded-[14px] border border-line border-t-4 border-t-signal bg-signal-soft p-5 md:p-6"
            >
              {/* dt first in the DOM for semantics; shown below the value */}
              <dt className="mt-3 text-sm leading-snug text-ink-soft">{s.label}</dt>
              <dd className="font-display text-[40px] font-extrabold leading-none tracking-[-0.03em] text-ink md:text-[52px]">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      <div
        className={`mt-6 max-w-[68ch] space-y-5 text-[17px] leading-[1.7] ${
          section.placeholder ? "italic text-ink-soft" : "text-ink-soft"
        }`}
      >
        {section.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {section.bullets && section.bullets.length > 0 ? (
          <ul className="space-y-3 pl-1">
            {section.bullets.map((b, i) => (
              <li key={i} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-kurta" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
