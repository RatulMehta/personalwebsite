# ratulmehta.com — team rules

@AGENTS.md

Stack: Next.js 16.5 (App Router, `cacheComponents: true`), React 19.3, TypeScript, Tailwind CSS 4 (CSS-first: tokens live in `app/globals.css` under `@theme`, there is **no** tailwind.config), Framer Motion 15 (`import { motion } from "framer-motion"`).
This Next version differs from training data: check `node_modules/next/dist/docs/` before using an API. Notably `params`/`searchParams` are Promises (`await params`), typed with the global helpers `PageProps<'/work/[slug]'>` / `LayoutProps<'/'>`. Any client component calling `useSearchParams()` must sit inside `<Suspense>`.

Design spec: `docs/PHASE1_SPEC.md`. Content facts: `docs/content-source.md` (never invent metrics, dates or results; mark stand-ins `placeholder: true`). Shared types: `types/content.ts` (lead-owned; ask the lead to change).

## File ownership (edit ONLY your files)
| Agent | Files |
|---|---|
| tempo-lead | `CLAUDE.md`, `types/*`, `docs/*`, `package.json`, `next.config.ts`, `app/page.tsx`, `.claude/agents/*`, `lib/emergence.ts`, `public/mini-ratul/*`, `public/work/*`, `content/knowledge/*` |
| design-architect | `app/layout.tsx`, `app/globals.css`, `app/not-found.tsx`, `lib/motion.ts`, `components/ui/*`, `components/home/{Nav,Footer,Hero,CoreCards,StatStrip,WorkedWith,SomePlay}.tsx` |
| case-study-editor | `data/caseStudies.ts`, `data/agenticTools.ts`, `data/timeline.ts`, `app/work/[slug]/page.tsx`, `components/home/{WorkCollection,AgenticTools,JourneyTimeline}.tsx`, `components/work/*` |
| ott-archive-agent | `data/streamingApps.ts`, `data/brands.ts`, `app/projects-portfolio/page.tsx`, `components/archive/*` |
| chibi-guide-agent | `components/chibi/*`, `components/vfx/*`, `data/guideScripts.ts`, `app/api/ask/route.ts`, `lib/knowledge.ts` |
| qa-reviewer | read-only; writes `docs/QA_REPORT.md` |

Verification for agents: `npx tsc --noEmit` and `npx eslint <your files>`. Do **not** run `next build`/`next dev` (the lead does; parallel builds collide in `.next`). No new npm dependencies (exception: `@anthropic-ai/sdk`, added by the lead for the chatbot).

## Design tokens (Tailwind utilities, defined by design-architect in globals.css)
Colours: `paper #F7F6F2`, `surface #FFFFFF`, `surface-sunk #EFEDE7`, `studio #DCDCDA`, `ink #141310`, `ink-soft #6B675F`, `ink-ghost #A8A39B`, `line rgb(20 19 16/10%)`, `line-strong rgb(20 19 16/18%)`, `kurta #B8145F`, `kurta-soft #F7E3EC`, `pitch #2E7D4F`, `pitch-soft #E2EFE6`, `signal #E7A12E`, `signal-soft #FBF0DC`, `focus #2F5BEA` → use as `bg-paper`, `text-ink-soft`, `border-line`, `text-kurta`, etc.
Fonts: `font-display` (Inter Tight, use weight 700–800 + `tracking-[-0.025em]`), `font-sans` (Inter), `font-mono` (JetBrains Mono), `font-hand` (Caveat; tiny annotations only).
Radii: cards `rounded-[14px]`, chips `rounded-full`. Hairlines, not shadows. Lowercase voice in hero/intros.
Motion: reveal ease `[0.16,1,0.3,1]` 500ms 16px rise; spring press `[0.3,1.3,0.5,1]`; respect `useReducedMotion()`.
Layout: every page's content clears the fixed 96px chibi floor — `<main>` in layout has `pb-36`.

## Shared UI contract (`components/ui/*`, built by design-architect; others import, never edit)
- `Container({ children, className? })` — `mx-auto max-w-6xl px-5 md:px-8`.
- `Eyebrow({ children, className? })` — mono, 12px, uppercase, tracking-[0.08em], `text-ink-ghost`.
- `SectionHeader({ id?, eyebrow, title, intro?, align?: "left"|"center" })` — Eyebrow + display h2 (32→46px) + optional intro.
- `Reveal({ children, delay?: number, className?, as?: "div"|"section"|"li" })` — client; fades/rises into view once.
- `Card({ children, className?, interactive?: boolean, as?: "div"|"article"|"li" })` — white, 1px `border-line`, 14px radius; interactive = hover lift 2px + `border-line-strong` + spring press.
- `Chip({ children, tone?: "neutral"|"kurta"|"pitch"|"signal", active?: boolean, onClick?, size?: "sm"|"md", className?, "aria-pressed"? })` — renders `<button>` when `onClick` is given, else `<span>`.
- `UnderlineLink({ href, children, arrow?: "↗"|"↘"|"→"|"←", external?: boolean, className? })` — bold text with 2px kurta underline; arrow nudges on hover.
- `StatChip({ value, label?, tone? })` — floating pill used beside work rows; mono value.
- `Marquee({ children, speed?: number /*s per loop*/, className? })` — infinite horizontal loop, pauses on hover, static when reduced-motion.
- `lib/motion.ts`: `easeOut`, `easeSpring`, `revealVariants`, `staggerContainer`, `pressProps` (`whileHover`/`whileTap`).

## Data module exports (contract)
- `data/caseStudies.ts`: `caseStudies: CaseStudy[]`, `getCaseStudy(slug): CaseStudy | undefined`.
- `data/agenticTools.ts`: `agenticTools: AgenticTool[]`.
- `data/timeline.ts`: `timeline: TimelineEntry[]`.
- `data/streamingApps.ts`: `streamingApps: StreamingApp[]`, `getStreamingApp(slug)`, `allPlatforms: Platform[]`, `allTypes: ProjectType[]`, `totalBudgetUsd: number`.
- `data/brands.ts`: `brands: Brand[]`.
- `data/guideScripts.ts`: Mini-Ratul's dialogue trees.

## Component exports (named exports)
Home sections (all take no props): `Nav`, `Footer`, `Hero`, `CoreCards`, `StatStrip`, `WorkedWith`, `SomePlay`, `WorkCollection`, `AgenticTools`, `JourneyTimeline`. Section anchors: `#work`, `#tools`, `#journey`, `#play`.
Chibi: `components/chibi/MiniRatulFloor.tsx` exports `MiniRatulFloor` (client, no props), mounted in `app/layout.tsx` by design-architect. It renders the fixed 96px floor, the sprite, the dialogue and a small résumé / say-hi pill dock at the right end.
Routes: `/`, `/work/[slug]` (static params from caseStudies), `/projects-portfolio` (optional `?q=&platform=&type=` and `#<slug>` anchors).

## Mini-Ratul emergence (Dec 15)
`lib/emergence.ts` (lead): `useEmergencePhase()`, `setEmergencePhase()`, `PORTAL_ID = "ratul-portal"`, phases hidden → charging → striking → materializing → settled. Hero puts `id={PORTAL_ID}` on the portrait frame and dissolves the photo while `isRatulOut(phase)`. chibi-guide-agent drives the phases from scroll and renders the canvas VFX in `components/vfx/*`. Sprite frames: `public/mini-ratul/{idle-front,idle-34,idle-side,walk-1..3,run-1..3}.png` (124×157, transparent, feet on the bottom baseline, facing right; flip for left).

## Mini-Ratul chatbot (Dec 15, round 2)
Knowledge base: `content/knowledge/*.md` (lead/Ratul-owned; Ratul adds files to teach the bot). `lib/knowledge.ts` reads them server-side at build/request time. `app/api/ask/route.ts` calls Claude via `@anthropic-ai/sdk` (model `claude-opus-5-5`, effort low). Requires `ANTHROPIC_API_KEY` in the deploy env; without it the route returns a friendly fallback and the UI keeps working. Résumé: `public/Ratul_Mehta_Resume.pdf`, linked from the nav and the chibi dock.
