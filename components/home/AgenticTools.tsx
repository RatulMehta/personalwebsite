"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Chip } from "@/components/ui/Chip";
import { UnderlineLink } from "@/components/ui/UnderlineLink";
import { agenticTools, type AgenticToolEntry } from "@/data/agenticTools";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

function StatusBadge({ status }: { status: AgenticToolEntry["status"] }) {
  const live = status === "live";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] lowercase ${
        live ? "border-pitch/30 bg-pitch-soft text-ink" : "border-dashed border-line-strong text-ink-soft"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${live ? "bg-pitch" : "bg-signal"}`}
      />
      {live ? "live" : "in the works"}
    </span>
  );
}

function ToolCard({ tool, index }: { tool: AgenticToolEntry; index: number }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const panelId = `${useId()}-details`;

  return (
    <li
      className={`flex flex-col rounded-[14px] border p-6 md:p-8 ${
        tool.status === "live" ? "border-line bg-surface" : "border-dashed border-line-strong bg-paper"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
          tool {String(index + 1).padStart(2, "0")}
        </span>
        <StatusBadge status={tool.status} />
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

      <div className="mt-6">
        <motion.button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          whileTap={reduce ? undefined : { scale: 0.97 }}
          transition={{ duration: 0.24, ease: [0.3, 1.3, 0.5, 1] }}
          className="rounded-full border border-line-strong px-4 py-2 font-mono text-xs text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {open ? "hide details −" : "why it matters for pms +"}
        </motion.button>
      </div>

      <div id={panelId}>
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              key="details"
              initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, height: "auto" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: reduce ? 0.15 : 0.45, ease: EASE_OUT }}
              className="overflow-hidden"
            >
              <dl className="mt-6 space-y-5 border-t border-line pt-6">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
                    the problem
                  </dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-ink-soft">{tool.problem}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
                    {tool.status === "live" ? "what it does" : "where it's heading"}
                  </dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-ink-soft">{tool.result}</dd>
                </div>
              </dl>
              {tool.demoHref ? (
                <div className="mt-6">
                  <UnderlineLink href={tool.demoHref} arrow="↗" external>
                    see the demo
                  </UnderlineLink>
                </div>
              ) : null}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </li>
  );
}

export function AgenticTools() {
  return (
    <section id="tools" aria-labelledby="tools-heading" className="scroll-mt-24 py-20 md:py-28">
      <Container>
        <SectionHeader
          id="tools-heading"
          eyebrow="agentic tools & products"
          title="AI tools for the PM workflow"
          intro="agents i build to take the slow, manual parts out of product and project work."
        />
        <ul className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 md:gap-6">
          {agenticTools.map((tool, i) => (
            <ToolCard key={tool.id} tool={tool} index={i} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
