"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { isRatulOut, PORTAL_ID, useEmergencePhase } from "@/lib/emergence";
import { cn } from "./cn";

/**
 * Hero portrait frame = "the portal" (id={PORTAL_ID}). While Mini-Ratul is out
 * (any phase but "hidden") the photo dissolves and a faint empty-portal ring glows.
 * SSR / first hydration always render the normal portrait (server snapshot is
 * "hidden"), so the LCP image is visible in server HTML.
 */
export function PortalPortrait() {
  const out = isRatulOut(useEmergencePhase());
  const reduce = useReducedMotion();

  return (
    <div className="group relative">
      <div
        id={PORTAL_ID}
        data-portal-state={out ? "empty" : "occupied"}
        className="relative -rotate-2 overflow-hidden rounded-[22px] border border-line bg-studio transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-0"
      >
        <Image
          src="/portrait.jpg"
          alt="Ratul Mehta smiling in a magenta elephant-print kurta"
          width={1000}
          height={1180}
          preload
          sizes="(min-width: 1280px) 420px, (min-width: 768px) 38vw, 380px"
          className={cn(
            "h-auto w-full ease-[cubic-bezier(0.16,1,0.3,1)]",
            reduce
              ? "transition-opacity duration-[600ms]"
              : "transition-[opacity,filter,transform] duration-[600ms]",
            out && (reduce ? "opacity-20" : "scale-[0.96] opacity-20 blur-[6px] grayscale"),
          )}
        />
        {/* Empty-portal glow: faint inner ring in kurta → pitch. */}
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 rounded-[22px] transition-opacity duration-[600ms]",
            "bg-[radial-gradient(closest-side,transparent_62%,color-mix(in_srgb,var(--color-kurta)_22%,transparent)_80%,color-mix(in_srgb,var(--color-pitch)_18%,transparent)_92%,transparent)]",
            "shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--color-kurta)_35%,transparent),inset_0_0_42px_color-mix(in_srgb,var(--color-pitch)_22%,transparent)]",
            out ? "opacity-100" : "opacity-0",
          )}
        />
      </div>
    </div>
  );
}
