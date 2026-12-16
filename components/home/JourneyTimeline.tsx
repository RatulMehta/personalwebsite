"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { timeline, type TimelineItem } from "@/data/timeline";

function Milestone({ entry, last }: { entry: TimelineItem; last: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const reached = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });

  return (
    <li ref={ref} className="relative pb-10 pl-10 last:pb-0 xl:pb-0 xl:pl-0 xl:pr-4">
      {/* vertical connector (mobile / tablet) */}
      {!last ? (
        <span
          aria-hidden="true"
          className="absolute left-[7px] top-4 bottom-0 w-0.5 bg-pitch/25 xl:hidden"
        />
      ) : null}

      <span
        aria-hidden="true"
        className={`absolute left-0 top-1 z-10 block h-4 w-4 rounded-full border-2 border-pitch transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none xl:static ${
          reached ? "bg-pitch" : "bg-paper"
        }`}
      />

      <p className="font-mono text-xs lowercase text-ink-soft xl:mt-5">
        {entry.year}
        {entry.placeholder ? (
          <>
            <span aria-hidden="true" className="ml-1 text-ink-soft">
              *
            </span>
            <span className="sr-only"> (details to be confirmed)</span>
          </>
        ) : null}
      </p>
      <p className="mt-1 text-sm text-ink-soft">{entry.place}</p>
      <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-ink">
        {entry.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{entry.detail}</p>
      {entry.chips && entry.chips.length > 0 ? (
        <ul aria-label="co-ops" className="mt-3 flex flex-wrap gap-1.5">
          {entry.chips.map((c) => (
            <li
              key={c}
              className="rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-soft"
            >
              {c}
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function JourneyTimeline() {
  const hasPlaceholderDates = timeline.some((e) => e.placeholder);

  return (
    <section id="journey" aria-labelledby="journey-heading" className="scroll-mt-24 py-20 md:py-28">
      <Container>
        <SectionHeader
          id="journey-heading"
          eyebrow="journey"
          title="From Gurugram to Waterloo"
          intro="gurugram 🇮🇳 → waterloo 🎓 → building across both 🌍"
        />

        <div className="relative pt-2">
          {/* horizontal pitch line (desktop) */}
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-[15px] hidden h-0.5 bg-pitch/25 xl:block"
          />
          <ol className="relative xl:grid xl:grid-cols-6">
            {timeline.map((entry, i) => (
              <Milestone key={entry.id} entry={entry} last={i === timeline.length - 1} />
            ))}
          </ol>
        </div>

        {hasPlaceholderDates ? (
          <p className="mt-10 font-mono text-xs text-ink-soft">
            <span aria-hidden="true">* </span>
            entries marked with an asterisk have details still being confirmed.
          </p>
        ) : null}
      </Container>
    </section>
  );
}
