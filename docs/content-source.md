# Content source (extracted from the current ratulmehta.com, Dec 2026)

Rules for agents: use these facts; never invent metrics, dates, employers or results. Where content is missing, write a short, clearly-generic stand-in and set `placeholder: true` on that object/section. Placeholder text should read naturally but contain no fabricated numbers.

## Identity & voice
- Name: Ratul Mehta. Logo on old site: "रतुल Mehta". Greeting used: "नमस्ते, I'm Ratul".
- Product & Project Manager. Gurugram, India → Waterloo, Canada. **Two degrees: Computer Engineering (University of Waterloo) and MBA '26 (Wilfrid Laurier University).** CSPO. (Do NOT say B.Tech.)
- Self-image: a central midfielder, jersey #14 (Luka Modrić); orchestrates cross-functional teams, engineers clean workflows, turns strategy into execution. "Forever optimist", usually holding a cup of chai. Show up consistently, execute with focus.
- Hobbies: rock climbing ("Crags in India"), football, weight training (seriously since 28; trained around an L5 injury), fitness coaching for adults 30+, blog "Candid Chronicles" on Substack.
- Links: LinkedIn https://www.linkedin.com/in/ratulmehta/ · Instagram https://instagram.com/ratulmehta · Substack https://candidchronicles.substack.com/ · Email: NOT KNOWN (placeholder `hello@ratulmehta.com`, mark placeholder).

## Hero copy (exact, lowercase)
- "i am ratul, a product & project manager from gurugram 🇮🇳 → waterloo 🎓 → building across both 🌍"
- "before i led cross-functional engineering teams, i was an engineer obsessed with how systems move and a center midfielder (#14) who loves setting up consistent through passes for the team to win."

## Core cards (3, revised Dec 15)
1. `#14 CENTER MID` — "Control the tempo" — "Clear engineering blockers before sprint velocity stalls."
2. `COMPUTER ENGINEERING + MBA` — "Waterloo × Laurier" — "Computer engineering rigor from Waterloo, commercial P&L strategy from a Laurier MBA."
3. `AI SYSTEMS BUILDER` — "Multi-agent orchestration" — "Custom skills, multi-agent orchestration and functional prototyping agents."
(TELEMETRY FIRST card removed.)

## Stat strip (3, revised Dec 15)
`Managed $2.57M+ delivery budget` · `Co-founded an AI medical-transcription startup` · `Led a 178-participant clinical trial design`
Hero CTA: "13 projects delivered ↗" → /projects-portfolio (not "13 streaming apps").

## Resume facts (from Ratul, Dec 15)
- **Utilio — AI-powered medical transcription platform**, Co-Founder & Product Owner, Feb 2026 – present, stealth startup, Gurgaon. Co-founded and launched with a private hospital network to automate clinical documentation for physicians; pre-seed. Owned concept → implementation: product architecture, prioritised core AI features, phased roadmap to clinical-demo readiness. Architected a physician-focused UI and built the marketing landing page (early interest, demo sign-ups). Designed a lean clinical-validation MVP within a US$200 budget; developed revenue strategies. Selected into Communitech's member community; in Startup Laurier's mentorship program.
- **Caddie Health — Market Expansion & Competitive Strategy**, Lead Business Consultant, Laurier Consulting Club, Waterloo, Sep 2025 – Jan 2026. Sized the physician-billing market across 11 Canadian provinces, benchmarked 15+ competitors, identified pricing whitespace for a healthcare-fintech startup.
- **Medical research proposal** (the RCT below), Co-Author & Clinical Research Project Lead, **Artemis Hospitals**, remote, India, Nov 2024 – Aug 2025.

## Brands (Worked With)
Clients: Deutsche Telekom, CBC/Radio-Canada, Rogers, Common Sense Media, Peloton, Hallmark, GolfPass (Versant), Dish, Bloomberg, The CW, Paramount, Warner Bros. Discovery, Bell.
Platforms/partners: Roku, Samsung, Comcast, Amazon Fire TV, Apple Vision Pro, Meta Quest, AT&T, Verizon.
(No agencies — Ratul has not worked with Publicis, Zenith, Saatchi & Saatchi or Spark Foundry; never list them.)
Render as typographic wordmarks (no logo images).

## Streaming archive — 13 projects (site intro title: "Selected Projects & Impact")
Old anchors: /professional-projects#project1 … #project13.

1. **AR Viewing Experience for Euro Cup 2024** — Deutsche Telekom — $73,000 — Apple Vision Pro, Meta Quest 3 — POC, 2024. Paid POC for live Euro Cup coverage on AR headsets, launched before either device was publicly available, for DT's executive team. Problems: limited platform access, vendor + team across time zones, fixed tournament deadline, technical uncertainty. Approach: pushed back on feature breadth (gesture controls, social annotations, multi-angle deferred); prioritized (1) streaming quality — 4K, low latency, adaptive bitrate; (2) spatial audio for stadium feel; (3) reliability — minimal crashes/buffering. Outcome: delivered on time with zero major issues; demoed to the executive team. Reflection: quality and reliability over feature breadth under tight deadlines.
2. **CBC 2024 Olympics** — CBC — $500,000 — Samsung, Comcast, Roku, Web — Feature dev, 2024. Added an Olympics section to both CBC Gem (English) and TTV/ICI TOU.TV (French) before Paris 2024; had to clear CBC testing well before mid-July so vendors could ship. Web built first then ported; Samsung/Comcast fine but Roku lagged with jittery navigation. Options: (1) Roku OS-level optimizations — rejected, risked startup time and resolution; (2) a dedicated Roku video player — chosen, kept top stream quality and responsiveness.
3. **CityTV+ Comcast App (hosted URL)** — Rogers — $30,000 — Comcast — Feature dev. Live channels configured via Accedo A1. Added a Continue Watching swimlane stored locally; supported Comcast certification. Problem: track resume for VOD titles broadcast on live channels without logging live sessions as VOD. Approach: channel metadata identifies the VOD title; event-driven player listener instead of polling; local on-device history.
4. **Stealth TV — Discovery Phase** — Bob Baskerville TV — $80,000 — Web, iOS, Android, Roku, Samsung, Comcast, Fire TV — Discovery. Co-led discovery with another PM: SOW review, dependency mapping, designs per platform, technical integration plan. Found an SOW gap: client had on-prem content production but the delivery ecosystem (metadata, processing/packaging, streaming delivery, app content retrieval) was undefined. Mapped CMS, packaging, CDN and on-prem connections; consolidated risks for account managers before sign-off.
5. **Sensical Kids App — New Features** — Common Sense Media — $400,000 (fixed price) — iOS, Android, Roku, Samsung — Feature dev. Open-ended roadmap under fixed price; every feature reviewed for COPPA/children's privacy. Daily client syncs on requirements, weekly engineering syncs on risk; client sign-off before dev. Shipped: deep linking into playback, autoplay with recommendations and pause limits, live TV integration, new analytics integrations, UI improvements.
6. **Peloton Staff Augmentation** — Peloton — $600,000 — 7 platform teams — Staff aug. Supplied developers and QA to Peloton's seven platform teams. SOW let client reject underperformers with replacement within two weeks. Approach: one high-performing point of contact per team, contacted 3+ times a week; targeted training on tools, test config, new device/OS releases. Moved from reactive to proactive resource governance.
7. **Hallmark Sailthru Update** — Hallmark — $30,000 — AWS Lambda backend — Integration. FaaS app on AWS Lambda sending promo emails via Sailthru. Task: new configurable fields. Live issue: a Sailthru API upgrade deprecated properties so emails went out with empty fields. Reviewed Lambdas, traced field mapping, aligned with Sailthru engineering; treated it as an API-compatibility issue, not a one-off.
8. **Hallmark Movies Now × Bango** — Hallmark — $200,000 — Verizon +play — Integration. Middleware + web portal linking Hallmark subscriptions to Verizon +play via Bango (subscription create/manage/terminate); portal handles sign-up/login and Bango session. Uncertain requirements and three-party dependencies. Split into middleware and portal workstreams; validated flows and auth/session; Bango (UK) vs Hallmark (US West Coast) — planned overlap hours, batched questions, documented async action items.
9. **GolfPass Comcast App (hosted URL)** — Versant Media (ex-NBCUniversal) — $100,000 — Comcast Flex — New build (port). Team's first Comcast device app in North America. Needs IPv6, deep linking, text-to-speech. No reliable local device testing; IPv6 certification rejection traced to the hosted URL, not network calls. Got Comcast remote device rack (incl. mid-range models) and test tools; added a platform-requirements checklist and end-to-end validation of hosting, network and device.
10. **Hallmark Android Set-Top Box App** — Hallmark — $60,000 — AT&T STB (Android TV) — New build. Extended Hallmark TV's Android TV app on Accedo A1 to an AT&T box. AT&T device-embedded auth + Hallmark auth failed inconsistently. Isolated app config vs device software, escalated evidence to AT&T engineering; root fix required an AT&T device software update.
11. **Dish Campus TV — Guest vs Residential** — Dish / EchoStar — $500,000 — Fire TV (10-foot), Chromebook — New build. Configurable apps for hotels, hospitals, residential on Accedo A1. Reusable components: weather & sports widgets, VOD, live TV tiles, hero banners, swimlanes, ad tiles, warnings, announcements. Phased delivery with demos; requirements per customer segment; mapped data sources/formats.
12. **Bloomberg TV Migration** — Bloomberg — budget not stated — Samsung, Roku, UWP, Android TV — Migration. Accedo Studio (sunset) → Accedo A1. Ratul had originally configured these apps on Studio during a co-op term; coordinated with Bloomberg and the A1 team and kept users informed.
13. **The CW & CW Seed Migration** — CBS/Paramount & Warner Bros. Discovery — budget not stated — Roku, Samsung — Migration. Spearheaded Studio → A1 migration; updated deep-linking to latest Roku/Samsung guidelines, new analytics events, recertification, knowledge transfer.

Total stated budgets: $2,573,000 across 11 projects.

## Case studies (Collection of Work) — 4
1. **Orchestrating 15 Streaming Apps** → relatedHref `/projects-portfolio`. NOTE: the archive has 13 documented projects; title it "Orchestrating Streaming Apps Across 10+ Platforms" and mention 13 documented projects. Build it as a synthesis from the archive above (real content, not placeholder): context = Accedo A1-based multi-platform delivery for broadcasters; problem = platform fragmentation, certification, fixed deadlines; previous solution = legacy Accedo Studio + per-platform builds; ideation = the CBC Roku player decision, Euro Cup scope cut, checklist-based certification; final product = shipped/migrated apps across Roku, Samsung, Comcast, Fire TV, Android TV, iOS, Android, Web, UWP, Vision Pro, Quest; impact = $2.57M+ budgets, 13 projects, Paris 2024 + Euro 2024 on time, zero major issues at the DT demo; reflection = placeholder.
2. **Taking Clinical Documentation from 0 → 1 Across Mobile & Chrome (Utilio)** — NO SOURCE CONTENT. All sections placeholder; status "coming-soon".
3. **Biofeedback & Personalized Nutrition RCT** — full title: "Impact of Biofeedback and Personalized Nutrition on Glycemic Control, Multi-Omics Markers and Mitochondrial Health in Early Dysglycemic Individuals: A Stratified Randomized Controlled Trial". Role: Project Lead & Coauthor. Status: proposal submitted to ICMR for intermediary grant funding, under review; pre-award prep complete. Facts:
   - Context: India has 23.7 crore (237M) dysglycemic people; 57.38% prediabetic (ICMR/WHO). Little Indian evidence on continuous biofeedback tools strengthening lifestyle interventions. One-size-fits-all advice gives uneven responses.
   - Objective: test whether tech-enabled personalized nutrition improves/reverses glycemic control in prediabetes, and study mechanisms via multi-omics.
   - PICO: adults with prediabetes at a private hospital in Sector 51, Gurgaon; intervention = BIA scale, CGMs, AI dietary tracking, MRI/MRS + personalized diet; comparison = standard ICMR guidance with six-monthly labs and MRI/MRS; outcomes = glycemic control, MRI/MRS, multi-omics and mitochondrial markers.
   - Design: prospective, 2-arm parallel stratified RCT. Strata: age ≤40 vs >40, sex, urban vs rural → 8 strata.
   - Sample: 63/group base (126) at α 0.05, 80% power → 160 for ≥10 per stratum → 178 (89/group) with 10% attrition.
   - Feasibility: 50–70 new prediabetes cases/month, ~1 in 3 consent → 15–20/month → enrolment in 8–10 months.
   - Intervention stages: BIA + baseline → weekly monitoring → CGM #1 + calorie tracker for 15 days normal diet → personalized plan → CGM #2 validates plan → BIA tracking → six-monthly follow-ups for 2 years. Three diet consultations.
   - Analysis: linear mixed-effects models (time × group), MAR, p<0.05; microbiome DESeq2/ANCOM; metabolomics/lipidomics PCA, PLS-DA, random forest; gene–diet interaction; Benjamini-Hochberg FDR; KEGG/Reactome integration.
   - Next: multicentric follow-up, hospital/public-health pilots, policy briefs with ICMR and Ministry of Health.
   - Led a multidisciplinary team of doctors, researchers and data analysts; delivered design, budget, analysis plan, implementation steps.
   - Impact section: NO RESULTS YET — present planned outcomes and design milestones honestly (stats: n=178, 8 strata, 2-yr follow-up, 15–20 recruits/month). Reflection: placeholder.
4. **Predictive Churn Modeling & Black Friday Data Pipelines (Bell)** — NO SOURCE CONTENT. All sections placeholder; status "coming-soon".

## Agentic Tools & Products — 4 (NO SOURCE CONTENT beyond names; generic placeholders, placeholder: true)
- CBSE Exam Grading Audit
- Instagram Edits Desktop Captioning Pipeline
- Clinical Triage Assistant
- Sprint Blocker & JQL Telemetry Agent

## Journey timeline (no dates known; placeholder years marked)
Gurugram 🇮🇳 childhood & football → B.Tech engineering → co-op at a streaming-platform company (configured Bloomberg apps on Accedo Studio) → Project Manager, multi-platform streaming delivery (Accedo A1 era: CBC, Peloton, Hallmark, Dish…) → ICMR research proposal lead (Gurgaon) → Wilfrid Laurier MBA '26, Waterloo 🎓 → building across both 🌍.

## LinkedIn experience (from Ratul's LinkedIn export, captured Dec 6 2026; supersedes earlier guesses)
Headline: "Waterloo Eng + Laurier MBA | Product Strategy & Technical Project Management | Technology & Healthcare".
- Utilio — Co-Founder, Product Owner · Feb 2026–present (self-employed). Two revenue models designed (per-physician / per-hospital). Queen's University research project (told to us by Ratul, Dec 15).
- Laurier Consulting Club — Lead Consultant · Sep 2025–Aug 2026. National healthcare market assessment for a health-tech startup (Caddie Health): physician-billing systems across 10 provinces, 20+ competitors benchmarked, physician payment / FFS share trends; structured outreach to physicians and billing providers; led a 5-member consulting team. (LinkedIn numbers differ from the résumé's 11 provinces / 15+ competitors — prefer LinkedIn.)
- Artemis Hospitals — Clinical Research Project Lead · Nov 2024–Aug 2025 · remote, India. Collaborated with physicians, nutritionists and data analysts.
- Accedo.tv — Project Manager · Nov 2020–Aug 2024 · Toronto. Product discovery/requirements for 12 cross-functional engagements (~$3M USD), 90% contract renewal rate; product roadmaps for 15 streaming applications; ad-integration requirements & acceptance criteria; RFP pricing/licensing with pre-sales (4% profit-margin increase); JIRA analytics dashboards with LLM-optimised JQL. Key achievements: Euro Cup 2024 AR PoC on Apple Vision Pro & Meta Quest 3; first Comcast app certification in North America for Accedo (90% first-time certification rate across Apple, Android, Roku, Fire TV, Samsung); 50%+ client return rate.
- Bell — Data Engineer (Business Intelligence), co-op · Sep–Dec 2019 · GTA. Ratul's own framing (Dec 15): he worked on the DATA side — finding data patterns, building scheduled jobs that fetch/prepare data, and surfacing insights so the data-science team could build the churn-prediction model. He did NOT build the predictive model himself. Facts: SAS/SQL data work across 500,000+ customer interactions; SAS ETL for a Black Friday campaign delivering targeted promo-code coupons by email to ~10 million customers using region-specific rules; Teradata SQL optimisation (~40% faster queries); helped leadership design Tableau dashboards on regional churn probability.
- OpenText — Quality Assurance Specialist, co-op · Jan–Apr 2019 · Waterloo. Automated Jenkins jobs for OpenText ECM testing (~20% less manual testing).
- Accedo.tv co-ops: Product Solutions Engineer (Apr–Jul 2018; The CW, Univision Hollywood Suites, TVNZ on Accedo Studio), Product Integration Engineer (Sep–Dec 2017; CW, Univision, Vietnam Television, PLDT, Charter), Business Analyst (Jan–Apr 2017; Charter Communications, TV Nowa).
- Earlier: Apartmint (startup, Kitchener) Marketing Specialist & Software Testing, May–Aug 2015; Fun In Technology, Web Developer, Apr–May 2015; UWaterloo BASE Peer Leader, Sep–Dec 2014; Prospecta Software (Gurugram) Associate Web Designer, Apr–Jun 2014; Artemis Hospitals (Gurugram) Technical Associate, Jul 2012–Jun 2013 — built a DICOM imaging network with Philips engineers (his first hospital project; he later returned to Artemis in 2024).
