"use client";

import type { MouseEventHandler, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { pressProps } from "@/lib/motion";
import { cn } from "./cn";
import { toneSoft, toneSolid, type Tone } from "./tones";

export type { Tone } from "./tones";

/** Pill chip. Renders a <button> (spring press) when `onClick` is given, else a <span>. */
export function Chip({
  children,
  tone = "neutral",
  active = false,
  onClick,
  size = "md",
  className,
  "aria-pressed": ariaPressed,
}: {
  children: ReactNode;
  tone?: Tone;
  active?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  size?: "sm" | "md";
  className?: string;
  "aria-pressed"?: boolean;
}) {
  const reduce = useReducedMotion();
  const classes = cn(
    "inline-flex items-center gap-1.5 rounded-full border whitespace-nowrap select-none",
    size === "sm"
      ? "h-7 px-2.5 text-[13px]"
      : "h-9 px-3.5 text-[14px]",
    "font-medium leading-none",
    active ? toneSolid[tone] : toneSoft[tone],
    className,
  );

  if (onClick) {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        aria-pressed={ariaPressed}
        className={cn(
          classes,
          "cursor-pointer transition-colors duration-150",
          !active && "hover:border-line-strong",
        )}
        {...(reduce ? {} : pressProps)}
      >
        {children}
      </motion.button>
    );
  }

  return <span className={classes}>{children}</span>;
}
