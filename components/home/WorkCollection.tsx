import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { StatChip } from "@/components/ui/StatChip";
import { UnderlineLink } from "@/components/ui/UnderlineLink";
import { DataPipelineVisual } from "@/components/work/DataPipelineVisual";
import { WorkVisual } from "@/components/work/WorkVisual";
import { accentClasses } from "@/components/work/accent";
import { caseStudies, workHighlights } from "@/data/caseStudies";
import type { CaseStudy } from "@/types/content";

/** The capability each study demonstrates, shown above the row title. */
const CAPABILITY: Record<string, string> = {
  "streaming-apps": "project management range",
  "utilio-clinical-documentation": "founding product · zero to one",
  "biofeedback-nutrition-rct": "research outside my domain",
};

const TITLE_CLASS =
  "font-display text-[34px] font-extrabold leading-[1.02] tracking-[-0.025em] text-ink text-balance sm:text-[40px] lg:text-[44px]";

function Dot({ accent }: { accent: CaseStudy["accent"] }) {
  return (
    <span
      aria-hidden="true"
      className={`ml-1 inline-block h-[0.2em] w-[0.2em] rounded-full align-baseline ${accentClasses[accent].dot}`}
    />
  );
}

function Label({ accent, children }: { accent: CaseStudy["accent"]; children: ReactNode }) {
  const text = accentClasses[accent].text;
  // signal (amber) fails contrast as small text, so fall back to ink-soft
  return (
    <p className={`mb-4 font-mono text-xs lowercase ${text === "text-signal" ? "text-ink-soft" : text}`}>
      {children}
    </p>
  );
}

/** Alternating split row: copy on one side, visual on the other. */
function Row({ flipped, copy, visual }: { flipped: boolean; copy: ReactNode; visual: ReactNode }) {
  return (
    <article className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
      <div className={flipped ? "md:order-2" : undefined}>{copy}</div>
      <div className={flipped ? "md:order-1" : undefined}>{visual}</div>
    </article>
  );
}

export function WorkCollection() {
  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-24 py-20 md:py-28">
      <Container>
        <SectionHeader
          id="work-heading"
          eyebrow="collection of work"
          title="Selected case studies"
          intro="each one shows a different muscle: running delivery at scale, building a product from zero, and designing rigorous research outside my own field. plus the data plumbing from a co-op at bell."
        />

        <ol className="space-y-20 md:space-y-28">
          {caseStudies.map((study, i) => {
            const href = `/work/${study.slug}`;
            const comingSoon = study.status === "coming-soon";
            return (
              <Reveal as="li" key={study.slug}>
                <Row
                  flipped={i % 2 === 1}
                  visual={<WorkVisual study={study} />}
                  copy={
                    <>
                      {CAPABILITY[study.slug] ? (
                        <Label accent={study.accent}>{CAPABILITY[study.slug]}</Label>
                      ) : null}
                      <h3 className={TITLE_CLASS}>
                        <Link
                          href={href}
                          className="rounded-sm transition-colors hover:text-ink-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                        >
                          {study.shortTitle}
                          <Dot accent={study.accent} />
                        </Link>
                      </h3>
                      <p className="mt-5 max-w-md text-[17px] leading-relaxed text-ink-soft">
                        {study.oneLiner}
                      </p>
                      <p className="mt-4 font-mono text-xs lowercase text-ink-soft">
                        case study · {study.readMinutes} min read
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                        {comingSoon ? (
                          <span className="font-mono text-sm text-ink-soft">
                            coming soon <span aria-hidden="true">🔒</span>
                          </span>
                        ) : (
                          <UnderlineLink href={href} arrow="↗">
                            view case study
                          </UnderlineLink>
                        )}
                        {study.relatedHref ? (
                          <Link
                            href={study.relatedHref}
                            className="text-sm font-medium text-ink-soft underline-offset-4 transition-colors hover:text-ink hover:underline"
                          >
                            {study.relatedLabel ?? "related work"} →
                          </Link>
                        ) : null}
                      </div>
                    </>
                  }
                />
              </Reveal>
            );
          })}

          {workHighlights.map((h, j) => (
            <Reveal as="li" key={h.id}>
              <Row
                flipped={(caseStudies.length + j) % 2 === 1}
                visual={<DataPipelineVisual />}
                copy={
                  <>
                    <Label accent={h.accent}>{h.label}</Label>
                    <h3 className={TITLE_CLASS}>
                      {h.title}
                      <Dot accent={h.accent} />
                    </h3>
                    <p className="mt-5 max-w-md text-[17px] leading-relaxed text-ink-soft">
                      {h.oneLiner}
                    </p>
                    <ul aria-label={`${h.title} highlights`} className="mt-6 flex flex-wrap gap-2">
                      {h.chips.map((c) => (
                        <li key={c}>
                          <StatChip value={c} tone={h.accent} />
                        </li>
                      ))}
                    </ul>
                  </>
                }
              />
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
