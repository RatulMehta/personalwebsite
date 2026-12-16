"use client";

import { AnimatePresence, animate, motion, useMotionValue, type AnimationPlaybackControls } from "framer-motion";
import { usePathname } from "next/navigation";
import {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
  type ReactNode,
} from "react";
import { GUIDE_CONTACT_HREF, getGuideGreeting, type GuideReply } from "@/data/guideScripts";
import { PORTAL_ID, getEmergencePhase, subscribeEmergence, useEmergencePhase } from "@/lib/emergence";
import { LightningOverlay, type EmergenceTarget } from "@/components/vfx/LightningOverlay";
import { MaterializeFilterDefs, playDematerialize, playMaterialize } from "@/components/vfx/materialize";
import { EMERGENCE_TIMING } from "@/components/vfx/timing";
import { useEmergenceController } from "@/components/vfx/useEmergenceController";
import { MiniRatulDialogue } from "./MiniRatulDialogue";
import { MiniRatulSprite, type SpriteState } from "./MiniRatulSprite";

/** Fixed bottom band Mini-Ratul lives in (transparent: he walks directly on the page). */
const FLOOR_H = 96;
/** Height of the invisible click-to-walk hit strip at the very bottom of the viewport. */
const HIT_STRIP_H = 18;
const START_X = 20; // deterministic first paint (server === client)
const EDGE = 12;
const WALK_SPEED = 70; // px/s, patrol + short click-to-walk
const RUN_SPEED = 190; // px/s, click-to-walk farther than RUN_THRESHOLD
const RUN_THRESHOLD = 300; // px
const DIALOGUE_W = 400;
/** Ratul's résumé: public/Ratul_Mehta_Resume.pdf. */
const RESUME_HREF = "/Ratul_Mehta_Resume.pdf";

/* ------------------------------------------------------------ reduced motion (hydration-safe) */

const RM_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeRM(cb: () => void) {
  const mq = window.matchMedia(RM_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getRM = () => window.matchMedia(RM_QUERY).matches;
const getRMServer = () => false;
function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeRM, getRM, getRMServer);
}

/* ------------------------------------------------------------ frame: transparent band + dock */

const dockPill =
  "pointer-events-auto rounded-full px-3 py-1.5 text-[12px] leading-none text-ink transition-colors hover:bg-surface-sunk focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-default";

/**
 * Pointer events: the band itself is `pointer-events: none`, so page content under it stays
 * clickable. Only three things catch clicks: the sprite button, the dock, and an invisible
 * 18px hit strip along the very bottom edge (click-to-walk). `<main>` has `pb-36`, so that strip
 * only ever overlaps padding.
 */
function FloorFrame({
  children,
  bandRef,
  dockRef,
  onStripClick,
}: {
  children?: ReactNode;
  bandRef?: React.Ref<HTMLDivElement>;
  dockRef?: React.Ref<HTMLDivElement>;
  onStripClick?: (e: MouseEvent<HTMLDivElement>) => void;
}) {
  return (
    <div ref={bandRef} className="pointer-events-none fixed inset-x-0 bottom-0 z-[70]" style={{ height: FLOOR_H }}>
      <div
        aria-hidden="true"
        onClick={onStripClick}
        className="pointer-events-auto absolute inset-x-0 bottom-0"
        style={{ height: HIT_STRIP_H }}
      />
      {children}
      <div
        ref={dockRef}
        className="pointer-events-auto absolute bottom-[18px] right-3 flex items-center gap-0.5 rounded-full border border-line bg-surface p-1 font-mono md:right-6"
      >
        <a href={RESUME_HREF} target="_blank" rel="noopener noreferrer" className={dockPill}>
          résumé ↓
        </a>
        <span aria-hidden="true" className="h-4 w-px bg-line" />
        <a href={GUIDE_CONTACT_HREF} target="_blank" rel="noopener noreferrer" className={dockPill}>
          say hi
        </a>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ live floor */

type Mode = "idle" | "walk" | "run";

type Engine = {
  walkTo: (target: number) => void;
  pause: () => void;
  resume: () => void;
};

function LiveFloor() {
  const pathname = usePathname();
  const reduced = usePrefersReducedMotion();
  const phase = useEmergencePhase();
  useEmergenceController(pathname, reduced);

  /** Arrival/departure namaste (bow + bubble). Patrol waits until it's done. */
  const [greet, setGreet] = useState<{ kind: "arrive" | "depart"; key: number } | null>(null);
  const visible = phase === "materializing" || phase === "settled" || phase === "departing";
  const active = phase === "settled" && !greet;

  const bandRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const fxRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const pausedRef = useRef(false);
  /** A click during the arrival namaste opens the dialogue once it finishes. */
  const pendingOpenRef = useRef(false);
  const openGreetingRef = useRef<() => void>(() => {});

  const x = useMotionValue(START_X);
  const [mode, setMode] = useState<Mode>("idle");
  const [facing, setFacing] = useState<1 | -1>(1);

  const [open, setOpen] = useState(false);
  const [openCount, setOpenCount] = useState(0);
  const [initialReply, setInitialReply] = useState<GuideReply | null>(null);
  const [anchorX, setAnchorX] = useState(16);
  const [talking, setTalking] = useState(false);
  const [announce, setAnnounce] = useState("");

  /** Walkable x range: left edge → just before the dock. Read from refs in callbacks only. */
  const measureBounds = useCallback(() => {
    const bandW = bandRef.current?.clientWidth ?? window.innerWidth;
    const dockW = dockRef.current?.offsetWidth ?? 0;
    const spriteW = btnRef.current?.offsetWidth ?? 66;
    return { min: EDGE, max: Math.max(EDGE, bandW - dockW - spriteW - 36) };
  }, []);

  /* -------- patrol engine (only while settled); randomness lives in timers/callbacks */
  useEffect(() => {
    let ctrl: AnimationPlaybackControls | null = null;
    let timer: number | undefined;
    let bounds = measureBounds();

    const stop = () => {
      ctrl?.stop();
      ctrl = null;
      window.clearTimeout(timer);
    };

    const go = (rawTarget: number, kind: "walk" | "run") => {
      stop();
      const target = Math.min(bounds.max, Math.max(bounds.min, rawTarget));
      const from = x.get();
      const dist = Math.abs(target - from);
      if (dist < 3) {
        setMode("idle");
        schedule();
        return;
      }
      setFacing(target > from ? 1 : -1);
      setMode(kind);
      ctrl = animate(x, target, {
        duration: dist / (kind === "run" ? RUN_SPEED : WALK_SPEED),
        ease: "linear",
        onComplete: () => {
          ctrl = null;
          setMode("idle");
          schedule();
        },
      });
    };

    function schedule(delay = 1600 + Math.random() * 3200) {
      window.clearTimeout(timer);
      if (reduced || !active || pausedRef.current) return;
      timer = window.setTimeout(() => {
        if (pausedRef.current) return;
        const from = x.get();
        let target = bounds.min + Math.random() * (bounds.max - bounds.min);
        if (Math.abs(target - from) < 60) {
          target = from > (bounds.min + bounds.max) / 2 ? bounds.min + Math.random() * 40 : bounds.max - Math.random() * 40;
        }
        go(target, "walk");
      }, delay);
    }

    if (reduced && active && x.get() !== START_X) x.set(START_X);
    if (active) schedule(1200);
    // not settled (e.g. scrolled back to the top): make sure he's idle, on the next tick
    else timer = window.setTimeout(() => setMode("idle"), 0);

    const onResize = () => {
      bounds = measureBounds();
      const cur = x.get();
      if (cur > bounds.max || cur < bounds.min) {
        stop();
        x.set(Math.min(bounds.max, Math.max(bounds.min, cur)));
        setMode("idle");
        schedule();
      }
    };
    window.addEventListener("resize", onResize);

    engineRef.current = {
      walkTo: (target) => {
        if (reduced || !active || pausedRef.current) return;
        bounds = measureBounds();
        go(target, Math.abs(target - x.get()) > RUN_THRESHOLD ? "run" : "walk");
      },
      pause: () => {
        pausedRef.current = true;
        stop();
        setMode("idle");
      },
      resume: () => {
        pausedRef.current = false;
        schedule(1500);
      },
    };

    return () => {
      stop();
      window.removeEventListener("resize", onResize);
      engineRef.current = null;
    };
  }, [reduced, active, x, measureBounds]);

  /* -------- emergence side effects: land under the portal, materialize FX, close on reset */
  useEffect(() => {
    let prev = getEmergencePhase();
    let cancelFx: (() => void) | null = null;
    let greetTimer: number | undefined;
    let dematTimer: number | undefined;

    const stopFx = () => {
      const c = cancelFx;
      cancelFx = null;
      // restore styles on the next frame, after React has hidden the wrapper (no one-frame flash)
      if (c) window.requestAnimationFrame(c);
    };
    const stopGreet = () => {
      window.clearTimeout(greetTimer);
      window.clearTimeout(dematTimer);
      setGreet(null);
    };
    const closeDialogue = () => {
      setOpen(false);
      setTalking(false);
      setAnnounce("");
      pausedRef.current = false;
      pendingOpenRef.current = false;
    };

    const onChange = () => {
      const next = getEmergencePhase();
      if (prev === "hidden" && next !== "hidden") {
        const portal = document.getElementById(PORTAL_ID)?.getBoundingClientRect();
        if (portal) {
          const { min, max } = measureBounds();
          const spriteW = btnRef.current?.offsetWidth ?? 66;
          x.set(Math.min(max, Math.max(min, portal.left + portal.width / 2 - spriteW / 2)));
        }
      }
      if (next === "materializing" && !reduced && fxRef.current) {
        cancelFx?.();
        cancelFx = playMaterialize(fxRef.current, EMERGENCE_TIMING.materializingMs);
      }
      if (next === "settled") {
        if (prev === "departing") {
          // scrolled back down mid-departure: cancel cleanly, carry on patrolling
          window.clearTimeout(dematTimer);
          cancelFx?.();
          cancelFx = null;
          stopGreet();
        } else if (prev === "materializing" || (prev === "hidden" && document.getElementById(PORTAL_ID))) {
          // landed: namaste before patrolling
          window.clearTimeout(greetTimer);
          setGreet({ kind: "arrive", key: performance.now() });
          greetTimer = window.setTimeout(() => {
            setGreet(null);
            if (pendingOpenRef.current) {
              pendingOpenRef.current = false;
              openGreetingRef.current();
            }
          }, EMERGENCE_TIMING.namasteArriveMs);
        }
      }
      if (next === "departing") {
        closeDialogue();
        window.clearTimeout(greetTimer);
        setGreet({ kind: "depart", key: performance.now() }); // held through the dematerialize; cleared on hidden
        if (!reduced) {
          dematTimer = window.setTimeout(() => {
            if (!fxRef.current) return;
            cancelFx?.();
            cancelFx = playDematerialize(fxRef.current, EMERGENCE_TIMING.dematerializeMs);
          }, EMERGENCE_TIMING.namasteDepartMs);
        }
      }
      if (next === "hidden") {
        stopGreet();
        stopFx();
        closeDialogue();
      }
      prev = next;
    };

    const unsubscribe = subscribeEmergence(onChange);
    return () => {
      unsubscribe();
      window.clearTimeout(greetTimer);
      window.clearTimeout(dematTimer);
      cancelFx?.();
    };
  }, [reduced, x, measureBounds]);

  const getTarget = useCallback((): EmergenceTarget | null => {
    const r = btnRef.current?.getBoundingClientRect();
    if (!r) return null;
    return {
      point: { x: r.left + r.width / 2, y: r.top + r.height * 0.55 },
      box: { left: r.left, top: r.top, width: r.width, height: r.height },
    };
  }, []);

  /* -------- dialogue */
  const openWith = useCallback(
    (reply: GuideReply) => {
      engineRef.current?.pause();
      const bandW = bandRef.current?.clientWidth ?? 1024;
      const ax = Math.min(Math.max(12, x.get() - 24), Math.max(12, bandW - DIALOGUE_W - 12));
      setAnchorX(ax);
      setInitialReply(reply);
      setOpenCount((c) => c + 1);
      setOpen(true);
    },
    [x],
  );

  const close = useCallback(() => {
    setOpen(false);
    setTalking(false);
    setAnnounce("");
    engineRef.current?.resume();
    pausedRef.current = false;
    window.requestAnimationFrame(() => {
      const btn = btnRef.current;
      if (btn && !btn.closest("[inert]")) btn.focus({ preventScroll: true });
    });
  }, []);

  useEffect(() => {
    openGreetingRef.current = () => openWith(getGuideGreeting({ pathname, hash: window.location.hash }));
  });

  const onSpriteClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (greet) {
      // mid-namaste: open right after the arrival bow; ignore while saying goodbye
      if (greet.kind === "arrive") pendingOpenRef.current = true;
      return;
    }
    if (open) {
      close();
      return;
    }
    openWith(getGuideGreeting({ pathname, hash: window.location.hash }));
  };

  const onStripClick = (e: MouseEvent<HTMLDivElement>) => {
    if (open || reduced || !active) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const spriteW = btnRef.current?.offsetWidth ?? 66;
    engineRef.current?.walkTo(e.clientX - rect.left - spriteW / 2);
  };

  const spriteState: SpriteState = greet ? "namaste" : open && visible ? (talking ? "talk" : "idle") : mode;

  return (
    <>
      <MaterializeFilterDefs />
      {!reduced && <LightningOverlay phase={phase} getTarget={getTarget} />}

      <FloorFrame bandRef={bandRef} dockRef={dockRef} onStripClick={onStripClick}>
        <motion.div className="pointer-events-none absolute bottom-[10px] left-0" style={{ x }}>
          {/* visibility: hidden (not focusable) until the emergence has him out of the portal */}
          <div
            aria-hidden={!visible}
            inert={!visible}
            className="transition-opacity ease-out"
            style={{
              opacity: visible ? 1 : 0,
              transitionDuration: `${reduced ? EMERGENCE_TIMING.reducedFadeMs : 0}ms`, // full motion: the FX do the in/out
            }}
          >
            <div ref={fxRef} className="origin-bottom">
              <button
                ref={btnRef}
                type="button"
                aria-label="Talk to Ratul"
                aria-haspopup="dialog"
                aria-expanded={open}
                onClick={onSpriteClick}
                className="pointer-events-auto block cursor-pointer rounded-[10px] bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <MiniRatulSprite
                  state={spriteState}
                  facing={facing}
                  x={x}
                  still={reduced}
                  namasteKey={greet?.key ?? 0}
                  namasteMs={greet?.kind === "depart" ? EMERGENCE_TIMING.namasteDepartMs : EMERGENCE_TIMING.namasteArriveMs}
                  className="h-[64px] w-auto md:h-[84px]"
                />
              </button>
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {open && initialReply && (
            <MiniRatulDialogue
              key={openCount}
              initialReply={initialReply}
              pathname={pathname}
              anchorX={anchorX}
              reducedMotion={reduced}
              onClose={close}
              onTypingChange={setTalking}
              onAnnounce={setAnnounce}
            />
          )}
        </AnimatePresence>

        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {announce}
        </p>
      </FloorFrame>
    </>
  );
}

/**
 * Global Mini-Ratul layer: the sprite walking on the page, his RPG dialogue, the résumé / say-hi
 * dock, and (home page) the scroll-triggered lightning emergence from the hero portal.
 * Mount once in the root layout. `usePathname` sits inside Suspense (cacheComponents);
 * the fallback renders just the dock, so nothing shifts.
 */
export function MiniRatulFloor() {
  return (
    <Suspense fallback={<FloorFrame />}>
      <LiveFloor />
    </Suspense>
  );
}
