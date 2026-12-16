"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/**
 * Original diagram of the Bell co-op Black Friday data pipeline (site palette,
 * no Bell branding): scheduled job → Teradata → SAS ETL → regional rules →
 * promo emails, plus a dashed hand-off to the data-science team's churn model.
 */

const INK = "#141310";
const INK_SOFT = "#6B675F";
const LINE = "rgba(20,19,16,0.28)";
const KURTA = "#B8145F";
const SIGNAL = "#E7A12E";
const SURFACE = "#FFFFFF";

const Y = 112; // main line
const CRON = { x: 52, y: Y };
const DB = { x: 140, y: Y };
const ETL = { x: 232, y: Y };
const SPLIT = { x: 318, y: Y };
const REGIONS = [
  { code: "ON", y: 52 },
  { code: "QC", y: 92 },
  { code: "BC", y: 132 },
  { code: "AB", y: 172 },
];
const BRANCH_X = 372; // region label column
const MAIL_X = 428; // envelope column
const HANDOFF = { x: DB.x, y: 236 };

const LOOP = 3.6;
const PAUSE = 1.2;

function Envelope({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x - 11} ${y - 7.5})`}>
      <rect width={22} height={15} rx={2} fill="#FBF0DC" stroke={INK} strokeWidth={1.2} />
      <path d="M1 1.5 L11 9 L21 1.5" fill="none" stroke={INK} strokeWidth={1.2} />
    </g>
  );
}

export function DataPipelineVisual({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  const play = inView && !reduce;

  return (
    <div
      ref={ref}
      className={`relative w-full overflow-hidden rounded-[14px] border border-line bg-paper ${className}`}
    >
      <svg
        viewBox="0 0 480 290"
        role="img"
        aria-label="Diagram of the Bell co-op Black Friday data pipeline: a scheduled job pulls customer data from Teradata into a SAS ETL step, regional rules split it by province (Ontario, Quebec, British Columbia, Alberta), and about 10 million targeted promo-code emails go out. A dashed side branch hands prepared data to the data-science team, who built the churn model."
        className="block h-auto w-full"
      >
        <text x={20} y={26} fontSize={10} className="fill-ink-soft font-mono">
          bell canada · co-op · 2019
        </text>

        {/* main line + branches */}
        <line x1={CRON.x} x2={SPLIT.x} y1={Y} y2={Y} stroke={LINE} strokeWidth={1.5} />
        {REGIONS.map((r) => (
          <g key={r.code}>
            <path
              d={`M${SPLIT.x} ${Y} C ${SPLIT.x + 26} ${Y}, ${BRANCH_X - 30} ${r.y}, ${BRANCH_X - 12} ${r.y} L ${MAIL_X - 14} ${r.y}`}
              fill="none"
              stroke={LINE}
              strokeWidth={1.25}
            />
            <text x={BRANCH_X} y={r.y - 6} fontSize={9} textAnchor="middle" className="fill-ink font-mono" fontWeight={600}>
              {r.code}
            </text>
          </g>
        ))}

        {/* hand-off branch (dashed: prepared data handed over, model built by DS team) */}
        <line
          x1={DB.x}
          x2={HANDOFF.x}
          y1={DB.y + 22}
          y2={HANDOFF.y - 14}
          stroke={INK_SOFT}
          strokeWidth={1.25}
          strokeDasharray="4 4"
        />
        <rect
          x={HANDOFF.x - 26}
          y={HANDOFF.y - 14}
          width={232}
          height={28}
          rx={14}
          fill="none"
          stroke={INK_SOFT}
          strokeDasharray="4 4"
        />
        <text x={HANDOFF.x - 12} y={HANDOFF.y + 4} fontSize={10} className="fill-ink-soft font-mono">
          → data-science team · churn model
        </text>

        {/* nodes */}
        <g>
          {/* scheduled job (clock) */}
          <circle cx={CRON.x} cy={CRON.y} r={20} fill={SURFACE} stroke={INK} strokeWidth={1.5} />
          <line x1={CRON.x} y1={CRON.y} x2={CRON.x} y2={CRON.y - 11} stroke={INK} strokeWidth={1.5} strokeLinecap="round" />
          <line x1={CRON.x} y1={CRON.y} x2={CRON.x + 8} y2={CRON.y + 3} stroke={KURTA} strokeWidth={1.5} strokeLinecap="round" />
          <text x={CRON.x} y={CRON.y + 38} fontSize={9} textAnchor="middle" className="fill-ink-soft font-mono">
            scheduled job
          </text>

          {/* Teradata store (cylinder) */}
          <g transform={`translate(${DB.x - 20} ${DB.y - 20})`}>
            <path d="M0 6 V34 C0 42 40 42 40 34 V6" fill={SURFACE} stroke={INK} strokeWidth={1.5} />
            <ellipse cx={20} cy={6} rx={20} ry={6} fill={SURFACE} stroke={INK} strokeWidth={1.5} />
            <path d="M0 20 C0 28 40 28 40 20" fill="none" stroke={INK} strokeWidth={1} opacity={0.5} />
          </g>
          <text x={DB.x + 6} y={DB.y + 38} fontSize={9} textAnchor="start" className="fill-ink-soft font-mono">
            teradata
          </text>

          {/* SAS ETL */}
          <rect x={ETL.x - 26} y={ETL.y - 16} width={52} height={32} rx={8} fill={SURFACE} stroke={INK} strokeWidth={1.5} />
          <text x={ETL.x} y={ETL.y + 4} fontSize={10} textAnchor="middle" className="fill-ink font-mono" fontWeight={600}>
            SAS
          </text>
          <text x={ETL.x} y={ETL.y + 38} fontSize={9} textAnchor="middle" className="fill-ink-soft font-mono">
            etl
          </text>

          {/* regional rules splitter (diamond) */}
          <rect
            x={SPLIT.x - 14}
            y={SPLIT.y - 14}
            width={28}
            height={28}
            transform={`rotate(45 ${SPLIT.x} ${SPLIT.y})`}
            fill={SURFACE}
            stroke={KURTA}
            strokeWidth={1.5}
          />
          <text x={SPLIT.x} y={SPLIT.y + 38} fontSize={9} textAnchor="middle" className="fill-ink-soft font-mono">
            regional rules
          </text>
        </g>

        {/* envelopes */}
        {REGIONS.map((r, i) =>
          play ? (
            <motion.g
              key={r.code}
              initial={{ opacity: 0.35, scale: 0.9 }}
              animate={{ opacity: [0.35, 0.35, 1, 1], scale: [0.9, 0.9, 1.08, 1] }}
              transition={{
                duration: LOOP,
                times: [0, 0.78, 0.9, 1],
                repeat: Infinity,
                repeatDelay: PAUSE,
                delay: i * 0.18,
              }}
            >
              <Envelope x={MAIL_X} y={r.y} />
            </motion.g>
          ) : (
            <Envelope key={r.code} x={MAIL_X} y={r.y} />
          ),
        )}
        {/* a few extra envelopes for the "burst" */}
        <g opacity={0.55}>
          <Envelope x={MAIL_X + 26} y={72} />
          <Envelope x={MAIL_X + 26} y={152} />
        </g>
        <text x={466} y={206} fontSize={9.5} textAnchor="end" className="fill-ink font-mono" fontWeight={600}>
          ~10M promo emails · black friday
        </text>

        {/* packets */}
        {play
          ? REGIONS.map((r, i) => (
              <motion.circle
                key={`p-${r.code}`}
                r={3.5}
                fill={KURTA}
                initial={{ cx: CRON.x, cy: Y, opacity: 0 }}
                animate={{
                  cx: [CRON.x, DB.x, ETL.x, SPLIT.x, BRANCH_X - 12, MAIL_X - 14],
                  cy: [Y, Y, Y, Y, r.y, r.y],
                  opacity: [0, 1, 1, 1, 1, 0],
                }}
                transition={{
                  duration: LOOP,
                  times: [0, 0.2, 0.42, 0.6, 0.78, 0.9],
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatDelay: PAUSE,
                  delay: i * 0.18,
                }}
              />
            ))
          : null}
        {play ? (
          <motion.circle
            r={3}
            fill={SIGNAL}
            initial={{ cx: DB.x, cy: DB.y + 22, opacity: 0 }}
            animate={{ cy: [DB.y + 22, HANDOFF.y - 14], opacity: [0, 1, 0] }}
            transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity, repeatDelay: PAUSE + 1.2, delay: 0.8 }}
          />
        ) : null}
      </svg>
    </div>
  );
}
