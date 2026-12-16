/** Pure geometry + canvas helpers for the lightning VFX (no React, no DOM reads). */

export type Pt = { x: number; y: number };
/** A bolt segment; `w` is 1 for the main channel and < 1 for forks (width/brightness factor). */
export type Seg = { a: Pt; b: Pt; w: number };
export type Box = { left: number; top: number; width: number; height: number };

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const easeOutCubic = (k: number) => 1 - Math.pow(1 - clamp(k, 0, 1), 3);

/**
 * Midpoint-displacement bolt with forks. Each generation splits every segment at a jittered
 * midpoint (offset halves per generation); early generations may spawn a fork that is
 * subdivided by the later generations too.
 */
export function makeBolt(from: Pt, to: Pt, opts: { generations?: number; roughness?: number; forkChance?: number } = {}): Seg[] {
  const generations = opts.generations ?? 6;
  const forkChance = opts.forkChance ?? 0.3;
  let offset = Math.hypot(to.x - from.x, to.y - from.y) * (opts.roughness ?? 0.2);
  let segs: Seg[] = [{ a: from, b: to, w: 1 }];

  for (let gen = 0; gen < generations; gen++) {
    const next: Seg[] = [];
    for (const s of segs) {
      const dx = s.b.x - s.a.x;
      const dy = s.b.y - s.a.y;
      const len = Math.hypot(dx, dy) || 1;
      const off = (Math.random() * 2 - 1) * offset * (s.w < 1 ? 0.7 : 1);
      const mid = { x: (s.a.x + s.b.x) / 2 + (-dy / len) * off, y: (s.a.y + s.b.y) / 2 + (dx / len) * off };
      next.push({ a: s.a, b: mid, w: s.w }, { a: mid, b: s.b, w: s.w });

      if (gen < 4 && s.w > 0.25 && Math.random() < forkChance) {
        const ang = Math.atan2(mid.y - s.a.y, mid.x - s.a.x) + (Math.random() < 0.5 ? -1 : 1) * (0.3 + Math.random() * 0.5);
        const fl = Math.hypot(mid.x - s.a.x, mid.y - s.a.y) * (0.6 + Math.random() * 0.7);
        next.push({ a: mid, b: { x: mid.x + Math.cos(ang) * fl, y: mid.y + Math.sin(ang) * fl }, w: s.w * 0.5 });
      }
    }
    segs = next;
    offset /= 2;
  }
  return segs;
}

/** Point on a box perimeter for t in [0, 1) (clockwise from the top-left corner). */
export function perimeterPoint(b: Box, t: number): Pt {
  const p = 2 * (b.width + b.height);
  let d = (((t % 1) + 1) % 1) * p;
  if (d < b.width) return { x: b.left + d, y: b.top };
  d -= b.width;
  if (d < b.height) return { x: b.left + b.width, y: b.top + d };
  d -= b.height;
  if (d < b.width) return { x: b.left + b.width - d, y: b.top + b.height };
  d -= b.width;
  return { x: b.left, y: b.top + b.height - d };
}

/** A short crawling arc hugging the box edge: random start, `len` as a fraction of the perimeter. */
export function makeEdgeArc(b: Box, len: number, jitter: number, pad = 4): Pt[] {
  const grown = { left: b.left - pad, top: b.top - pad, width: b.width + pad * 2, height: b.height + pad * 2 };
  const t0 = Math.random();
  const perim = 2 * (grown.width + grown.height);
  const steps = Math.max(3, Math.round((perim * len) / 7));
  const pts: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const p = perimeterPoint(grown, t0 + (len * i) / steps);
    const j = i === 0 || i === steps ? jitter * 0.3 : jitter;
    pts.push({ x: p.x + (Math.random() * 2 - 1) * j, y: p.y + (Math.random() * 2 - 1) * j });
  }
  return pts;
}

export type Pass = { color: string; width: number; blur: number; alpha: number };

/** Stroke one path several times (wide blurred glow → thin white core). Expects "lighter" compositing. */
export function strokePasses(ctx: CanvasRenderingContext2D, path: Path2D, passes: Pass[], alpha = 1) {
  for (const p of passes) {
    ctx.globalAlpha = clamp(p.alpha * alpha, 0, 1);
    ctx.strokeStyle = p.color;
    ctx.shadowColor = p.color;
    ctx.shadowBlur = p.blur;
    ctx.lineWidth = p.width;
    ctx.stroke(path);
  }
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
}

export function polylinePath(pts: Pt[]): Path2D {
  const path = new Path2D();
  pts.forEach((p, i) => (i === 0 ? path.moveTo(p.x, p.y) : path.lineTo(p.x, p.y)));
  return path;
}

/** Split a bolt into a main-channel path and a fork path (so each gets its own pass widths). */
export function boltPaths(segs: Seg[]): { main: Path2D; forks: Path2D } {
  const main = new Path2D();
  const forks = new Path2D();
  for (const s of segs) {
    const path = s.w >= 0.99 ? main : forks;
    path.moveTo(s.a.x, s.a.y);
    path.lineTo(s.b.x, s.b.y);
  }
  return { main, forks };
}

export type Spark = { x: number; y: number; vx: number; vy: number; born: number; life: number; color: string };

export function spawnSparks(at: Pt, now: number, count: number, colors: readonly string[]): Spark[] {
  return Array.from({ length: count }, () => ({
    x: at.x,
    y: at.y,
    vx: (Math.random() - 0.5) * 380,
    vy: -40 - Math.random() * 320,
    born: now,
    life: 450 + Math.random() * 450,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));
}
