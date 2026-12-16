"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { easeOut } from "@/lib/motion";

const motionTags = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
} as const;

/** Fades + rises 16px into view once. Instant (no movement) under reduced motion. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li";
}) {
  const reduce = useReducedMotion();
  const Tag = motionTags[as];
  // The hidden state is identical in both modes so SSR markup always matches.
  const variants: Variants = {
    hidden: { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: reduce
        ? { duration: 0 }
        : { duration: 0.5, ease: easeOut, delay },
    },
  };
  return (
    <Tag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
    >
      {children}
    </Tag>
  );
}
