"use client";

import { useEffect } from "react";
import { PORTAL_ID, getEmergencePhase, setEmergencePhase } from "@/lib/emergence";
import { EMERGENCE_TIMING as T } from "./timing";

/**
 * Drives the emergence phases from scroll.
 * - No portal on the route → "settled".
 * - Portal present: "hidden" at the top; scrollY > triggerScrollY runs
 *   charging → striking → materializing → settled (timers).
 * - Back above resetScrollY: from "settled" → "departing" (namaste, then dematerialize) → "hidden";
 *   mid-arrival sequences reset straight to "hidden". Scrolling down again mid-departure
 *   cancels back to "settled".
 * - Reduced motion: hidden → settled, and settled → departing (namaste only) → hidden.
 * Re-entry is guarded (a sequence only starts from "hidden"); all timers/rAF are cleared on
 * reset, unmount and route change.
 */
export function useEmergenceController(pathname: string, reduced: boolean) {
  useEffect(() => {
    const timers: number[] = [];
    let raf = 0;
    let running = false;

    const clearTimers = () => {
      timers.forEach((t) => window.clearTimeout(t));
      timers.length = 0;
      running = false;
    };

    const start = () => {
      if (running || getEmergencePhase() !== "hidden") return;
      if (reduced) {
        setEmergencePhase("settled");
        return;
      }
      running = true;
      setEmergencePhase("charging");
      const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
      at(T.chargingMs, () => setEmergencePhase("striking"));
      at(T.chargingMs + T.strikingMs, () => setEmergencePhase("materializing"));
      at(T.chargingMs + T.strikingMs + T.materializingMs, () => {
        running = false;
        setEmergencePhase("settled");
      });
    };

    const depart = () => {
      clearTimers();
      setEmergencePhase("departing");
      const total = T.namasteDepartMs + (reduced ? 0 : T.dematerializeMs);
      timers.push(window.setTimeout(() => setEmergencePhase("hidden"), total));
    };

    const evaluate = () => {
      raf = 0;
      if (!document.getElementById(PORTAL_ID)) {
        clearTimers();
        setEmergencePhase("settled");
        return;
      }
      const y = window.scrollY;
      const p = getEmergencePhase();
      if (y > T.triggerScrollY) {
        if (p === "departing") {
          clearTimers(); // changed their mind: stay out
          setEmergencePhase("settled");
        } else start();
      } else if (y < T.resetScrollY && p !== "hidden" && p !== "departing") {
        if (p === "settled") depart();
        else {
          clearTimers(); // mid-arrival: just go back
          setEmergencePhase("hidden");
        }
      }
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(evaluate);
    };

    // returning to a portal route mid-page: start from hidden so the sequence can replay
    if (document.getElementById(PORTAL_ID) && getEmergencePhase() === "settled" && window.scrollY < T.resetScrollY) {
      setEmergencePhase("hidden");
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.cancelAnimationFrame(raf);
      clearTimers();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      // abandoned mid-sequence (route change / unmount): don't leave a half-finished phase behind
      const p = getEmergencePhase();
      if (p === "charging" || p === "striking" || p === "materializing" || p === "departing") setEmergencePhase("settled");
    };
  }, [pathname, reduced]);
}
