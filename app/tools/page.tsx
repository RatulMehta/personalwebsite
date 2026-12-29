import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { StatChip } from "@/components/ui/StatChip";
import { Chip } from "@/components/ui/Chip";
import { UnderlineLink } from "@/components/ui/UnderlineLink";
import { ToolStatusBadge } from "@/components/tools/ToolStatusBadge";
import { agenticTools } from "@/data/agenticTools";

export const metadata: Metadata = {
  title: "Built to Solve Real Problems",
  description:
    "Custom AI workflows, agents, and hardware-software rigs built from scratch by Ratul Mehta.",
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  const liveCount = agenticTools.filter((t) => t.status === "live").length;
  const inWorksCount = agenticTools.length - liveCount;

  return (
    <Container className="pt-28 pb-20 md:pt-36 md:pb-28">
      <header className="max-w-3xl">
        <Eyebrow>forward-deployed thinking · {agenticTools.length} builds</Eyebrow>
        <h1 className="mt-4 font-display text-[44px] font-extrabold leading-[1.02] tracking-[-0.025em] text-ink md:text-[72px]">
          built to solve real problems
        </h1>
        <Reveal delay={0.08}>
          <p className="mt-6 text-[17px] leading-[1.6] text-ink-soft md:text-[19px]">
            part product manager, part builder. when a workflow breaks or the gear doesn&apos;t exist, i ship
            a working tool instead of writing a ticket. every card below opens a full breakdown of the
            problem, how it works, the stack behind it, and where it&apos;s heading.
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="tools at a glance">
            <li>
              <StatChip value={String(agenticTools.length)} label="custom builds" tone="kurta" />
            </li>
            <li>
              <StatChip value={String(liveCount)} label="live" tone="pitch" />
            </li>
            <li>
              <StatChip value={String(inWorksCount)} label="in the works" tone="signal" />
            </li>
          </ul>
        </Reveal>
      </header>

      <section aria-labelledby="all-tools-heading" className="mt-14 md:mt-20">
        <h2 id="all-tools-heading" className="sr-only">
          all tools built by me
        </h2>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {agenticTools.map((tool, index) => (
            <li key={tool.id} className="h-full">
              <Link
                href={`/tools/${tool.id}`}
                className={`group flex h-full flex-col rounded-[14px] border p-6 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus md:p-8 ${
                  tool.status === "live"
                    ? "border-line bg-surface hover:border-line-strong"
                    : "border-dashed border-line-strong bg-paper hover:border-ink"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
                    build {String(index + 1).padStart(2, "0")} · {tool.category}
                  </span>
                  <ToolStatusBadge status={tool.status} />
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-ink text-balance md:text-[30px]">
                  {tool.name}
                </h3>
                <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">{tool.tagline}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {tool.stack.map((s) => (
                    <Chip key={s} size="sm">
                      {s}
                    </Chip>
                  ))}
                </div>

                <div className="mt-auto pt-6">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs lowercase text-ink transition-transform duration-200 group-hover:translate-x-0.5">
                    open full breakdown <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="related" className="mt-20 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-8">
        <UnderlineLink href="/projects-portfolio" arrow="→">
          see streaming projects archive
        </UnderlineLink>
        <UnderlineLink href="/" arrow="←">
          back home
        </UnderlineLink>
      </nav>
    </Container>
  );
}
