import type { CSSProperties, ReactNode } from "react";
import { cn } from "./cn";

/**
 * Infinite horizontal loop of `children` (rendered twice; the copy is aria-hidden).
 * Pauses on hover/focus. Under prefers-reduced-motion it renders once, wrapped
 * and static. Pure CSS (no client JS), so SSR and hydration always match.
 * Pass `paused` from a visible toggle button so keyboard/touch users can stop
 * it (WCAG 2.2.2); see components/home/WorkedWith.tsx.
 */
export function Marquee({
  children,
  speed = 40,
  paused = false,
  className,
}: {
  children: ReactNode;
  /** Seconds per loop. */
  speed?: number;
  /** Freezes the loop (e.g. from a pause/play button). */
  paused?: boolean;
  className?: string;
}) {
  return (
    <div
      data-marquee
      data-paused={paused ? "true" : "false"}
      className={cn(
        "relative overflow-hidden",
        "[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none]",
        className,
      )}
    >
      <div
        data-marquee-track
        className="flex w-max animate-marquee motion-reduce:w-full motion-reduce:animate-none"
        style={
          {
            "--marquee-duration": `${speed}s`,
            // Inline wins over the animate-marquee shorthand in the utilities layer.
            animationPlayState: paused ? "paused" : undefined,
          } as CSSProperties
        }
      >
        <div className="flex shrink-0 items-center gap-10 pr-10 motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4 motion-reduce:pr-0">
          {children}
        </div>
        <div aria-hidden className="flex shrink-0 items-center gap-10 pr-10 motion-reduce:hidden">
          {children}
        </div>
      </div>
    </div>
  );
}
