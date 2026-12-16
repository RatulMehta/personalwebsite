"use client";

import { motion, type MotionValue } from "framer-motion";
import { useEffect, useState } from "react";
import { NamasteFigure } from "./NamasteFigure";

export type SpriteState = "idle" | "walk" | "run" | "talk" | "namaste";

/** Ratul's pixel frames (124×157, transparent, feet on the bottom baseline, facing right). */
const BASE = "/mini-ratul";
export const SPRITE_FRAMES = {
  idleFront: `${BASE}/idle-front.png`,
  idle34: `${BASE}/idle-34.png`,
  idleSide: `${BASE}/idle-side.png`,
  walk1: `${BASE}/walk-1.png`,
  walk2: `${BASE}/walk-2.png`,
  walk3: `${BASE}/walk-3.png`,
  run1: `${BASE}/run-1.png`,
  run2: `${BASE}/run-2.png`,
  run3: `${BASE}/run-3.png`,
} as const;
export const SPRITE_W = 124;
export const SPRITE_H = 157;

/**
 * Walk: the sheet's walk-1/2/3 are all near-identical wide strides (contact poses), and
 * idle-side has the legs together, which reads as the passing pose. So a 4-beat
 * contact → passing → contact → passing cycle: walk-1 → idle-side → walk-3 → idle-side.
 * Each frame carries its own vertical offset (px, + = down): down on contact, up on passing.
 */
const WALK_CYCLE = [
  { src: SPRITE_FRAMES.walk1, y: 1 },
  { src: SPRITE_FRAMES.idleSide, y: -1 },
  { src: SPRITE_FRAMES.walk3, y: 1 },
  { src: SPRITE_FRAMES.idleSide, y: -1 },
];
/** Run: 1-2-3-2 ping-pong; run-2 is the airborne frame, so it rides highest. */
const RUN_CYCLE = [
  { src: SPRITE_FRAMES.run1, y: 1.5 },
  { src: SPRITE_FRAMES.run2, y: -2 },
  { src: SPRITE_FRAMES.run3, y: 1.5 },
  { src: SPRITE_FRAMES.run2, y: -2 },
];
/**
 * Frames advance by distance travelled (not time) so feet don't slide:
 * walk ≈ 11px per frame (≈ 6–7 fps at 70 px/s), run ≈ 17px per frame (≈ 11 fps at 190 px/s).
 */
export const WALK_STRIDE_PX = 11;
export const RUN_STRIDE_PX = 17;
/** Forward lean while running (deg). */
const RUN_LEAN_DEG = 4;
/** Ignore jumps bigger than this between updates (placements, resize clamps), not steps. */
const MAX_STEP_PX = 40;

/** Idle "glance" (turn to 3/4, sometimes on to side, then back): every 5–9 s. */
const GLANCE_MIN_MS = 5000;
const GLANCE_JITTER_MS = 4000;

/* preload + decode every frame once per page load, kept alive so the swaps never flicker */
let preloaded: HTMLImageElement[] | null = null;
function preloadFrames() {
  if (preloaded || typeof window === "undefined") return;
  preloaded = Object.values(SPRITE_FRAMES).map((src) => {
    const img = new Image();
    img.decoding = "async";
    img.src = src;
    img.decode?.().catch(() => {});
    return img;
  });
}

type Props = {
  state: SpriteState;
  /** 1 = facing right, -1 = facing left (mirrored with scaleX(-1)). */
  facing: 1 | -1;
  /** Horizontal position; the walk/run frames advance with the distance it travels. */
  x: MotionValue<number>;
  /** Reduced motion: no breathing, no glances, no bow. */
  still?: boolean;
  /** Length of the namaste (bow + bubble) when state is "namaste"; changes restart it via `namasteKey`. */
  namasteMs?: number;
  namasteKey?: number;
  className?: string;
};

export function MiniRatulSprite({ state, facing, x, still = false, namasteMs = 1200, namasteKey = 0, className }: Props) {
  const [walkStep, setWalkStep] = useState(0);
  const [runStep, setRunStep] = useState(0);
  const [glance, setGlance] = useState<string | null>(null);

  useEffect(preloadFrames, []);

  /* distance-driven frame clock (setState only in the motion-value callback) */
  useEffect(() => {
    let last = x.get();
    let travelled = 0;
    return x.on("change", (v) => {
      const d = Math.abs(v - last);
      last = v;
      if (d > MAX_STEP_PX) return;
      travelled += d;
      setWalkStep(Math.floor(travelled / WALK_STRIDE_PX));
      setRunStep(Math.floor(travelled / RUN_STRIDE_PX));
    });
  }, [x]);

  /* idle glances (randomness only after mount) */
  const idle = state === "idle" && !still;
  useEffect(() => {
    if (!idle) return;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    const loop = () =>
      later(() => {
        const toSide = Math.random() < 0.45;
        setGlance(SPRITE_FRAMES.idle34);
        if (toSide) later(() => setGlance(SPRITE_FRAMES.idleSide), 260);
        later(() => setGlance(toSide ? SPRITE_FRAMES.idle34 : null), toSide ? 1300 : 1100);
        if (toSide) later(() => setGlance(null), 1560);
        later(loop, 1600);
      }, GLANCE_MIN_MS + Math.random() * GLANCE_JITTER_MS);
    later(() => setGlance(null), 0); // drop any glance interrupted by a previous walk
    loop();
    // glances are ignored outside idle (see `src` below)
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [idle]);

  const moving = state === "walk" || state === "run";
  const frame = state === "walk" ? WALK_CYCLE[walkStep % 4] : state === "run" ? RUN_CYCLE[runStep % 4] : null;
  const src = frame ? frame.src : idle && glance ? glance : SPRITE_FRAMES.idleFront;
  const stepY = frame && !still ? frame.y : 0;

  /* idle = gentle breathe (scaleY from the feet); talk = tiny bounce; moving = no float at all */
  const motionProps = still || moving
    ? { animate: { y: 0, scaleY: 1 }, transition: { duration: 0 } }
    : state === "talk"
      ? { animate: { y: [0, -3, 0], scaleY: 1 }, transition: { duration: 0.34, repeat: Infinity, ease: "easeOut" as const } }
      : { animate: { y: 0, scaleY: [1, 1.018, 1] }, transition: { duration: 2.8, repeat: Infinity, ease: "easeInOut" as const } };

  const lean = state === "run" && !still ? ` rotate(${RUN_LEAN_DEG}deg)` : "";

  if (state === "namaste") {
    const sec = namasteMs / 1000;
    return (
      <div className="relative">
        {/* tiny speech bubble: pops in, holds, fades out */}
        <motion.span
          key={`bubble-${namasteKey}`}
          aria-hidden="true"
          initial={{ opacity: 0, y: still ? 0 : 6, scale: still ? 1 : 0.85 }}
          animate={{ opacity: [0, 1, 1, 0], y: still ? 0 : [6, 0, 0, -4], scale: still ? 1 : [0.85, 1.04, 1, 1] }}
          transition={{ duration: sec, times: [0, 0.15, 0.8, 1], ease: "easeOut" }}
          className="pointer-events-none absolute bottom-[calc(100%+4px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[11px] leading-none text-ink"
        >
          namaste 🙏
        </motion.span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[3px] left-1/2 h-[7px] w-[62%] -translate-x-1/2 rounded-[50%]"
          style={{ background: "radial-gradient(ellipse at center, rgb(20 19 16 / 0.28), rgb(20 19 16 / 0) 70%)" }}
        />
        {/* bow: a 3px dip with a slight forward fold (scaleY from the feet), then back up */}
        <motion.div
          key={`bow-${namasteKey}`}
          initial={false}
          animate={still ? { y: 0, scaleY: 1 } : { y: [0, 0, 3, 3, 0], scaleY: [1, 1, 0.965, 0.965, 1] }}
          transition={{ duration: sec * 0.85, times: [0, 0.2, 0.45, 0.7, 1], ease: "easeInOut" }}
          style={{ originX: 0.5, originY: 1 }}
          className="relative"
        >
          <NamasteFigure src={SPRITE_FRAMES.idleFront} className={`relative block select-none ${className ?? ""}`} />
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div initial={false} {...motionProps} style={{ originX: 0.5, originY: 1 }} className="relative">
      {/* soft contact shadow under the feet (does not mirror or bob) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[3px] left-1/2 h-[7px] w-[62%] -translate-x-1/2 rounded-[50%]"
        style={{ background: "radial-gradient(ellipse at center, rgb(20 19 16 / 0.28), rgb(20 19 16 / 0) 70%)" }}
      />
      {/* One <img> whose src swaps between preloaded frames. next/image would re-request per frame. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        width={SPRITE_W}
        height={SPRITE_H}
        draggable={false}
        decoding="async"
        className={`relative block select-none ${className ?? ""}`}
        style={{
          imageRendering: "auto",
          transformOrigin: "50% 100%",
          transform: `translateY(${stepY}px) ${facing === -1 ? "scaleX(-1)" : ""}${lean}`.trim(),
        }}
      />
    </motion.div>
  );
}
