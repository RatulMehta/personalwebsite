import type { Metadata } from "next";
import { Suspense } from "react";
import { allPlatforms, allTypes, streamingApps, totalBudgetUsd } from "@/data/streamingApps";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { StatChip } from "@/components/ui/StatChip";
import { UnderlineLink } from "@/components/ui/UnderlineLink";
import { ArchiveExplorer } from "@/components/archive/ArchiveExplorer";
import { ArchiveFallback } from "@/components/archive/ArchiveFallback";
import { WorkedWithList } from "@/components/archive/WorkedWithList";
import { formatBudget } from "@/components/archive/archiveUtils";

export const metadata: Metadata = {
  title: "Selected Projects & Impact",
  description: `${streamingApps.length} documented streaming launches, migrations and integrations by Ratul Mehta — ${formatBudget(totalBudgetUsd)}+ in delivery budgets across Roku, Samsung, Comcast, Fire TV, Apple Vision Pro and more.`,
  alternates: { canonical: "/projects-portfolio" },
};

export default function ProjectsPortfolioPage() {
  const budget = formatBudget(totalBudgetUsd);
  const budgeted = streamingApps.filter((a) => a.budgetUsd).length;

  return (
    <Container className="pt-28 md:pt-36">
      <header className="max-w-3xl">
        <Eyebrow>streaming archive · {streamingApps.length} projects</Eyebrow>
        <h1 className="mt-4 font-display text-[44px] font-extrabold leading-[1.02] tracking-[-0.025em] text-ink md:text-[72px]">
          selected projects &amp; impact
        </h1>
        <Reveal delay={0.08}>
          <p className="mt-6 text-[17px] leading-[1.6] text-ink-soft md:text-[19px]">
            {streamingApps.length} documented projects, ≈{budget} in delivery budgets, from national broadcasters to
            kids&apos; apps to ar headsets. search it, filter it by platform or type, and open any card for the
            challenge, the call i made and what shipped.
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="archive at a glance">
            <li>
              <StatChip value={`${budget}+`} label={`budgets across ${budgeted} projects`} tone="signal" />
            </li>
            <li>
              <StatChip value={String(streamingApps.length)} label="launches & migrations" tone="kurta" />
            </li>
            <li>
              <StatChip value={String(allPlatforms.length)} label="platforms & backends" tone="pitch" />
            </li>
            <li>
              <StatChip value={String(allTypes.length)} label="kinds of engagement" />
            </li>
          </ul>
        </Reveal>
      </header>

      <section aria-labelledby="all-projects" className="mt-14 md:mt-20">
        <h2 id="all-projects" className="sr-only">
          all projects
        </h2>
        <Suspense fallback={<ArchiveFallback />}>
          <ArchiveExplorer />
        </Suspense>
      </section>

      <WorkedWithList />

      <nav aria-label="related" className="mt-20 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-8">
        <UnderlineLink href="/work/streaming-apps" arrow="→">
          read the streaming case study
        </UnderlineLink>
        <UnderlineLink href="/" arrow="←">
          back home
        </UnderlineLink>
      </nav>
    </Container>
  );
}
