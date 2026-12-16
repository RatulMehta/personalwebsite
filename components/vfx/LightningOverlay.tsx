"use client";

import { useEffect, useRef } from "react";
import { PORTAL_ID, type EmergencePhase } from "@/lib/emergence";
import {
  boltPaths,
  clamp,
  easeOutCubic,
  makeBolt,
  makeEdgeArc,
  polylinePath,
  spawnSparks,
  strokePasses,
  type Box,
  type Pass,
  type Pt,
  type Seg,
  type Spark,
} from "./lightning";
import { BOLT_COLORS as C, EMERGENCE_TIMING as T } from "./timing";

export type EmergenceTarget = { point: Pt; box: Box };

type Props = {
  phase: EmergencePhase;
  /** Where Mini-Ratul lands (viewport coords). Read live every frame. */
  getTarget: () => EmergenceTarget | null;
};

type Sim = {
  chargeAt: number;
  strikeAt: number;
  matAt: number;
  /** Departure: when the reverse arc (sprite → portal) starts, after the namaste. */
  departAt: number;
  /** Loop stops once past this (and particles/rings are done). */
  endAt: number;
  frame: number;
  arcs: Pt[][];
  bolt: Seg[];
  sparks: Spark[];
  sparksSpawned: boolean;
  lastNow: number;
};

const freshSim = (): Sim => ({
  chargeAt: 0,
  strikeAt: 0,
  matAt: 0,
  departAt: 0,
  endAt: 0,
  frame: 0,
  arcs: [],
  bolt: [],
  sparks: [],
  sparksSpawned: false,
  lastNow: 0,
});

const ARC_PASSES: Pass[] = [
  { color: C.violet, width: 5, blur: 14, alpha: 0.5 },
  { color: C.kurta, width: 2.4, blur: 8, alpha: 0.85 },
  { color: C.core, width: 1, blur: 0, alpha: 0.95 },
];
const BOLT_MAIN: Pass[] = [
  { color: C.violet, width: 10, blur: 26, alpha: 0.45 },
  { color: C.kurta, width: 5, blur: 14, alpha: 0.8 },
  { color: C.cyan, width: 2.6, blur: 6, alpha: 0.7 },
  { color: C.core, width: 1.6, blur: 0, alpha: 1 },
];
const BOLT_FORK: Pass[] = [
  { color: C.violet, width: 4, blur: 12, alpha: 0.4 },
  { color: C.kurta, width: 2, blur: 6, alpha: 0.7 },
  { color: C.core, width: 0.8, blur: 0, alpha: 0.85 },
];

function portalBox(): Box | null {
  const el = document.getElementById(PORTAL_ID);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { left: r.left, top: r.top, width: r.width, height: r.height };
}

/** Bolt origin: portal centre, clamped into the viewport so a half-scrolled-away portal still fires. */
function boltSource(b: Box | null, w: number, h: number): Pt {
  if (!b) return { x: w * 0.7, y: 0 };
  return { x: clamp(b.left + b.width / 2, 12, w - 12), y: clamp(b.top + b.height / 2, 6, h - 160) };
}

/**
 * Fixed full-viewport canvas for the emergence lightning. pointer-events: none, DPR-aware,
 * one rAF loop that only runs while a sequence (or its residue) is on screen.
 * Mount it only when reduced motion is off.
 */
export function LightningOverlay({ phase, getTarget }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const simRef = useRef<Sim>(freshSim());
  const kickRef = useRef<() => void>(() => {});
  const getTargetRef = useRef(getTarget);

  useEffect(() => {
    getTargetRef.current = getTarget;
  }, [getTarget]);

  /* canvas setup + the single rAF loop */
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let raf = 0;
    let vw = 0;
    let vh = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      vw = window.innerWidth;
      vh = window.innerHeight;
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (now: number) => {
      const s = simRef.current;
      const dt = s.lastNow ? Math.min(0.05, (now - s.lastNow) / 1000) : 0.016;
      s.lastNow = now;
      s.frame++;
      ctx.clearRect(0, 0, vw, vh);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const portal = portalBox();
      const target = getTargetRef.current();
      const src = boltSource(portal, vw, vh);

      /* ---- phase 1 (and fading into 2): charge glow + crawling arcs on the portal */
      if (s.chargeAt && !s.matAt) {
        const k = clamp((now - s.chargeAt) / T.chargingMs, 0, 1);
        const fade = s.strikeAt ? 1 - clamp((now - s.strikeAt) / T.strikingMs, 0, 1) : 1;
        if (portal) {
          const R = Math.max(portal.width, portal.height) * 0.8;
          const g = ctx.createRadialGradient(src.x, src.y, 0, src.x, src.y, R);
          g.addColorStop(0, `rgba(184,20,95,${0.3 * k * fade})`);
          g.addColorStop(0.5, `rgba(139,92,246,${0.14 * k * fade})`);
          g.addColorStop(1, "rgba(34,211,238,0)");
          ctx.fillStyle = g;
          ctx.fillRect(src.x - R, src.y - R, R * 2, R * 2);

          if (s.frame % 2 === 0 || !s.arcs.length) {
            const n = 2 + Math.round(k * 6);
            s.arcs = Array.from({ length: n }, () => makeEdgeArc(portal, 0.04 + Math.random() * 0.09, 5 + k * 4, 3));
          }
          for (const arc of s.arcs) strokePasses(ctx, polylinePath(arc), ARC_PASSES, (0.5 + 0.5 * k) * fade);
        }
      }

      /* ---- phase 2: branching bolt + one flash + shockwave + sparks */
      if (s.strikeAt && target) {
        const since = now - s.strikeAt;
        const ks = since / T.strikingMs;

        if (ks < 1) {
          if (s.frame % 3 === 0 || !s.bolt.length) {
            s.bolt = makeBolt(src, target.point, { generations: 6, roughness: 0.18, forkChance: 0.32 });
          }
          const a = (ks < 0.75 ? 1 : (1 - ks) / 0.25) * (0.75 + Math.random() * 0.25);
          const { main, forks } = boltPaths(s.bolt);
          strokePasses(ctx, forks, BOLT_FORK, a);
          strokePasses(ctx, main, BOLT_MAIN, a);
        }

        // single, moderate flash (≤ 1 flash total, well under 3/s)
        if (since < T.flashMs) {
          const f = 1 - since / T.flashMs;
          ctx.globalAlpha = 0.14 * f;
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, vw, vh);
          const core = ctx.createRadialGradient(target.point.x, target.point.y, 0, target.point.x, target.point.y, 90);
          core.addColorStop(0, `rgba(255,255,255,${0.7 * f})`);
          core.addColorStop(1, "rgba(184,20,95,0)");
          ctx.globalAlpha = 1;
          ctx.fillStyle = core;
          ctx.fillRect(target.point.x - 90, target.point.y - 90, 180, 180);
        }

        // ground shockwave ring at the landing spot
        const kr = since / T.shockwaveMs;
        if (kr < 1) {
          const e = easeOutCubic(kr);
          const r = 8 + e * 160;
          const groundY = target.box.top + target.box.height;
          const ring = new Path2D();
          ring.ellipse(target.point.x, groundY, r, r * 0.28, 0, 0, Math.PI * 2);
          strokePasses(ctx, ring, [
            { color: C.violet, width: 6 * (1 - kr), blur: 14, alpha: 0.5 * (1 - kr) },
            { color: C.cyan, width: 2 * (1 - kr) + 0.5, blur: 4, alpha: 0.9 * (1 - kr) },
          ]);
        }

        if (!s.sparksSpawned) {
          s.sparksSpawned = true;
          s.sparks = spawnSparks(
            { x: target.point.x, y: target.box.top + target.box.height - 6 },
            now,
            34,
            [C.core, C.cyan, C.kurta, C.violet],
          );
        }
      }

      /* ---- phase 3: residual micro-arcs around Mini-Ratul */
      if (s.matAt && target) {
        const km = (now - s.matAt) / T.residualMs;
        if (km < 1) {
          if (s.frame % 2 === 0 || !s.arcs.length) {
            const n = 1 + Math.round(4 * (1 - km));
            s.arcs = Array.from({ length: n }, () => makeEdgeArc(target.box, 0.04 + Math.random() * 0.06, 3, 2));
          }
          for (const arc of s.arcs) strokePasses(ctx, polylinePath(arc), ARC_PASSES, 0.9 * (1 - km));
        }
      }

      /* ---- departure: micro-arcs gather on Mini-Ratul, then a thin reverse arc back to the portal */
      if (s.departAt && target && now >= s.departAt) {
        const kd = (now - s.departAt) / T.dematerializeMs;
        if (kd < 1) {
          if (s.frame % 2 === 0 || !s.arcs.length) {
            s.arcs = Array.from({ length: 2 + Math.round(3 * kd) }, () =>
              makeEdgeArc(target.box, 0.04 + Math.random() * 0.06, 3, 2),
            );
          }
          for (const arc of s.arcs) strokePasses(ctx, polylinePath(arc), ARC_PASSES, 0.8);
          if (kd > 0.35) {
            if (s.frame % 3 === 0 || !s.bolt.length) {
              s.bolt = makeBolt(target.point, src, { generations: 5, roughness: 0.14, forkChance: 0.12 });
            }
            const a = (kd < 0.8 ? 0.7 : (0.7 * (1 - kd)) / 0.2) * (0.7 + Math.random() * 0.3);
            const { main, forks } = boltPaths(s.bolt);
            strokePasses(ctx, forks, BOLT_FORK, a * 0.6);
            strokePasses(ctx, main, BOLT_FORK, a); // thinner passes than the strike: no flash, no shockwave
          }
        }
      }

      /* sparks (all phases after strike) */
      if (s.sparks.length) {
        ctx.lineWidth = 1.4;
        s.sparks = s.sparks.filter((p) => now - p.born < p.life);
        for (const p of s.sparks) {
          p.vy += 900 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          const life = 1 - (now - p.born) / p.life;
          ctx.globalAlpha = life;
          ctx.strokeStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 0.025, p.y - p.vy * 0.025);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
      }

      ctx.globalCompositeOperation = "source-over";

      const ringDone = !s.strikeAt || now - s.strikeAt > T.shockwaveMs;
      if (now > s.endAt && !s.sparks.length && ringDone) {
        ctx.clearRect(0, 0, vw, vh);
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(draw);
    };

    kickRef.current = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      kickRef.current = () => {};
      window.removeEventListener("resize", resize);
    };
  }, []);

  /* phase → simulation timestamps */
  useEffect(() => {
    const now = performance.now();
    const s = simRef.current;
    switch (phase) {
      case "charging":
        simRef.current = { ...freshSim(), chargeAt: now, endAt: Number.POSITIVE_INFINITY };
        break;
      case "striking":
        if (!s.chargeAt) s.chargeAt = now - T.chargingMs;
        s.strikeAt = now;
        s.endAt = Number.POSITIVE_INFINITY;
        break;
      case "materializing":
        s.matAt = now;
        s.arcs = [];
        s.endAt = now + T.residualMs;
        break;
      case "settled":
        if (s.departAt) simRef.current = freshSim(); // departure cancelled: stop drawing
        else if (!s.matAt) s.endAt = 0; // jumped straight to settled (no sequence): nothing to draw
        break;
      case "departing":
        simRef.current = {
          ...freshSim(),
          departAt: now + T.namasteDepartMs,
          endAt: now + T.namasteDepartMs + T.dematerializeMs,
        };
        break;
      case "hidden":
        simRef.current = freshSim(); // loop sees endAt 0 and clears the canvas
        break;
    }
    kickRef.current();
  }, [phase]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
      style={{ width: "100vw", height: "100vh" }}
    />
  );
}

