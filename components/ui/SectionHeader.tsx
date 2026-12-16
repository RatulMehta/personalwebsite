import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { cn } from "./cn";

/**
 * Eyebrow + display h2 + optional intro. `id` goes on the h2 (useful for
 * aria-labelledby); put section anchors (#work etc.) on the <section>.
 */
export function SectionHeader({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  className,
}: {
  id?: string;
  eyebrow: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <header
      className={cn(
        "mb-10 flex flex-col gap-4 md:mb-14",
        centered && "items-center text-center",
        className,
      )}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className="font-display text-[32px] leading-[1.05] font-extrabold tracking-[-0.025em] text-balance text-ink md:text-[46px]"
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "max-w-2xl text-[17px] leading-relaxed text-pretty text-ink-soft",
            centered && "mx-auto",
          )}
        >
          {intro}
        </p>
      ) : null}
    </header>
  );
}
