# ratulmehta.com — Phase 1 Spec (v2)

Status: awaiting approval. No app code written yet. Portrait saved at `assets/portrait.jpg`.

---

## A. Reference-site analysis (rendered live in a browser, computed styles read)

### saitharun.com (the site behind the wallofportfolios.in listing)
| Aspect | What it does |
|---|---|
| Palette | Warm off-white `#f7f7f3` / `#fdfdfc`, ink `#121210`, muted `#686861`, hairlines as ink at 10% / 18% alpha. One loud accent: orange `#f24f1b`; supporting green `#5d874a`, purple `#8d6bd1`. |
| Type | One family (Helvetica Neue) carrying everything through **weight and tracking**: name at 80px / 780 weight / −2px tracking; section titles 46px / 700 / −0.025em; small caps eyebrow ("SENIOR PRODUCT DESIGNER AT …"). A handwritten face is used only for tiny annotations. |
| Hero | Centered. First name in accent colour, surname in ink. One-line value prop. Single underlined text CTA with ↘. A 3D mascot of himself with a magnifying glass; a rotating handwritten quote under it ("2px. I can see it."). Faint concentric orbit/radar rings with a travelling dot behind. |
| Work | No card boxes. **Alternating split rows**: huge project title + a coloured full-stop dot, one-sentence outcome, underlined "View case study ↗"; on the other side a floating phone mockup with drifting "prop" chips (icons, search pill, "Today's batch" sticker). Metric chips float beside work (`+2.34% ARPU`, `18% → 31%`). "Coming soon 🔒" state for unfinished studies. |
| Motion | Ease `cubic-bezier(0.16, 1, 0.3, 1)`. Ambient keyframes everywhere but slow: phone-float, prop-bob/drift, glow-breathe, radar-rotate, orbit-ripple, link-arrow-launch. Copy "arrives" on scroll. |
| Feel | Editorial, quiet, generous whitespace; personality comes from the mascot + micro-floating props, not from colour. |

### snehaha.fyi
| Aspect | What it does |
|---|---|
| Palette | Stone neutrals: page `#fafaf9`, ink `#292524`, light text `#a6a09b`. Accents used sparingly: green `#2f8f46`, wine `#5f002c`, hot pink `#ff2056`, orange `#f54900`, sky `#34b7f1`; a bright yellow marquee band. |
| Type | Geist (body), Geist Mono, **Tanker** (chunky display for "WORKED WITH"), Geist Pixel, Momo Signature (handwriting). All-lowercase voice. |
| Hero | Conversational paragraph where connective words are pale grey and keywords are bold ink; **inline sticker-chips** (logos/emoji/illustrations) sit inside sentences; a strikethrough journey line ("rudrapur → roorkee → mumbai"); a cut-out photo sticker of her. A mono, all-caps joke in the corner. |
| Signature interactions | Left column is a fake **chat thread** (bubbles with timestamps, react buttons, quick-reply chips that answer FAQs, a resume "file" bubble, copy-email). A **physics basketball** bounces at the bottom with a squash-stretch shadow. Floating bottom pill dock (resume ↓ / say hi). "all work / some play" toggle; masonry gallery that blurs in; timeline by years; "rummage through the box" about section. |
| Motion | Springy overshoot ease `cubic-bezier(0.3, 1.3, 0.5, 1)` on scale; keyframes `pop`, `typing`, `sticker-press`, `twinkle`, `rise`, `cat-happy`, `run`, `wave`. |
| Feel | Tactile, playful, chatty. Everything is pressable. |

### What we take vs. leave
- **Take from Sai:** warm off-white + single bold accent, heavy grotesk with tight tracking, no-box alternating work rows with floating stat chips, ambient slow float, orbit ring behind the hero visual.
- **Take from Sneha:** lowercase voice with grey/ink emphasis, inline sticker chips, the "WORKED WITH" band, springy press physics, conversational Q&A (→ becomes Mini-Ratul's RPG dialogue), the bottom pill dock idea.
- **Leave (avoid cloning):** her chat-thread column layout, the basketball, her fonts (Tanker/Geist Pixel/Momo), his 3D mascot style. Ours is a pixel-crisp SVG chibi footballer, a real photo, and a pitch motif.

---

## B. Revised design system

Accent is pulled from your portrait: the **magenta elephant-print kurta**, against the grey studio backdrop.

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F7F6F2` | Page |
| `surface` | `#FFFFFF` | Dialogue box, chips |
| `surface-sunk` | `#EFEDE7` | Floor, filter bar, timeline track |
| `studio` | `#DCDCDA` | Portrait frame backdrop (matches photo) |
| `ink` | `#141310` | Headings, keywords |
| `ink-soft` | `#6B675F` | Body |
| `ink-ghost` | `#A8A39B` | Connective words in hero, meta |
| `line` | `rgb(20 19 16 / 10%)` | Hairlines |
| `line-strong` | `rgb(20 19 16 / 18%)` | Hover hairlines |
| `kurta` (primary accent) | `#B8145F` | First name, links, active chips, dots |
| `kurta-soft` | `#F7E3EC` | Chip fills |
| `pitch` | `#2E7D4F` | #14 hoodie, floor lines, "live" states |
| `signal` | `#E7A12E` | Impact numbers, the ball's panels |
| `focus` | `#2F5BEA` | Focus ring only |

**Type**
- Display: **Inter Tight** 750, tracking −0.025em (name 80px, section 46px, project 44px) — the Sai-style weight-driven hierarchy.
- Body: **Inter** 400/500, 17px / 1.6.
- Mono: **JetBrains Mono** for eyebrows, `case study · 5 min read`, budgets, RPG dialogue.
- Hand: **Caveat** for tiny annotations only (Mini-Ratul's quote, "chai in hand, always.").
- Voice: lowercase in hero and section intros; Title Case for project names.

**Motion tokens**
- `ease-out`: `cubic-bezier(0.16, 1, 0.3, 1)` — reveals (500ms, 16px rise, 60ms stagger).
- `ease-spring`: `cubic-bezier(0.3, 1.3, 0.5, 1)` — chip/sticker press & hover (scale 0.96 → 1.04, 240ms).
- Ambient float: 6–9s loops, ±6px; pauses off-screen.
- `prefers-reduced-motion`: all ambient loops off, chibi stands idle.

---

## C. Page layout (revised)

### Home `/`
1. **Nav** — `ratul mehta` wordmark (+ small `रतुल` hover swap, a nod to the current logo), links: work · projects · tools · journey · résumé.
2. **Hero (split 7/5)**
   - Eyebrow (mono caps): `PRODUCT & PROJECT MANAGER · MBA ’26`.
   - Your exact copy, Sneha-style emphasis: *i am* **ratul**, *a* **product & project manager** *from* **gurugram** `🇮🇳` → **waterloo** `🎓` → **building across both** `🌍`. Second paragraph likewise, with an inline `⚽ #14` sticker chip after "center midfielder".
   - Underlined CTAs: `see my work ↘` · `13 streaming apps ↗`.
   - Right: portrait in a rounded frame on the `studio` grey, rotated −2°, straightening on hover. Behind it, a faint **center-circle pitch marking** (our version of the orbit ring) with a small ball dot travelling round it. A `#14` sticker badge on the frame corner; Caveat note under it: "chai in hand, always."
3. **Four core cards** — kept as specified (mono label / bold title / one line), hairline boxes, spring press.
4. **Stat strip** (new, Sai-style chips): `$2.57M+ delivery budgets` · `13 streaming launches & migrations` · `10+ device platforms` · `ICMR proposal, Project Lead`.
5. **WORKED WITH band** — `kurta`-tinted band, chunky mono caps label, marquee of wordmarks (see open question 3).
6. **Collection of Work** — Sai-style alternating rows, no boxes: title + coloured dot, one-line outcome, `case study · 5 min read ↗`, floating stat chips on the visual side (e.g. CBC: `$500K` · `Roku · Samsung · Comcast · Web` · `Paris 2024`). Unfinished studies show `coming soon 🔒`.
7. **Agentic Tools & Products** — 4 selectable tiles; expand in place.
8. **Journey timeline** — years along a pitch-line track; dots fill on scroll.
9. **some play** (new, optional) — toggle strip: climbing · fitness coaching · Candid Chronicles (Substack) · chai.
10. **Footer** — LinkedIn, Instagram, Substack, email; `pb-36` floor clearance.

### `/work/[slug]` — 7-section case study
Sticky TOC; sections exactly: Product Context → Problem Statement → What was the Previous Solution? → Ideation and Brainstorming → The Final Product → Impact → Pausing to Reflect. Header shows client, budget, platforms, role.

### `/projects-portfolio` — streaming archive
Search + platform chips (Roku, Samsung, Comcast/Flex, Fire TV, Android TV, iOS, Android, Web, UWP, Apple Vision Pro, Meta Quest 3, Chromebook, AT&T STB, Verizon +play) + type chips (New build · Feature dev · Migration · Integration · Discovery · Staff aug · POC). Cards show client, budget, platforms, one-line challenge → approach. Each opens a detail drawer with the full challenge/approach text. Old anchors `#project1…#project13` map to the new slugs.

### Mini-Ratul (global, bottom floor)
As in v1 (SVG chibi, #14 `pitch` hoodie, blinking eyes, patrol, juggle/dribble, click-to-walk, typewriter RPG box, branching choices, page-aware TL;DR). The résumé/say-hi pill dock from Sneha lives on the right end of the floor so nothing overlaps.

---

## D. Content map (from the current site)

Source pages read: `/`, `/projects-portfolio`, `/medical-research-project-details`, `/climbingadventures`, `/fitness-coaching`.

**Streaming archive (13 on the site):**
| # | Project | Client | Budget | Platforms |
|---|---|---|---|---|
| 1 | AR Euro Cup 2024 POC | Deutsche Telekom | $73K | Apple Vision Pro, Meta Quest 3 |
| 2 | CBC 2024 Olympics | CBC (GEM + TTV) | $500K | Samsung, Comcast, Roku, Web |
| 3 | CityTV+ Comcast app | Rogers | $30K | Comcast |
| 4 | Stealth TV discovery | Bob Baskerville TV | $80K | Web, iOS, Android, Roku, Samsung, Comcast, Fire TV |
| 5 | Sensical feature dev | Common Sense Media | $400K | iOS, Android, Roku, Samsung |
| 6 | Staff augmentation | Peloton | $600K | 7 platform teams |
| 7 | Sailthru update | Hallmark | $30K | AWS Lambda backend |
| 8 | Movies Now × Bango | Hallmark | $200K | Verizon +play |
| 9 | GolfPass Comcast app | Versant Media | $100K | Comcast Flex |
| 10 | Android STB app | Hallmark | $60K | AT&T STB (Android TV) |
| 11 | Campus TV Guest vs Residential | Dish / EchoStar | $500K | Fire TV, Chromebook |
| 12 | Bloomberg TV migration | Bloomberg | — | Samsung, Roku, UWP, Android TV |
| 13 | CW & CW Seed migration | CBS/Paramount, WBD | — | Roku, Samsung |

**Medical research:** full design available (PICO, 2-arm stratified RCT, 8 strata, n = 178, 2-year follow-up, assessment packages, stats plan). Status: submitted to ICMR, under review; **no results yet**, so "Impact" will show the planned outcomes/feasibility, not results.

**Not on the current site (needed from you):** Utilio case study, Bell churn/Black Friday case study, the 4 agentic tools, education & dated timeline, contact email, the "Pausing to Reflect" for each case study, and project images (current ones have no alt text; we'll write alt text).
