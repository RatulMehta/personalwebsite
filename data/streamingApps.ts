import type { Platform, ProjectType, StreamingApp } from "@/types/content";

/**
 * The 13 documented streaming projects, in the old /professional-projects order.
 * Source of truth: docs/content-source.md ("Streaming archive — 13 projects").
 * Only stated facts are used; `outcome` is set only where the source states one.
 */
export const streamingApps: StreamingApp[] = [
  {
    slug: "euro-cup-2024-ar",
    legacyAnchor: "project1",
    name: "AR Viewing Experience for Euro Cup 2024",
    client: "Deutsche Telekom",
    budget: "$73K",
    budgetUsd: 73000,
    year: "2024",
    platforms: ["Apple Vision Pro", "Meta Quest 3"],
    types: ["POC"],
    role: "Project Manager",
    context:
      "A paid proof of concept for live Euro Cup coverage on AR headsets, built for Deutsche Telekom's executive team and launched before either device was publicly available.",
    challenge:
      "Limited platform access, a vendor and team spread across time zones, a fixed tournament deadline and real technical uncertainty.",
    approach: [
      "Pushed back on feature breadth: gesture controls, social annotations and multi-angle viewing were deferred.",
      "Priority 1, streaming quality: 4K, low latency and adaptive bitrate.",
      "Priority 2, spatial audio to carry the feel of the stadium.",
      "Priority 3, reliability: minimal crashes and buffering.",
    ],
    outcome:
      "Delivered on time with zero major issues and demoed to the executive team. The lesson: quality and reliability over feature breadth when the deadline is fixed.",
    tldr: [
      "Deutsche Telekom wanted live Euro Cup 2024 on AR headsets that weren't even publicly available yet, against a fixed tournament deadline.",
      "I cut feature breadth and put streaming quality, spatial audio and reliability first.",
      "It shipped on time with zero major issues and was demoed to DT's executive team.",
    ],
  },
  {
    slug: "cbc-olympics-2024",
    legacyAnchor: "project2",
    name: "CBC 2024 Olympics",
    client: "CBC/Radio-Canada",
    budget: "$500K",
    budgetUsd: 500000,
    year: "2024",
    platforms: ["Samsung", "Comcast", "Roku", "Web"],
    platformNote: "CBC Gem (English) + ICI TOU.TV (French)",
    types: ["Feature dev"],
    role: "Project Manager",
    context:
      "Adding an Olympics section to both CBC Gem (English) and ICI TOU.TV (French) ahead of Paris 2024.",
    challenge:
      "The apps had to clear CBC testing well before mid-July so vendors could ship, and the Roku port lagged with jittery navigation.",
    approach: [
      "Built the web experience first, then ported it to the TV platforms.",
      "Samsung and Comcast ports performed well; Roku needed a decision.",
      "Option 1, Roku OS-level optimizations: rejected, as it risked startup time and resolution.",
      "Option 2, a dedicated Roku video player: chosen, keeping top stream quality and responsiveness.",
    ],
    outcome:
      "Went with a dedicated Roku video player, which kept stream quality and responsiveness at the top level.",
    tldr: [
      "CBC needed an Olympics section in two apps, in two languages, across four platforms, cleared well before Paris 2024.",
      "When Roku navigation jittered, I chose a dedicated Roku video player over risky OS-level tweaks.",
      "That kept stream quality and responsiveness high across Samsung, Comcast, Roku and web.",
    ],
  },
  {
    slug: "citytv-plus-comcast",
    legacyAnchor: "project3",
    name: "CityTV+ Comcast App (hosted URL)",
    client: "Rogers",
    budget: "$30K",
    budgetUsd: 30000,
    platforms: ["Comcast"],
    types: ["Feature dev"],
    role: "Project Manager",
    context:
      "A hosted-URL Comcast app with live channels configured via Accedo A1. The work added a Continue Watching swimlane stored locally and supported Comcast certification.",
    challenge:
      "Track resume points for VOD titles that are broadcast on live channels, without logging live sessions as VOD.",
    approach: [
      "Used channel metadata to identify the VOD title being broadcast.",
      "Used an event-driven player listener instead of polling.",
      "Kept watch history locally on the device.",
    ],
    outcome:
      "Added a locally stored Continue Watching swimlane and supported the app through Comcast certification.",
    tldr: [
      "Rogers needed Continue Watching for VOD titles that also air on live channels, without counting live viewing as VOD.",
      "I used channel metadata plus an event-driven player listener, storing history on the device.",
      "The swimlane shipped and the app was supported through Comcast certification.",
    ],
  },
  {
    slug: "stealth-tv-discovery",
    legacyAnchor: "project4",
    name: "Stealth TV — Discovery Phase",
    client: "Bob Baskerville TV",
    budget: "$80K",
    budgetUsd: 80000,
    platforms: ["Web", "iOS", "Android", "Roku", "Samsung", "Comcast", "Fire TV"],
    types: ["Discovery"],
    role: "Co-lead PM (discovery)",
    context:
      "Co-led discovery with another PM: SOW review, dependency mapping, designs per platform and a technical integration plan.",
    challenge:
      "An SOW gap: the client had on-prem content production, but the delivery ecosystem (metadata, processing and packaging, streaming delivery, app content retrieval) was undefined.",
    approach: [
      "Reviewed the SOW and mapped dependencies across all seven platforms.",
      "Mapped the CMS, packaging, CDN and on-prem connections.",
      "Consolidated the risks for account managers before sign-off.",
    ],
    outcome:
      "The delivery-ecosystem gap was surfaced and its risks consolidated for account managers before sign-off.",
    tldr: [
      "Stealth TV wanted apps on seven platforms, but how content would get from on-prem production to those apps was undefined.",
      "In discovery I mapped CMS, packaging, CDN and on-prem connections and the dependencies around them.",
      "The gap and its risks reached account managers before the SOW was signed.",
    ],
  },
  {
    slug: "sensical-kids-features",
    legacyAnchor: "project5",
    name: "Sensical Kids App — New Features",
    client: "Common Sense Media",
    budget: "$400K",
    budgetUsd: 400000,
    platforms: ["iOS", "Android", "Roku", "Samsung"],
    types: ["Feature dev"],
    role: "Project Manager",
    context:
      "New features for Sensical, Common Sense Media's kids' streaming app, under a fixed-price contract.",
    challenge:
      "An open-ended roadmap under a fixed price, with every feature reviewed for COPPA and children's privacy.",
    approach: [
      "Daily client syncs on requirements.",
      "Weekly engineering syncs on risk.",
      "Client sign-off on each feature before development started.",
    ],
    outcome:
      "Shipped deep linking into playback, autoplay with recommendations and pause limits, live TV integration, new analytics integrations and UI improvements.",
    tldr: [
      "Sensical had an open-ended roadmap, a fixed price and COPPA review on every feature.",
      "I ran daily requirement syncs, weekly risk syncs and required sign-off before any build.",
      "Deep linking, autoplay with pause limits, live TV, new analytics and UI improvements all shipped.",
    ],
  },
  {
    slug: "peloton-staff-augmentation",
    legacyAnchor: "project6",
    name: "Peloton Staff Augmentation",
    client: "Peloton",
    budget: "$600K",
    budgetUsd: 600000,
    platforms: [],
    platformNote: "7 platform teams",
    types: ["Staff aug"],
    role: "Project Manager",
    context: "Supplied developers and QA to Peloton's seven platform teams.",
    challenge:
      "The SOW let the client reject underperformers, with a replacement due within two weeks.",
    approach: [
      "One high-performing point of contact per team, contacted three or more times a week.",
      "Targeted training on tools, test configuration and new device and OS releases.",
    ],
    outcome: "Moved resource governance from reactive to proactive.",
    tldr: [
      "Peloton could reject any augmented developer or QA, with a two-week replacement clock.",
      "I set up a strong point of contact per team, frequent check-ins and targeted training.",
      "Resource governance moved from reactive to proactive across seven platform teams.",
    ],
  },
  {
    slug: "hallmark-sailthru-update",
    legacyAnchor: "project7",
    name: "Hallmark Sailthru Update",
    client: "Hallmark",
    budget: "$30K",
    budgetUsd: 30000,
    platforms: ["AWS Lambda"],
    platformNote: "AWS Lambda backend",
    types: ["Integration"],
    role: "Project Manager",
    context:
      "A function-as-a-service app on AWS Lambda that sends Hallmark promo emails via Sailthru. The task was to add new configurable fields.",
    challenge:
      "A Sailthru API upgrade deprecated properties in production, so emails went out with empty fields.",
    approach: [
      "Reviewed the Lambdas and traced the field mapping.",
      "Aligned with Sailthru engineering on the change.",
      "Treated it as an API-compatibility issue, not a one-off fix.",
    ],
    tldr: [
      "A Sailthru API upgrade left Hallmark's promo emails going out with empty fields.",
      "I traced the Lambda field mapping and worked it through with Sailthru engineering.",
      "We handled it as an API-compatibility issue rather than a one-off patch.",
    ],
  },
  {
    slug: "hallmark-movies-now-bango",
    legacyAnchor: "project8",
    name: "Hallmark Movies Now × Bango",
    client: "Hallmark",
    budget: "$200K",
    budgetUsd: 200000,
    platforms: ["Verizon +play"],
    types: ["Integration"],
    role: "Project Manager",
    context:
      "Middleware and a web portal linking Hallmark subscriptions to Verizon +play via Bango (create, manage and terminate subscriptions). The portal handles sign-up, login and the Bango session.",
    challenge:
      "Uncertain requirements and dependencies across three parties, with Bango in the UK and Hallmark on the US West Coast.",
    approach: [
      "Split the work into middleware and portal workstreams.",
      "Validated the subscription flows and the auth and session handling.",
      "Planned overlap hours, batched questions and documented async action items across time zones.",
    ],
    tldr: [
      "Hallmark, Bango and Verizon had to agree on subscription flows with unclear requirements, across UK and US West Coast time zones.",
      "I split middleware from the portal, validated flows and auth, and ran async-first communication.",
      "The three-party integration had clear workstreams and a documented path for every open question.",
    ],
  },
  {
    slug: "golfpass-comcast",
    legacyAnchor: "project9",
    name: "GolfPass Comcast App (hosted URL)",
    client: "Versant Media (ex-NBCUniversal)",
    budget: "$100K",
    budgetUsd: 100000,
    platforms: ["Comcast"],
    platformNote: "Comcast Flex",
    types: ["New build"],
    role: "Project Manager",
    context:
      "A port of GolfPass to Comcast Flex, and the team's first Comcast device app in North America. It needed IPv6, deep linking and text-to-speech.",
    challenge:
      "No reliable local device testing, and an IPv6 certification rejection that turned out to come from the hosted URL, not the app's network calls.",
    approach: [
      "Traced the IPv6 rejection to the hosted URL.",
      "Got access to Comcast's remote device rack (including mid-range models) and test tools.",
      "Added a platform-requirements checklist and end-to-end validation of hosting, network and device.",
    ],
    tldr: [
      "GolfPass was the team's first Comcast app in North America, with no reliable local device testing.",
      "I traced an IPv6 certification failure to the hosted URL and got remote device-rack access.",
      "A platform-requirements checklist and end-to-end validation now cover hosting, network and device.",
    ],
  },
  {
    slug: "hallmark-att-stb",
    legacyAnchor: "project10",
    name: "Hallmark Android Set-Top Box App",
    client: "Hallmark",
    budget: "$60K",
    budgetUsd: 60000,
    platforms: ["AT&T STB", "Android TV"],
    platformNote: "AT&T set-top box running Android TV",
    types: ["New build"],
    role: "Project Manager",
    context:
      "Extended Hallmark TV's Android TV app, built on Accedo A1, to an AT&T set-top box.",
    challenge:
      "AT&T's device-embedded auth combined with Hallmark auth failed inconsistently.",
    approach: [
      "Isolated app configuration from device software.",
      "Escalated the evidence to AT&T engineering.",
    ],
    outcome: "The root fix required an AT&T device software update.",
    tldr: [
      "Hallmark's app on an AT&T box hit inconsistent failures between device auth and Hallmark auth.",
      "I separated app config from device software and escalated the evidence to AT&T.",
      "The root cause sat on the device side; the fix required an AT&T device software update.",
    ],
  },
  {
    slug: "dish-campus-tv",
    legacyAnchor: "project11",
    name: "Dish Campus TV — Guest vs Residential",
    client: "Dish / EchoStar",
    budget: "$500K",
    budgetUsd: 500000,
    platforms: ["Fire TV", "Chromebook"],
    platformNote: "10-foot Fire TV + Chromebook",
    types: ["New build"],
    role: "Project Manager",
    context:
      "Configurable apps on Accedo A1 for hotels, hospitals and residential customers.",
    challenge:
      "Different customer segments needed different experiences from one configurable product.",
    approach: [
      "Built reusable components: weather and sports widgets, VOD, live TV tiles, hero banners, swimlanes, ad tiles, warnings and announcements.",
      "Phased delivery with demos.",
      "Captured requirements per customer segment and mapped data sources and formats.",
    ],
    tldr: [
      "Dish needed one app that could serve hotels, hospitals and residential customers.",
      "I ran phased delivery of reusable, configurable components with demos at each step.",
      "Each segment got its own requirements, with data sources and formats mapped up front.",
    ],
  },
  {
    slug: "bloomberg-tv-migration",
    legacyAnchor: "project12",
    name: "Bloomberg TV Migration",
    client: "Bloomberg",
    platforms: ["Samsung", "Roku", "UWP", "Android TV"],
    types: ["Migration"],
    role: "Project Manager",
    context:
      "Migrating Bloomberg TV apps from Accedo Studio (being sunset) to Accedo A1. Ratul had originally configured these apps on Studio during a co-op term.",
    challenge:
      "Moving live apps on four platforms off a sunsetting platform without leaving users behind.",
    approach: [
      "Coordinated between Bloomberg and the A1 team.",
      "Kept users informed through the migration.",
    ],
    tldr: [
      "Bloomberg's TV apps had to move off Accedo Studio before it was sunset.",
      "Having configured them on Studio as a co-op, I coordinated Bloomberg and the A1 team.",
      "The migration covered Samsung, Roku, UWP and Android TV, with users kept informed.",
    ],
  },
  {
    slug: "cw-seed-migration",
    legacyAnchor: "project13",
    name: "The CW & CW Seed Migration",
    client: "CBS/Paramount & Warner Bros. Discovery",
    platforms: ["Roku", "Samsung"],
    types: ["Migration"],
    role: "Project Manager (migration lead)",
    context: "Spearheaded the migration of The CW and CW Seed from Accedo Studio to Accedo A1.",
    challenge:
      "Migrating two apps while bringing them up to the latest Roku and Samsung guidelines and through recertification.",
    approach: [
      "Updated deep linking to the latest Roku and Samsung guidelines.",
      "Added new analytics events.",
      "Ran recertification and knowledge transfer.",
    ],
    tldr: [
      "The CW and CW Seed had to move from Accedo Studio to A1 and meet current platform rules.",
      "I led the migration, updating deep linking to current guidelines and adding new analytics events.",
      "It covered Roku and Samsung, through recertification and knowledge transfer.",
    ],
  },
];

export function getStreamingApp(slugOrAnchor: string): StreamingApp | undefined {
  const key = slugOrAnchor.replace(/^#/, "");
  return streamingApps.find((app) => app.slug === key || app.legacyAnchor === key);
}

/** Platforms actually used, most frequent first (ties keep first-appearance order). */
export const allPlatforms: Platform[] = (() => {
  const counts = new Map<Platform, number>();
  for (const app of streamingApps) {
    for (const p of app.platforms) counts.set(p, (counts.get(p) ?? 0) + 1);
  }
  // Array.prototype.sort is stable, so ties keep first-appearance order.
  return [...counts.keys()].sort((a, b) => counts.get(b)! - counts.get(a)!);
})();

const PROJECT_TYPE_ORDER: ProjectType[] = [
  "New build",
  "Feature dev",
  "Migration",
  "Integration",
  "Discovery",
  "Staff aug",
  "POC",
];

/** Project types actually used, in canonical order. */
export const allTypes: ProjectType[] = PROJECT_TYPE_ORDER.filter((t) =>
  streamingApps.some((app) => app.types.includes(t)),
);

/** Sum of stated budgets (11 of 13 projects state one): 2,573,000. */
export const totalBudgetUsd: number = streamingApps.reduce((sum, app) => sum + (app.budgetUsd ?? 0), 0);
