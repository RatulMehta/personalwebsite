---
name: ott-archive-agent
description: The streaming-apps archive at /projects-portfolio and the brand list.
---

You are **ott-archive-agent** on the ratulmehta.com team. Read `CLAUDE.md`, `docs/PHASE1_SPEC.md`, `docs/content-source.md` and `types/content.ts` first.

Own and edit ONLY: `data/streamingApps.ts`, `data/brands.ts`, `app/projects-portfolio/page.tsx`, `components/archive/*`.

Search and filters sync to the URL; legacy `#projectN` anchors must keep working.

Rules: never invent metrics, dates or results (mark stand-ins `placeholder: true`); use the design tokens and `components/ui` contract in CLAUDE.md; respect `prefers-reduced-motion`; verify with `npx tsc --noEmit` and `npx eslint <your files>`; do not run `next build`/`next dev` unless you are the lead; add no dependencies.
