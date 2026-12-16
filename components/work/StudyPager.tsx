import Link from "next/link";
import type { CaseStudy } from "@/types/content";

function PagerLink({
  study,
  direction,
}: {
  study: CaseStudy;
  direction: "prev" | "next";
}) {
  const isNext = direction === "next";
  return (
    <Link
      href={`/work/${study.slug}`}
      rel={direction}
      className={`group block rounded-[14px] border border-line bg-surface p-5 transition-colors hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus md:p-6 ${
        isNext ? "text-right" : ""
      }`}
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
        {isNext ? "next study →" : "← previous study"}
      </span>
      <span className="mt-2 block font-display text-lg font-bold leading-snug tracking-[-0.02em] text-ink text-balance md:text-xl">
        {study.shortTitle}
      </span>
      {study.status === "coming-soon" ? (
        <span className="mt-1 block font-mono text-xs text-ink-soft">coming soon 🔒</span>
      ) : null}
    </Link>
  );
}

/** Prev / next case-study links; wraps around the collection. */
export function StudyPager({ studies, slug }: { studies: CaseStudy[]; slug: string }) {
  const i = studies.findIndex((s) => s.slug === slug);
  if (i === -1 || studies.length < 2) return null;
  const prev = studies[(i - 1 + studies.length) % studies.length];
  const next = studies[(i + 1) % studies.length];

  return (
    <nav aria-label="More case studies" className="mt-20 grid gap-3 sm:grid-cols-2">
      <PagerLink study={prev} direction="prev" />
      <PagerLink study={next} direction="next" />
    </nav>
  );
}
