"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/**
 * Original animated diagram of the RCT design (no data, no results):
 * 178 participants scatter → cluster into 8 strata → split into 2 arms,
 * with a CGM-style glucose trace drawing across the bottom.
 */

// Token hexes (from CLAUDE.md) so framer-motion can interpolate fill colours.
const INK_GHOST = "#A8A39B";
const INK_SOFT = "#6B675F";
const PITCH = "#2E7D4F";

const W = 480;
const STRATA = 8;
const PER_STRATUM = [23, 23, 22, 22, 22, 22, 22, 22]; // = 178
const COL_W = 420 / STRATA;
const LEFT = 30;
const DOT_TOP = 62;
const STEP = 7.5;
const R = 2.5;

/** Deterministic pseudo-random in [0,1) so SSR and client agree. */
function rand(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

type Dot = {
  key: string;
  arm: 0 | 1; // 0 = intervention, 1 = control
  scatter: { x: number; y: number };
  cluster: { x: number; y: number };
  split: { x: number; y: number };
};

const dots: Dot[] = (() => {
  const out: Dot[] = [];
  let n = 0;
  PER_STRATUM.forEach((count, s) => {
    const centre = LEFT + COL_W * s + COL_W / 2;
    for (let k = 0; k < count; k++) {
      const arm = (k % 2) as 0 | 1;
      const j = Math.floor(k / 2);
      out.push({
        key: `${s}-${k}`,
        arm,
        scatter: {
          x: Math.round((24 + rand(n + 1) * (W - 48)) * 10) / 10,
          y: Math.round((44 + rand(n + 500) * 120) * 10) / 10,
        },
        cluster: {
          x: centre - 1.5 * STEP + (k % 4) * STEP,
          y: DOT_TOP + Math.floor(k / 4) * STEP,
        },
        split: {
          x: centre + (arm === 0 ? -12 : 4.5) + (j % 2) * STEP,
          y: DOT_TOP + Math.floor(j / 2) * STEP,
        },
      });
      n++;
    }
  });
  return out;
})();

// A CGM-like glucose trace: gentle baseline with meal spikes that flatten over time.
const GLUCOSE_PATH = (() => {
  const pts: string[] = [];
  const base = 246;
  for (let i = 0; i <= 120; i++) {
    const x = LEFT + (420 * i) / 120;
    const t = i / 120;
    const damp = 1 - 0.55 * t;
    const spikes =
      Math.max(0, Math.sin(i * 0.42)) ** 3 * 26 * damp +
      Math.sin(i * 0.13) * 4 +
      rand(i + 900) * 2.5;
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${(base - spikes).toFixed(1)}`);
  }
  return pts.join(" ");
})();

const EASE = [0.16, 1, 0.3, 1] as const;

export function TrialDesignVisual({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  const final = Boolean(reduce);
  const play = inView && !reduce;

  return (
    <div
      ref={ref}
      className={`relative w-full overflow-hidden rounded-[14px] border border-line bg-signal-soft ${className}`}
    >
      <svg
        viewBox={`0 0 ${W} 300`}
        role="img"
        aria-label="Diagram of the trial design: 178 participants grouped into 8 strata by age, sex and urban or rural residence, each stratum randomised into an intervention arm and a control arm, with continuous glucose monitoring over a 24-month follow-up."
        className="block h-auto w-full"
      >
        <text x={LEFT} y={28} className="fill-ink font-mono" fontSize={11} fontWeight={600}>
          n=178 · 8 strata · 2 arms · 24 mo
        </text>

        {/* strata guides */}
        {PER_STRATUM.map((_, s) => (
          <g key={s}>
            <line
              x1={LEFT + COL_W * s + 4}
              x2={LEFT + COL_W * (s + 1) - 4}
              y1={DOT_TOP + 6 * STEP + 6}
              y2={DOT_TOP + 6 * STEP + 6}
              stroke={INK_GHOST}
              strokeOpacity={0.5}
            />
            <text
              x={LEFT + COL_W * s + COL_W / 2}
              y={DOT_TOP + 6 * STEP + 20}
              textAnchor="middle"
              fontSize={8.5}
              className="fill-ink-soft font-mono"
            >
              S{s + 1}
            </text>
          </g>
        ))}

        {/* participants */}
        {dots.map((d, i) => {
          const to = d.arm === 0 ? PITCH : INK_SOFT;
          if (final) {
            return <circle key={d.key} cx={d.split.x} cy={d.split.y} r={R} fill={to} />;
          }
          return (
            <motion.circle
              key={d.key}
              r={R}
              initial={{ cx: d.scatter.x, cy: d.scatter.y, fill: INK_GHOST }}
              animate={
                play
                  ? {
                      cx: [d.scatter.x, d.cluster.x, d.cluster.x, d.split.x],
                      cy: [d.scatter.y, d.cluster.y, d.cluster.y, d.split.y],
                      fill: [INK_GHOST, INK_GHOST, INK_GHOST, to],
                    }
                  : undefined
              }
              transition={{
                duration: 2.6,
                times: [0, 0.42, 0.6, 1],
                ease: EASE,
                delay: 0.2 + (i % 23) * 0.012,
              }}
            />
          );
        })}

        {/* legend */}
        <g className="font-mono" fontSize={9}>
          <circle cx={LEFT + 4} cy={178} r={3.5} fill={PITCH} />
          <text x={LEFT + 13} y={181} className="fill-ink-soft">
            intervention · 89
          </text>
          <circle cx={LEFT + 128} cy={178} r={3.5} fill={INK_SOFT} />
          <text x={LEFT + 137} y={181} className="fill-ink-soft">
            control · 89
          </text>
        </g>

        {/* CGM trace */}
        <text x={LEFT} y={208} fontSize={9} className="fill-ink-soft font-mono">
          cgm · glucose
        </text>
        <line x1={LEFT} x2={LEFT + 420} y1={262} y2={262} stroke={INK_GHOST} strokeOpacity={0.6} />
        {final ? (
          <path d={GLUCOSE_PATH} fill="none" stroke={PITCH} strokeWidth={1.75} strokeLinejoin="round" />
        ) : (
          <motion.path
            d={GLUCOSE_PATH}
            fill="none"
            stroke={PITCH}
            strokeWidth={1.75}
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={play ? { pathLength: 1, opacity: 1 } : undefined}
            transition={{ duration: 2.2, ease: "easeInOut", delay: 1.4 }}
          />
        )}
        {/* Live CGM reading: a sensor dot that sweeps along the trace once it has drawn. */}
        {play ? (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 3.6 }}>
            <g>
              <circle r={7} fill={PITCH} opacity={0.18}>
                <animate attributeName="r" values="4;11;4" dur="1.6s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.35;0;0.35" dur="1.6s" repeatCount="indefinite" />
              </circle>
              <circle r={3.6} fill={PITCH} stroke="#FFFFFF" strokeWidth={1.25} />
              <animateMotion dur="6s" repeatCount="indefinite" path={GLUCOSE_PATH} />
            </g>
            <g transform={`translate(${LEFT + 86}, 208)`}>
              <circle cx={0} cy={-3} r={2.6} fill={PITCH}>
                <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" repeatCount="indefinite" />
              </circle>
              <text x={6} y={0} fontSize={8.5} className="fill-ink-soft font-mono">
                live
              </text>
            </g>
          </motion.g>
        ) : null}
        <text x={LEFT} y={278} fontSize={8.5} className="fill-ink-soft font-mono">
          0 mo
        </text>
        <text x={LEFT + 420} y={278} fontSize={8.5} textAnchor="end" className="fill-ink-soft font-mono">
          24 mo
        </text>
      </svg>
    </div>
  );
}
