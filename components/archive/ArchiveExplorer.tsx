"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Platform, ProjectType, StreamingApp } from "@/types/content";
import { allPlatforms, allTypes, getStreamingApp, streamingApps } from "@/data/streamingApps";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { ProjectCardBody } from "./ProjectCardBody";
import { ProjectDrawer } from "./ProjectDrawer";
import { filterApps, filtersToQuery, parseList, type ArchiveFilters } from "./archiveUtils";

/* ---------- location.hash as an external store (deep links #slug / #projectN) ---------- */

const HASH_EVENT = "archive:hashchange";

type NavigationLike = EventTarget;

/**
 * Re-read the hash on every way it can change:
 * - `hashchange`: plain <a href="#x">, typing in the address bar;
 * - `popstate`: back/forward;
 * - our own HASH_EVENT: drawer open/close via history.replaceState;
 * - Next <Link href="/projects-portfolio#slug"> while already on the page: Next
 *   calls history.pushState, which fires none of the above. We catch it with the
 *   Navigation API's `currententrychange` where available, and otherwise with a
 *   click-capture listener on same-page hash links that re-checks after Next has
 *   committed the URL (a few ticks, since the router commits in a transition).
 */
function subscribeHash(cb: () => void) {
  const timers: ReturnType<typeof setTimeout>[] = [];

  function onClick(e: MouseEvent) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const target = e.target instanceof Element ? e.target.closest("a[href]") : null;
    if (!(target instanceof HTMLAnchorElement)) return;
    let url: URL;
    try {
      url = new URL(target.href, window.location.href);
    } catch {
      return;
    }
    if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
    for (const ms of [0, 50, 150, 400]) timers.push(setTimeout(cb, ms));
  }

  const nav = (window as unknown as { navigation?: NavigationLike }).navigation;
  window.addEventListener("hashchange", cb);
  window.addEventListener("popstate", cb);
  window.addEventListener(HASH_EVENT, cb);
  nav?.addEventListener("currententrychange", cb);
  document.addEventListener("click", onClick, true);
  return () => {
    window.removeEventListener("hashchange", cb);
    window.removeEventListener("popstate", cb);
    window.removeEventListener(HASH_EVENT, cb);
    nav?.removeEventListener("currententrychange", cb);
    document.removeEventListener("click", onClick, true);
    timers.forEach(clearTimeout);
  };
}
const getHash = () => window.location.hash.slice(1);
const getServerHash = () => "";

function setHash(slug: string | null) {
  const { pathname, search } = window.location;
  window.history.replaceState(null, "", `${pathname}${search}${slug ? `#${slug}` : ""}`);
  window.dispatchEvent(new Event(HASH_EVENT));
}

/* ---------- helpers ---------- */

function readFilters(params: { getAll(k: string): string[]; get(k: string): string | null }): ArchiveFilters {
  return {
    q: params.get("q") ?? "",
    platforms: parseList<Platform>(params.getAll("platform"), allPlatforms),
    types: parseList<ProjectType>(params.getAll("type"), allTypes),
  };
}

function toggle<T>(list: T[], item: T, order: readonly T[]): T[] {
  const next = list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
  return order.filter((x) => next.includes(x));
}

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Searchable, filterable grid of the 13 streaming projects.
 * Uses useSearchParams(), so it must be rendered inside <Suspense>.
 */
export function ArchiveExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const reduce = useReducedMotion();
  const searchId = useId();
  const countId = useId();

  const paramsString = searchParams.toString();
  const [filters, setFilters] = useState<ArchiveFilters>(() => readFilters(searchParams));
  // Last query string we wrote, and last one we saw from the router. Lets us
  // tell our own (pending) URL writes apart from external navigation.
  const [writtenQs, setWrittenQs] = useState(paramsString);
  const [seenQs, setSeenQs] = useState(paramsString);
  if (paramsString !== seenQs) {
    setSeenQs(paramsString);
    if (paramsString !== writtenQs) {
      setWrittenQs(paramsString);
      setFilters(readFilters(searchParams));
    }
  }

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function commit(next: ArchiveFilters, delay = 0) {
    setFilters(next);
    const qs = filtersToQuery(next);
    setWrittenQs(qs);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      router.replace(`${pathname}${qs ? `?${qs}` : ""}${window.location.hash}`, { scroll: false });
    }, delay);
  }

  const results = useMemo(() => filterApps(streamingApps, filters), [filters]);
  const activeCount = filters.platforms.length + filters.types.length + (filters.q.trim() ? 1 : 0);

  /* drawer state lives in the URL hash */
  const hash = useSyncExternalStore(subscribeHash, getHash, getServerHash);
  const openApp: StreamingApp | undefined = hash ? getStreamingApp(decodeURIComponent(hash)) : undefined;

  function clearAll() {
    commit({ q: "", platforms: [], types: [] });
    document.getElementById(searchId)?.focus();
  }

  return (
    <div>
      {/* ---------- controls ---------- */}
      <div className="flex flex-col gap-5 rounded-[14px] border border-line bg-surface-sunk p-4 md:p-5">
        <div className="relative">
          <label htmlFor={searchId} className="sr-only">
            search projects
          </label>
          <span aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft">
            ⌕
          </span>
          <input
            id={searchId}
            type="search"
            value={filters.q}
            onChange={(e) => commit({ ...filters, q: e.target.value }, 300)}
            placeholder="search by project, client, platform…"
            autoComplete="off"
            aria-describedby={countId}
            className="h-[52px] w-full rounded-full border border-line bg-surface pl-10 pr-4 text-[16px] text-ink placeholder:text-ink-soft focus-visible:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          />
        </div>

        <fieldset className="flex flex-col gap-2 md:flex-row md:items-start md:gap-4">
          <legend className="sr-only">filter by platform</legend>
          <span aria-hidden="true" className="shrink-0 pt-1.5 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-soft md:w-20">
            platform
          </span>
          <div className="flex flex-wrap gap-1.5">
            {allPlatforms.map((p) => {
              const active = filters.platforms.includes(p);
              return (
                <Chip
                  key={p}
                  size="sm"
                  tone="kurta"
                  active={active}
                  aria-pressed={active}
                  onClick={() => commit({ ...filters, platforms: toggle(filters.platforms, p, allPlatforms) })}
                >
                  {p}
                </Chip>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-2 md:flex-row md:items-start md:gap-4">
          <legend className="sr-only">filter by project type</legend>
          <span aria-hidden="true" className="shrink-0 pt-1.5 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-soft md:w-20">
            type
          </span>
          <div className="flex flex-wrap gap-1.5">
            {allTypes.map((t) => {
              const active = filters.types.includes(t);
              return (
                <Chip
                  key={t}
                  size="sm"
                  tone="pitch"
                  active={active}
                  aria-pressed={active}
                  onClick={() => commit({ ...filters, types: toggle(filters.types, t, allTypes) })}
                >
                  {t}
                </Chip>
              );
            })}
          </div>
        </fieldset>
      </div>

      {/* ---------- result count ---------- */}
      <div className="mb-5 mt-6 flex min-h-8 flex-wrap items-center justify-between gap-3">
        <p id={countId} aria-live="polite" aria-atomic="true" className="font-mono text-[13px] text-ink-soft">
          {results.length === streamingApps.length
            ? `${results.length} projects`
            : `showing ${results.length} of ${streamingApps.length} projects`}
        </p>
        {activeCount > 0 ? (
          <button
            type="button"
            onClick={clearAll}
            className="rounded-full px-3 py-1 font-mono text-[13px] text-kurta underline decoration-2 underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            clear filters ({activeCount})
          </button>
        ) : null}
      </div>

      {/* ---------- grid ---------- */}
      {results.length ? (
        <motion.ul layout={!reduce} className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {results.map((app) => (
              <motion.li
                key={app.slug}
                id={app.slug}
                layout={!reduce}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: reduce ? 0.01 : 0.4, ease }}
                className="scroll-mt-28"
              >
                <Card as="article" interactive className="relative h-full">
                  <ProjectCardBody
                    app={app}
                    title={
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        onClick={() => setHash(app.slug)}
                        className="text-left after:absolute after:inset-0 after:rounded-[14px] after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-focus"
                      >
                        {app.name}
                      </button>
                    }
                  />
                </Card>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <div className="rounded-[14px] border border-dashed border-line-strong px-6 py-14 text-center">
          <p className="font-display text-[22px] font-bold tracking-[-0.025em] text-ink">nothing on the pitch for that combo.</p>
          <p className="mt-2 text-ink-soft">try fewer filters or a broader word, like “roku” or “migration”.</p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-5 rounded-full border border-line bg-surface px-4 py-2 font-mono text-[13px] text-ink hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            clear filters
          </button>
        </div>
      )}

      <AnimatePresence>
        {openApp ? <ProjectDrawer key="drawer" app={openApp} onClose={() => setHash(null)} /> : null}
      </AnimatePresence>
    </div>
  );
}
