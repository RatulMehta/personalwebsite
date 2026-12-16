"use client";

import { useEffect, useId, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { StreamingApp } from "@/types/content";
import { Chip } from "@/components/ui/Chip";
import { streamingApps } from "@/data/streamingApps";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Modal side drawer with a project's full story. Render inside <AnimatePresence>.
 * Traps focus, closes on Esc / backdrop click, restores focus on close.
 */
export function ProjectDrawer({ app, onClose }: { app: StreamingApp; onClose: () => void }) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descId = useId();

  // Focus management + scroll lock; restore focus to whatever opened the drawer.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = overflow;
      if (previous && document.contains(previous)) previous.focus({ preventScroll: true });
    };
  }, []);

  // Esc closes only the drawer: a window capture listener runs before any
  // document/window bubble listeners (e.g. Mini-Ratul's dialogue) and stops them.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);
  useEffect(() => {
    function onEsc(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      e.preventDefault();
      e.stopImmediatePropagation();
      onCloseRef.current();
    }
    window.addEventListener("keydown", onEsc, true);
    return () => window.removeEventListener("keydown", onEsc, true);
  }, []);

  // Move focus to the new project's close button when switching projects while open.
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollTo({ top: 0 });
  }, [app.slug]);

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "Tab" || !panelRef.current) return;
    const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      (n) => n.offsetParent !== null || n === document.activeElement,
    );
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && (document.activeElement === first || !panelRef.current.contains(document.activeElement))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  const platformLabels = app.platforms.length ? app.platforms : app.platformNote ? [app.platformNote] : [];

  return (
    <div className="fixed inset-0 z-[100] flex justify-end" onKeyDown={onKeyDown}>
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-ink/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduce ? 0 : 0.25 }}
        onClick={onClose}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="relative flex h-full w-full max-w-[560px] flex-col overflow-y-auto overscroll-contain border-l border-line bg-paper"
        initial={reduce ? { opacity: 0 } : { x: "100%" }}
        animate={reduce ? { opacity: 1 } : { x: 0 }}
        exit={reduce ? { opacity: 0 } : { x: "100%" }}
        transition={{ duration: reduce ? 0.01 : 0.45, ease }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-paper/95 px-5 py-4 backdrop-blur md:px-8">
          <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink-soft">
            {app.legacyAnchor.replace("project", "project ")} of {streamingApps.length}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="rounded-full border border-line bg-surface px-4 py-1.5 font-mono text-[13px] text-ink transition-colors hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            close <span aria-hidden="true">✕</span>
            <span className="sr-only"> project details</span>
          </button>
        </div>

        <div className="flex flex-col gap-8 px-5 pb-36 pt-6 md:px-8">
          <header className="flex flex-col gap-3">
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-kurta">{app.client}</p>
            <h2
              id={titleId}
              className="font-display text-[30px] font-extrabold leading-[1.08] tracking-[-0.025em] text-ink md:text-[38px]"
            >
              {app.name}
            </h2>
            <dl className="mt-2 grid grid-cols-2 gap-x-6 gap-y-3 border-y border-line py-4 text-[14px]">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">budget</dt>
                <dd className="font-mono text-ink">{app.budget ?? "not stated"}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">role</dt>
                <dd className="text-ink">{app.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">type</dt>
                <dd className="text-ink">{app.types.join(" · ")}</dd>
              </div>
              {app.year ? (
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">year</dt>
                  <dd className="font-mono text-ink">{app.year}</dd>
                </div>
              ) : null}
            </dl>
            <ul className="flex flex-wrap gap-1.5" aria-label="platforms">
              {platformLabels.map((p) => (
                <li key={p}>
                  <Chip size="sm">{p}</Chip>
                </li>
              ))}
            </ul>
            {app.platformNote && app.platforms.length ? (
              <p className="font-mono text-[12px] text-ink-soft">{app.platformNote}</p>
            ) : null}
          </header>

          <section aria-label="context">
            <h3 className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink-soft">context</h3>
            <p id={descId} className="mt-2 text-[16px] leading-[1.6] text-ink-soft">
              {app.context}
            </p>
          </section>

          <section aria-label="challenge">
            <h3 className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink-soft">challenge</h3>
            <p className="mt-2 text-[16px] leading-[1.6] text-ink">{app.challenge}</p>
          </section>

          <section aria-label="approach">
            <h3 className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink-soft">approach</h3>
            <ol className="mt-3 flex flex-col gap-3">
              {app.approach.map((step, i) => (
                <li key={step} className="flex gap-3 text-[16px] leading-[1.55] text-ink-soft">
                  <span className="mt-[3px] font-mono text-[12px] text-kurta" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {app.outcome ? (
            <section aria-label="outcome" className="rounded-[14px] border border-line bg-pitch-soft p-5">
              <h3 className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#256742]">outcome</h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-ink">{app.outcome}</p>
            </section>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}
