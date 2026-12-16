"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { StatChip } from "@/components/ui/StatChip";
import type { CaseStudy } from "@/types/content";

/** Spots around (slightly outside, on md+) the visual. Literal classes for Tailwind. */
const SPOTS = [
  "right-3 top-3 md:-right-5 md:top-8",
  "left-3 bottom-3 md:-left-5 md:bottom-10",
  "right-3 bottom-3 md:-right-4 md:bottom-1/3",
  "left-3 top-3 md:-left-5 md:top-1/4",
];

const DRIFT = [
  { y: [0, -6, 0], x: [0, 2, 0], duration: 7 },
  { y: [0, 6, 0], x: [0, -3, 0], duration: 8.5 },
  { y: [0, -5, 0], x: [0, -2, 0], duration: 6.5 },
  { y: [0, 5, 0], x: [0, 3, 0], duration: 7.5 },
];

/** Wraps a work-row visual and floats up to 4 stat chips around it. */
export function FloatingChips({
  chips,
  tone,
  label,
  children,
}: {
  chips: string[];
  tone: CaseStudy["accent"];
  label: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const animate = inView && !reduce;

  return (
    <div ref={ref} className="relative">
      {children}
      <ul aria-label={label}>
        {chips.slice(0, SPOTS.length).map((chip, i) => {
          const d = DRIFT[i];
          return (
            <motion.li
              key={chip}
              className={`absolute z-10 ${SPOTS[i]}`}
              animate={animate ? { y: d.y, x: d.x } : { y: 0, x: 0 }}
              transition={
                animate
                  ? { duration: d.duration, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }
                  : { duration: 0 }
              }
            >
              <StatChip value={chip} tone={tone} />
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
