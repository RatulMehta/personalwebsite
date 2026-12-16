import type { CaseStudy, CaseStudySection } from "@/types/content";

/**
 * Collection of Work — 3 case studies (+ co-op highlights below).
 * Facts come from docs/content-source.md only. Anything without source content
 * is a generic stand-in flagged with `placeholder: true` (no invented numbers).
 */

const reflectionPlaceholder: CaseStudySection = {
  placeholder: true,
  paragraphs: [
    "A short reflection on what this project taught me, what I would repeat and what I would do differently next time, is being written up.",
  ],
};

const streamingApps: CaseStudy = {
  slug: "streaming-apps",
  title: "Orchestrating Streaming Apps Across 10+ Platforms",
  shortTitle: "Orchestrating Streaming Apps",
  oneLiner:
    "Project management at Accedo.tv, told through the 13 documented launches, migrations and integrations in my archive: scoping, risk and coordination between vendors, platform teams and clients on 10+ platforms and about $2.57M in budgets.",
  client: "Accedo.tv · CBC, Deutsche Telekom, Hallmark, Peloton & more",
  role: "Project Manager",
  timeframe: "Nov 2020 – Aug 2024 · Toronto · incl. Paris 2024 & Euro 2024",
  budget: "$2.57M+ (11 stated budgets)",
  platforms: [
    "Roku",
    "Samsung",
    "Comcast",
    "Fire TV",
    "Android TV",
    "iOS",
    "Android",
    "Web",
    "UWP",
    "Apple Vision Pro",
    "Meta Quest 3",
  ],
  readMinutes: 5,
  accent: "kurta",
  chips: ["$2.57M+ budgets", "13 projects", "90% contract renewal", "50%+ client return rate"],
  status: "live",
  relatedHref: "/projects-portfolio",
  relatedLabel: "see all 13 projects",
  sections: {
    productContext: {
      paragraphs: [
        "This is a story about project management range, from my time as a Project Manager at Accedo.tv (Nov 2020 – Aug 2024, Toronto). The 13 documented projects in my archive cover delivery of every shape: new builds, feature development, migrations, integrations, a discovery phase, staff augmentation and a paid POC, for broadcasters and streamers like CBC/Radio-Canada, Deutsche Telekom, Hallmark, Rogers, Bloomberg, Dish and Common Sense Media.",
        "The craft was the same each time: scope what can actually ship, surface risk early, and keep vendors, platform engineering teams, client stakeholders and device partners moving to one plan. Most of the portfolio ran on Accedo A1, a configurable multi-platform app platform, and had to reach smart TVs, streaming sticks, set-top boxes, phones, the web and, lately, headsets.",
      ],
      bullets: [
        "13 documented projects across 10+ device platforms, with about $2.57M in stated budgets across 11 of them",
        "Clients include CBC, Deutsche Telekom, Rogers, Common Sense Media, Peloton, Hallmark, Versant (GolfPass), Dish/EchoStar, Bloomberg and The CW",
      ],
    },
    problemStatement: {
      paragraphs: [
        "Every platform behaves differently. The same feature can be smooth on Samsung and Comcast and jittery on Roku; a hosted Comcast app can be rejected for IPv6 even when its network calls are fine; device-embedded authentication on an AT&T box can fail inconsistently for reasons outside the app.",
        "On top of that fragmentation, the deadlines were often immovable: the Paris 2024 Olympics, the Euro Cup 2024, client certification windows. And many teams were spread across time zones and companies.",
      ],
      bullets: [
        "Platform fragmentation: 10+ device targets, each with its own performance profile and guidelines",
        "Certification: Comcast, Roku and Samsung requirements had to be met before anything could go live",
        "Fixed deadlines: sporting events and client testing windows that could not slip",
        "Multi-party dependencies: vendors, device partners and clients across time zones",
      ],
    },
    previousSolution: {
      paragraphs: [
        "Several of these apps started life on Accedo Studio, a legacy platform that was being sunset. I had originally configured Bloomberg's apps on Studio during a co-op term, so I knew its limits first-hand.",
        "Apps were often built and maintained per platform, which meant duplicated effort, inconsistent behaviour between devices and certification issues that were discovered late, after the work was supposedly done.",
      ],
    },
    ideation: {
      paragraphs: [
        "The pattern across projects was the same: name the trade-off explicitly, choose the option that protects quality and the deadline, and turn every painful lesson into a reusable check.",
      ],
      bullets: [
        "CBC 2024 Olympics: Roku lagged with jittery navigation. OS-level optimisations were rejected because they risked startup time and resolution; a dedicated Roku video player was chosen to keep top stream quality and responsiveness.",
        "Euro Cup 2024 AR POC: pushed back on feature breadth (gesture controls, social annotations and multi-angle were deferred) to prioritise 4K low-latency adaptive streaming, spatial audio and reliability.",
        "GolfPass on Comcast: traced an IPv6 certification rejection to the hosted URL, secured Comcast's remote device rack, and added a platform-requirements checklist with end-to-end validation of hosting, network and device.",
        "CityTV+ on Comcast: used channel metadata and an event-driven player listener, instead of polling, to resume VOD titles broadcast on live channels without logging live sessions as VOD.",
      ],
    },
    finalProduct: {
      paragraphs: [
        "Apps shipped or migrated across Roku, Samsung, Comcast, Fire TV, Android TV, iOS, Android, Web, UWP, Apple Vision Pro and Meta Quest 3, plus Chromebook, an AT&T set-top box and Verizon +play integrations.",
      ],
      bullets: [
        "An Olympics section in CBC Gem and ICI TOU.TV ahead of Paris 2024",
        "A live Euro Cup 2024 AR viewing experience for Apple Vision Pro and Meta Quest 3",
        "Configurable Dish Campus TV apps for hotels, hospitals and residential customers",
        "Sensical kids-app features: deep linking, autoplay with pause limits, live TV and analytics, each reviewed for COPPA",
        "Bloomberg TV and The CW / CW Seed migrated from Accedo Studio to Accedo A1 (CW with recertification)",
      ],
    },
    impact: {
      paragraphs: [
        "Both 2024 tentpole deliveries landed on time: the CBC Olympics experience before Paris 2024 and the Euro Cup AR POC, which was demoed to Deutsche Telekom's executive team with zero major issues.",
        "Across the 13 archived projects, the stated delivery budgets add up to about $2.57M over 11 of them, managed across multiple vendors and stakeholder groups, and the checklists and governance habits from one project carried into the next.",
        "Those 13 are the projects I've written up. Across my wider time at Accedo.tv, the work also covered product roadmaps for 15 streaming applications and 12 cross-functional engagements worth about $3M USD in total.",
      ],
      bullets: [
        "Accedo's first Comcast app certification in North America",
        "A 90% contract renewal rate on those engagements",
        "The Euro Cup 2024 AR PoC on Apple Vision Pro and Meta Quest 3, delivered on time",
      ],
    },
    reflection: reflectionPlaceholder,
  },
  impactStats: [
    { value: "$2.57M+", label: "delivery budgets across 11 projects" },
    { value: "13", label: "documented launches & migrations" },
    { value: "10+", label: "device platforms" },
    { value: "0", label: "major issues at the DT Euro 2024 demo" },
  ],
  tldr: [
    "Problem: 13 deliveries of every shape, across 10+ fragmented platforms, many vendors and fixed event deadlines.",
    "Solution: tight scoping, early risk calls and one cross-team plan, backed by platform checklists.",
    "Impact: about $2.57M in budgets delivered, with Paris 2024 and Euro 2024 shipped on time.",
  ],
};

const utilio: CaseStudy = {
  slug: "utilio-clinical-documentation",
  title: "Taking Clinical Documentation from 0 → 1 Across Mobile & Chrome",
  shortTitle: "Clinical Documentation, 0 → 1",
  oneLiner:
    "Founding product work, zero to one: co-founded Utilio, an AI medical transcription platform built with a private hospital network, took it to a US$200 clinical-validation MVP, and into a research project with Queen's University.",
  client: "Utilio · stealth startup, Waterloo & Gurugram",
  role: "Co-Founder & Product Owner",
  timeframe: "Feb 2026 – present · pre-seed",
  budget: "US$200 (clinical-validation MVP)",
  platforms: ["Mobile", "Chrome"],
  readMinutes: 5,
  accent: "pitch",
  chips: ["0 → 1: concept to clinical demo", "co-founder & product owner", "lean MVP on US$200"],
  status: "live",
  sections: {
    productContext: {
      paragraphs: [
        "This is my founding product story. Utilio is an AI-powered medical transcription platform that automates clinical documentation and reduces physicians' administrative burden. I co-founded it in February 2026 and, as product owner, launched it together with a private hospital network, which gives the product a real clinical setting from day one.",
        "It is a pre-seed, stealth-stage startup founded in Waterloo, with a second base in Gurugram. Utilio was selected into Communitech's member community and is part of Startup Laurier's mentorship program, so it is being built across both India and Waterloo.",
      ],
    },
    problemStatement: {
      paragraphs: [
        "Physicians have to document every patient encounter, and that documentation is work done on top of seeing patients. Utilio exists to automate it: turn what happens in the consultation into clinical documentation without the physician writing it up by hand.",
        "As an early-stage startup, the product challenge came with a business one: prove the idea in a clinical setting with almost no money, and work out how it will make money.",
      ],
      bullets: [
        "Users: physicians, who need documentation that fits how they already work",
        "Constraint: a lean, pre-seed budget, so validation had to be cheap",
        "Goal: reach clinical-demo readiness with a credible path to revenue",
      ],
    },
    previousSolution: {
      placeholder: true,
      paragraphs: [
        "How physicians in our partner network handled documentation before Utilio, and where that fell short, is being written up.",
      ],
    },
    ideation: {
      placeholder: true,
      paragraphs: [
        "I owned the product from concept to implementation. The big calls were which core AI features to build first, and how to phase the roadmap so each step moved the product closer to a clinical demo instead of spreading effort thin.",
        "The detailed options and trade-offs behind those decisions are being written up.",
      ],
    },
    finalProduct: {
      paragraphs: [
        "What exists today is a product shaped for clinical validation, plus the go-to-market pieces around it:",
      ],
      bullets: [
        "Product architecture for the transcription platform, with core AI features prioritised",
        "A phased roadmap to clinical-demo readiness",
        "A physician-focused UI, designed around how doctors work",
        "A lean clinical-validation MVP, designed within a US$200 budget",
        "A marketing landing page that is drawing early interest and demo sign-ups",
        "Two revenue models for taking the product to market: per-physician and per-hospital",
      ],
    },
    impact: {
      paragraphs: [
        "It is still early, so there are no usage or revenue figures to share yet. What has happened so far: the product launched with a private hospital network, the landing page is bringing in early interest and demo sign-ups, and a clinical-validation MVP was designed for US$200.",
        "Utilio was selected into Communitech's member community, is in Startup Laurier's mentorship program as it moves through pre-seed, and is now part of a research project with Queen's University.",
      ],
    },
    reflection: reflectionPlaceholder,
  },
  impactStats: [
    { value: "US$200", label: "budget for the clinical-validation MVP" },
    { value: "Feb 2026", label: "co-founded with a private hospital network" },
    { value: "Queen's", label: "now part of a research project with Queen's University" },
    { value: "Communitech", label: "member community, plus Startup Laurier mentorship" },
  ],
  tldr: [
    "Problem: physicians spend time on clinical documentation that could be automated.",
    "Solution: Utilio, an AI medical transcription platform co-founded with a private hospital network.",
    "Impact: a US$200 clinical-validation MVP, early demo sign-ups, Communitech and Startup Laurier, and a Queen's University research project.",
  ],
};

const rct: CaseStudy = {
  slug: "biofeedback-nutrition-rct",
  title:
    "Impact of Biofeedback and Personalized Nutrition on Glycemic Control, Multi-Omics Markers and Mitochondrial Health in Early Dysglycemic Individuals: A Stratified Randomized Controlled Trial",
  shortTitle: "Biofeedback & Personalized Nutrition RCT",
  oneLiner:
    "Not a doctor, still the study designer: I co-authored and led the design of a 178-participant stratified RCT on personalized nutrition for prediabetes, now under ICMR review.",
  client: "Artemis Hospitals",
  role: "Co-Author & Clinical Research Project Lead",
  timeframe: "Nov 2024 – Aug 2025 · proposal under ICMR review",
  platforms: ["CGM", "BIA scale", "AI dietary tracking", "MRI/MRS"],
  readMinutes: 5,
  accent: "signal",
  chips: ["non-clinician study lead", "health × data × tech", "co-author"],
  status: "live",
  sections: {
    productContext: {
      paragraphs: [
        "This case study is about going deep in a domain that isn't mine. I'm not a medical professional, yet I co-authored this proposal and led the design of a rigorous stratified randomized controlled trial, coordinating doctors, researchers and data analysts at Artemis Hospitals. The same habits that run a delivery program, structured questions, explicit trade-offs and a plan everyone can execute, turned out to transfer directly to clinical research.",
        "India has an estimated 23.7 crore (237M) people living with dysglycemia, and 57.38% of them are prediabetic (ICMR/WHO). Prediabetes is the window where lifestyle change can still reverse the trajectory.",
        "Yet there is little Indian evidence on whether continuous biofeedback tools, such as continuous glucose monitors and body-composition scales, actually strengthen lifestyle interventions. This proposal was written to close that gap, and it has been submitted to the Indian Council of Medical Research (ICMR) for intermediary grant funding.",
      ],
    },
    problemStatement: {
      paragraphs: [
        "Objective: test whether tech-enabled personalized nutrition improves, or reverses, glycemic control in people with prediabetes, and study why it works through multi-omics and mitochondrial markers.",
      ],
      bullets: [
        "Population: adults with prediabetes at a private hospital in Sector 51, Gurugram",
        "Intervention: BIA scale, CGMs, AI dietary tracking and MRI/MRS, combined with a personalized diet",
        "Comparison: standard ICMR guidance with six-monthly labs and MRI/MRS",
        "Outcomes: glycemic control, MRI/MRS, multi-omics and mitochondrial markers",
      ],
    },
    previousSolution: {
      paragraphs: [
        "Today, people with prediabetes typically get one-size-fits-all dietary advice. Because individuals respond to the same foods very differently, that advice produces uneven results, and the standard of care has no feedback loop to tell a patient what is actually working for their body.",
        "That standard guidance becomes the comparison arm of the trial, so the study measures the benefit of personalization over what patients receive now.",
      ],
    },
    ideation: {
      paragraphs: [
        "The design had to be rigorous enough to fund and realistic enough to recruit for. We settled on a prospective, two-arm, parallel, stratified randomized controlled trial.",
      ],
      bullets: [
        "Stratification by age (≤40 vs >40), sex and urban vs rural residence gives 8 strata, so the effect can be read across groups",
        "Sample size: 63 per group (126) at α = 0.05 and 80% power, raised to 160 to keep at least 10 per stratum, then to 178 (89 per group) to allow for 10% attrition",
        "Feasibility: the site sees 50–70 new prediabetes cases a month; with roughly 1 in 3 consenting, that is 15–20 recruits a month and full enrolment in 8–10 months",
      ],
    },
    finalProduct: {
      paragraphs: [
        "The deliverable is a complete, fundable trial package: study design, budget, statistical analysis plan and implementation steps, built with a multidisciplinary team of doctors, researchers and data analysts that I led.",
        "The intervention arm runs in stages, with three diet consultations along the way:",
      ],
      bullets: [
        "BIA and baseline assessments, then weekly monitoring",
        "CGM #1 plus a calorie tracker for 15 days on a normal diet",
        "A personalized diet plan built from that data",
        "CGM #2 to validate the plan, with ongoing BIA tracking",
        "Six-monthly follow-ups for 2 years",
        "Analysis: linear mixed-effects models (time × group) under MAR at p < 0.05; DESeq2/ANCOM for the microbiome; PCA, PLS-DA and random forest for metabolomics and lipidomics; gene–diet interaction; Benjamini-Hochberg FDR; KEGG/Reactome pathway integration",
      ],
    },
    impact: {
      paragraphs: [
        "There are no results yet: the proposal is under ICMR review and pre-award preparation is complete. What exists today is the design, and these are the milestones it commits to.",
        "If funded, the planned next steps are a multicentric follow-up study, pilots in hospital and public-health settings, and policy briefs prepared with ICMR and the Ministry of Health.",
      ],
      bullets: [
        "Planned primary outcome: change in glycemic control versus standard ICMR guidance",
        "Planned mechanistic outcomes: MRI/MRS, multi-omics and mitochondrial markers",
      ],
    },
    reflection: reflectionPlaceholder,
  },
  impactStats: [
    { value: "n = 178", label: "participants planned (89 per arm)" },
    { value: "8", label: "strata: age × sex × urban/rural" },
    { value: "2 yrs", label: "of six-monthly follow-up" },
    { value: "15–20", label: "recruits per month, projected" },
  ],
  tldr: [
    "Problem: 237M dysglycemic Indians get one-size-fits-all diet advice, and there is little local evidence on biofeedback.",
    "Solution: outside my own domain, I co-designed a 178-person, 8-strata, 2-arm RCT with CGMs, BIA and multi-omics.",
    "Impact: no results yet; the proposal is under ICMR review with pre-award prep complete.",
  ],
};

export const caseStudies: CaseStudy[] = [streamingApps, utilio, rct];

/**
 * Smaller work highlights shown as rows in the Collection of Work but with
 * no /work/[slug] page (e.g. co-op terms). Not part of `caseStudies`, so they
 * never appear in static params, the pager, the guide or the knowledge base.
 */
export type WorkHighlight = {
  id: string;
  title: string;
  oneLiner: string;
  label: string; // small mono line, e.g. "co-op · bell canada · sep–dec 2019"
  accent: CaseStudy["accent"];
  chips: string[];
};

export const workHighlights: WorkHighlight[] = [
  {
    id: "bell-data-pipelines",
    title: "Black Friday & Churn Data Pipelines",
    oneLiner:
      "Co-op data work at Bell: scheduled pipelines and data insights that fed the data-science team's churn model, and the ETL behind a Black Friday campaign reaching ~10M customers.",
    label: "co-op · bell canada · sep–dec 2019",
    accent: "kurta",
    chips: ["~10M promo emails", "~40% faster queries", "SAS · Teradata · Tableau"],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
