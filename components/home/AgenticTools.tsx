import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Chip } from "@/components/ui/Chip";
import { UnderlineLink } from "@/components/ui/UnderlineLink";
import { ToolStatusBadge } from "@/components/tools/ToolStatusBadge";
import { agenticTools, type AgenticToolEntry } from "@/data/agenticTools";

const HOMEPAGE_LIMIT = 3;

function ToolCard({ tool, index }: { tool: AgenticToolEntry; index: number }) {
  return (
    <li className="h-full">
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

        <h3 className="mt-5 font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-ink text-balance md:text-[28px]">
          {tool.name}
        </h3>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{tool.tagline}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {tool.stack.slice(0, 4).map((s) => (
            <Chip key={s} size="sm">
              {s}
            </Chip>
          ))}
        </div>

        <div className="mt-auto pt-6">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs lowercase text-ink transition-transform duration-200 group-hover:translate-x-0.5">
            see the build <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </li>
  );
}

export function AgenticTools() {
  const featured = agenticTools.slice(0, HOMEPAGE_LIMIT);

  return (
    <section id="tools" aria-labelledby="tools-heading" className="scroll-mt-24 py-20 md:py-28">
      <Container>
        <SectionHeader
          id="tools-heading"
          eyebrow="forward-deployed thinking"
          title="Built to solve real problems"
          intro="part product manager, part builder. when a workflow breaks or the gear doesn't exist, i ship a working tool instead of writing a ticket."
        />
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {featured.map((tool, i) => (
            <ToolCard key={tool.id} tool={tool} index={i} />
          ))}
        </ul>
        <div className="mt-8">
          <UnderlineLink href="/tools" arrow="→">
            {agenticTools.length > HOMEPAGE_LIMIT
              ? `view all ${agenticTools.length} builds`
              : "explore all builds"}
          </UnderlineLink>
        </div>
      </Container>
    </section>
  );
}
