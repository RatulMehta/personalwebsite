import type { Platform, ProjectType, StreamingApp } from "@/types/content";

/** "$73K", "$500K", "$2.57M" */
export function formatBudget(usd: number): string {
  if (usd >= 1_000_000) return `$${(usd / 1_000_000).toFixed(2).replace(/\.?0+$/, "")}M`;
  if (usd >= 1_000) return `$${Math.round(usd / 1_000)}K`;
  return `$${usd}`;
}

/** URL-safe key for a filter value: "Fire TV" → "fire-tv", "AT&T STB" → "at-t-stb". */
export function toKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Parse comma-separated (or repeated) URL values, accepting keys or display names. */
export function parseList<T extends string>(raw: string[], allowed: readonly T[]): T[] {
  const wanted = new Set(
    raw
      .flatMap((v) => v.split(","))
      .map((v) => toKey(v.trim()))
      .filter(Boolean),
  );
  return allowed.filter((a) => wanted.has(toKey(a)));
}

export type ArchiveFilters = { q: string; platforms: Platform[]; types: ProjectType[] };

export function filtersToQuery({ q, platforms, types }: ArchiveFilters): string {
  const params = new URLSearchParams();
  if (q.trim()) params.set("q", q.trim());
  if (platforms.length) params.set("platform", platforms.map(toKey).join(","));
  if (types.length) params.set("type", types.map(toKey).join(","));
  return params.toString();
}

function haystack(app: StreamingApp): string {
  return [
    app.name,
    app.client,
    app.role,
    app.budget,
    app.year,
    app.platformNote,
    ...app.platforms,
    ...app.types,
    app.context,
    app.challenge,
    ...app.approach,
    app.outcome,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

/** Every whitespace-separated term must appear; platforms OR'd, types OR'd, groups AND'd. */
export function filterApps(apps: StreamingApp[], { q, platforms, types }: ArchiveFilters): StreamingApp[] {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  return apps.filter((app) => {
    if (platforms.length && !app.platforms.some((p) => platforms.includes(p))) return false;
    if (types.length && !app.types.some((t) => types.includes(t))) return false;
    if (!terms.length) return true;
    const text = haystack(app);
    return terms.every((t) => text.includes(t));
  });
}
