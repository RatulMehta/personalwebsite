"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { StatChip } from "@/components/ui/StatChip";
import type { CaseStudy } from "@/types/content";
import { accentClasses } from "./accent";

/** Chip anchor spots around the panel (literal classes for Tailwind). */
const SPOTS = [
  "left-[6%] top-[10%]",
  "right-[6%] top-[22%]",
  "left-[10%] bottom-[14%]",
  "right-[8%] bottom-[8%]",
];

const DRIFT = [
  { y: [0, -6, 0], x: [0, 2, 0], duration: 7 },
  { y: [0, 6, 0], x: [0, -3, 0], duration: 8.5 },
  { y: [0, -5, 0], x: [0, -2, 0], duration: 6.5 },
  { y: [0, 5, 0], x: [0, 3, 0], duration: 9 },
];

export function FloatingStatPanel({ study }: { study: CaseStudy }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const accent = accentClasses[study.accent];
  const animate = inView && !reduce;
  const comingSoon = study.status === "coming-soon";

  return (
    <div
      ref={ref}
      className={`relative aspect-[5/4] w-full overflow-hidden rounded-[14px] ${accent.soft}`}
    >
      {/* centre "screen" */}
      <div className="absolute inset-0 flex items-center justify-center p-10 sm:p-14">
        <div
          aria-hidden="true"
          className="w-full max-w-[280px] rounded-[14px] border border-line bg-surface p-5"
        >
          <div className="mb-4 flex gap-1.5">
            <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
            <span className="h-2 w-2 rounded-full bg-studio" />
            <span className="h-2 w-2 rounded-full bg-studio" />
          </div>
          <p className="font-display text-lg font-bold leading-tight tracking-[-0.025em] text-ink">
            {study.shortTitle}
          </p>
          <p className="mt-2 font-mono text-[11px] leading-relaxed text-ink-soft">
            {comingSoon
              ? "coming soon 🔒"
              : study.platforms.slice(0, 4).join(" · ").toLowerCase()}
          </p>
          <div className="mt-4 space-y-1.5">
            <span className="block h-1.5 w-full rounded-full bg-surface-sunk" />
            <span className="block h-1.5 w-4/5 rounded-full bg-surface-sunk" />
            <span className="block h-1.5 w-3/5 rounded-full bg-surface-sunk" />
          </div>
        </div>
      </div>

      {/* floating stat chips */}
      <ul aria-label={`${study.shortTitle} highlights`}>
        {study.chips.slice(0, SPOTS.length).map((chip, i) => {
          const d = DRIFT[i % DRIFT.length];
          return (
            <motion.li
              key={chip}
              className={`absolute ${SPOTS[i]}`}
              animate={animate ? { y: d.y, x: d.x } : { y: 0, x: 0 }}
              transition={
                animate
                  ? {
                      duration: d.duration,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.4,
                    }
                  : { duration: 0 }
              }
            >
              <StatChip value={chip} tone={study.accent} />
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
