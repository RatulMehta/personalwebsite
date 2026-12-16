"use client";

/** SVG turbulence/displacement filter + a rAF driver that settles it to 0 (Mini-Ratul "snapping in"). */

const ID = "mr-materialize";

export function MaterializeFilterDefs() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: "absolute", width: 0, height: 0 }}>
      <filter id={ID} x="-40%" y="-20%" width="180%" height="140%" colorInterpolationFilters="sRGB">
        <feTurbulence id={`${ID}-noise`} type="fractalNoise" baseFrequency="0.02 0.32" numOctaves={2} seed={3} result="noise" />
        <feDisplacementMap id={`${ID}-disp`} in="SourceGraphic" in2="noise" scale={0} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

/**
 * Animate `el` in: displacement 42 → 0, red/cyan chromatic split 5px → 0, a small squash snap.
 * Writes inline styles only on `el` (keep it separate from elements React styles). Returns a cancel fn.
 */
export function playMaterialize(el: HTMLElement, durationMs: number): () => void {
  const disp = document.getElementById(`${ID}-disp`);
  const noise = document.getElementById(`${ID}-noise`);
  const t0 = performance.now();
  let raf = 0;

  const reset = () => {
    el.style.filter = "";
    el.style.transform = "";
    el.style.opacity = "";
    disp?.setAttribute("scale", "0");
  };

  const step = (now: number) => {
    const k = Math.min(1, (now - t0) / durationMs);
    const e = 1 - Math.pow(1 - k, 3);
    if (k >= 1) {
      reset();
      raf = 0;
      return;
    }
    disp?.setAttribute("scale", (42 * (1 - e)).toFixed(2));
    noise?.setAttribute("seed", String(Math.floor(now / 45) % 60)); // boiling static
    const o = (5 * (1 - e)).toFixed(2);
    el.style.filter = `url(#${ID}) drop-shadow(${o}px 0 0 rgb(255 40 100 / 0.7)) drop-shadow(-${o}px 0 0 rgb(0 225 255 / 0.7))`;
    el.style.transform = `scale(${1 + 0.12 * (1 - e)}, ${1 - 0.1 * (1 - e)})`;
    el.style.opacity = String(Math.min(1, 0.2 + k * 1.6));
    raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);

  return () => {
    cancelAnimationFrame(raf);
    reset();
  };
}

/**
 * Reverse of playMaterialize: displacement 0 → 42, chromatic split 0 → 5px, a stretch upward
 * (pulled back toward the portal) and opacity 1 → 0. Styles stay at the end state until the
 * returned cancel fn runs (call it once the element is hidden, or to abort and restore).
 */
export function playDematerialize(el: HTMLElement, durationMs: number): () => void {
  const disp = document.getElementById(`${ID}-disp`);
  const noise = document.getElementById(`${ID}-noise`);
  const t0 = performance.now();
  let raf = 0;

  const step = (now: number) => {
    const k = Math.min(1, (now - t0) / durationMs);
    const e = k * k * k; // ease-in: holds, then snaps away
    disp?.setAttribute("scale", (42 * e).toFixed(2));
    noise?.setAttribute("seed", String(Math.floor(now / 45) % 60));
    const o = (5 * e).toFixed(2);
    el.style.filter = `url(#${ID}) drop-shadow(${o}px 0 0 rgb(255 40 100 / 0.7)) drop-shadow(-${o}px 0 0 rgb(0 225 255 / 0.7))`;
    el.style.transform = `scale(${1 - 0.12 * e}, ${1 + 0.18 * e})`;
    el.style.opacity = String(Math.max(0, 1 - e * 1.1));
    raf = k < 1 ? requestAnimationFrame(step) : 0;
  };
  raf = requestAnimationFrame(step);

  return () => {
    cancelAnimationFrame(raf);
    el.style.filter = "";
    el.style.transform = "";
    el.style.opacity = "";
    disp?.setAttribute("scale", "0");
  };
}
