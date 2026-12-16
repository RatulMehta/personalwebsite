import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "./cn";

type Arrow = "↗" | "↘" | "→" | "←";

const nudge: Record<Arrow, string> = {
  "↗": "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
  "↘": "group-hover:translate-x-0.5 group-hover:translate-y-0.5",
  "→": "group-hover:translate-x-1",
  "←": "group-hover:-translate-x-1",
};

/** Bold text with a 2px kurta underline; the arrow nudges on hover. */
export function UnderlineLink({
  href,
  children,
  arrow,
  external = false,
  className,
}: {
  href: string;
  children: ReactNode;
  arrow?: Arrow;
  external?: boolean;
  className?: string;
}) {
  const classes = cn(
    "group inline-flex items-baseline gap-1.5 font-semibold text-ink",
    "underline decoration-kurta decoration-2 underline-offset-[6px]",
    "transition-colors duration-200 hover:text-kurta",
    className,
  );
  const content = (
    <>
      {arrow === "←" ? <ArrowGlyph arrow={arrow} /> : null}
      <span>{children}</span>
      {arrow && arrow !== "←" ? <ArrowGlyph arrow={arrow} /> : null}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

function ArrowGlyph({ arrow }: { arrow: Arrow }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block text-kurta no-underline transition-transform duration-[240ms] ease-[cubic-bezier(0.3,1.3,0.5,1)]",
        nudge[arrow],
      )}
    >
      {arrow}
    </span>
  );
}
