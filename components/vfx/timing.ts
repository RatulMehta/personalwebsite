/** Timing + trigger constants for the hero-portal → Mini-Ratul emergence. */
export const EMERGENCE_TIMING = {
  /** Phase 1: arcs crawl around the portal while the charge glow builds. */
  chargingMs: 450,
  /** Phase 2: branching bolt, single core flash, shockwave, sparks. */
  strikingMs: 300,
  /** Phase 3: Mini-Ratul snaps in (turbulence + chromatic split settle). */
  materializingMs: 550,
  /** Residual micro-arcs around Mini-Ratul, counted from the start of phase 3. */
  residualMs: 600,
  /** Duration of the one full-viewport flash at strike (single flash, WCAG 2.3.1). */
  flashMs: 140,
  /** Shockwave ring lifetime from strike start. */
  shockwaveMs: 700,
  /** Scroll past this (px) on the home page to trigger the sequence… */
  triggerScrollY: 60,
  /** …and back above this (px) to reset to "hidden" (hysteresis avoids flapping). */
  resetScrollY: 24,
  /** Arrival namaste after landing in "settled" (bow + bubble), before patrol starts. */
  namasteArriveMs: 1200,
  /** Departure namaste at the start of "departing". */
  namasteDepartMs: 1000,
  /** Departure: reverse materialize + short reverse arc to the portal, then "hidden". */
  dematerializeMs: 450,
  /** Reduced motion: plain opacity fade. */
  reducedFadeMs: 300,
} as const;

/** Shared palette: white core, kurta, electric violet, cyan. */
export const BOLT_COLORS = {
  core: "#ffffff",
  kurta: "#B8145F",
  violet: "#8B5CF6",
  cyan: "#22D3EE",
} as const;
