"use client";

/**
 * Shared state for the hero-portal → Mini-Ratul lightning emergence.
 * Owned by tempo-lead. Hero (design-architect) reads the phase to dissolve the
 * portrait; the chibi/VFX code (chibi-guide-agent) drives the phases.
 *
 *   hidden        – at the top of the home page: Ratul is in the portal, Mini-Ratul not shown.
 *   charging      – phase 1: arcs + charge build around the portal, portrait starts dissolving.
 *   striking      – phase 2: branching bolt from portal to Mini-Ratul's spot, core flash, shockwave.
 *   materializing – phase 3: Mini-Ratul snaps in with a chromatic/turbulence settle + micro-arcs.
 *   settled       – Mini-Ratul is live on the page (default on pages without a portal).
 *                   On arrival he greets with a namaste (chibi-owned, inside settled).
 *   departing     – visitor scrolled back to the top: Mini-Ratul does a namaste, then
 *                   dematerialises back into the portal; afterwards the phase returns to hidden.
 */
import { useSyncExternalStore } from "react";

export type EmergencePhase = "hidden" | "charging" | "striking" | "materializing" | "settled" | "departing";

/** DOM id of the hero portrait frame ("the portal"). */
export const PORTAL_ID = "ratul-portal";

type Listener = () => void;

let phase: EmergencePhase = "hidden";
const listeners = new Set<Listener>();

export function getEmergencePhase(): EmergencePhase {
  return phase;
}

export function setEmergencePhase(next: EmergencePhase): void {
  if (next === phase) return;
  phase = next;
  listeners.forEach((l) => l());
}

export function subscribeEmergence(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Server snapshot is "hidden" so SSR markup never depends on scroll position. */
export function useEmergencePhase(): EmergencePhase {
  return useSyncExternalStore(subscribeEmergence, getEmergencePhase, () => "hidden");
}

/** True while Ratul has left the portal (portrait should look dissolved/empty). */
export function isRatulOut(p: EmergencePhase): boolean {
  return p !== "hidden";
}
