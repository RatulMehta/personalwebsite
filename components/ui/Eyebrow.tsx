import type { ReactNode } from "react";
import { cn } from "./cn";

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-mono text-[12px] leading-none font-medium tracking-[0.08em] text-ink-ghost uppercase",
        className,
      )}
    >
      {children}
    </p>
  );
}
