"use client";

import { useId } from "react";

/**
 * Namaste pose built on the idle-front frame (124×157): the hanging hands are masked out and
 * forearms + pressed palms are drawn at chest height in the frame's own skin/outline colours.
 * Coordinates and colours were sampled from public/mini-ratul/idle-front.png:
 *   hands at x 31–47 / 85–101, y 86–112 · sleeve cuffs end at y ≈ 85 · body centre x ≈ 67
 *   skin #f5ba92 · outline #1b1416 · kurta #ae2b67
 */
const OUT = "#1b1416";
const SKIN = "#f5ba92";
const SHADE = "#dd9a73";
const CUFF = "#ae2b67";

export function NamasteFigure({ src, className }: { src: string; className?: string }) {
  const maskId = `mr-namaste-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg
      viewBox="0 0 124 157"
      width={124}
      height={157}
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="124" height="157">
          <rect width="124" height="157" fill="#fff" />
          {/* hide the hands hanging at the sides */}
          <rect x="28" y="86" width="21" height="28" fill="#000" />
          <rect x="84" y="86" width="21" height="28" fill="#000" />
        </mask>
      </defs>
      <image href={src} width="124" height="157" mask={`url(#${maskId})`} />
      {/* forearms, from the sleeve cuffs in toward the chest */}
      <path d="M33 85 L47 85 L63 80 L63 90 L46 95 L33 94 Z" fill={OUT} />
      <path d="M35 87 L47 87 L62 82 L62 88 L46 93 L35 92 Z" fill={SKIN} />
      <path d="M35 91 L46 91 L62 86 L62 88 L46 93 L35 92 Z" fill={SHADE} />
      <path d="M100 85 L86 85 L72 80 L72 90 L87 95 L100 94 Z" fill={OUT} />
      <path d="M98 87 L86 87 L73 82 L73 88 L87 93 L98 92 Z" fill={SKIN} />
      <path d="M98 91 L87 91 L73 86 L73 88 L87 93 L98 92 Z" fill={SHADE} />
      {/* palms pressed together, fingertips up */}
      <path d="M61 70 L64 64 L71 64 L74 70 L74 91 L61 91 Z" fill={OUT} />
      <path d="M63 70 L65 66 L70 66 L72 70 L72 89 L63 89 Z" fill={SKIN} />
      <rect x="67" y="67" width="1" height="22" fill={SHADE} />
      <rect x="63" y="85" width="9" height="4" fill={SHADE} />
      {/* sleeve cuffs over the elbows */}
      <rect x="33" y="84" width="14" height="2" fill={CUFF} />
      <rect x="86" y="84" width="14" height="2" fill={CUFF} />
    </svg>
  );
}
