"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { springTransition } from "@/lib/motion";
import { cn } from "./cn";

const motionTags = {
  div: motion.div,
  article: motion.article,
  li: motion.li,
} as const;

/** White hairline card. `interactive` adds a 2px hover lift, stronger border and spring press. */
export function Card({
  children,
  className,
  interactive = false,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  as?: "div" | "article" | "li";
}) {
  const reduce = useReducedMotion();
  const Tag = motionTags[as];
  const base = "rounded-[14px] border border-line bg-surface";

  if (!interactive) {
    return <Tag className={cn(base, className)}>{children}</Tag>;
  }

  return (
    <Tag
      className={cn(
        base,
        "transition-colors duration-200 hover:border-line-strong focus-within:border-line-strong",
        className,
      )}
      whileHover={reduce ? undefined : { y: -2, transition: springTransition }}
      whileTap={reduce ? undefined : { scale: 0.985, transition: springTransition }}
    >
      {children}
    </Tag>
  );
}
