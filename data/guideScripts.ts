// Mini-Ratul's dialogue trees. Owned by chibi-guide-agent.
// Voice: Ratul himself, in the first person ("i", never "he"/"ratul"), lowercase, warm, humble and
// optimistic, lightly playful (the odd football nod), never slangy.
// Facts come only from docs/content-source.md or are computed from the data modules below;
// never invent numbers here. Free-text questions go to /api/ask (see components/chibi/MiniRatulDialogue).

import type { Platform, StreamingApp } from "@/types/content";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { getStreamingApp, streamingApps, totalBudgetUsd } from "@/data/streamingApps";
import { agenticTools } from "@/data/agenticTools";

/** Name tag on the dialogue box: Ratul talking, in miniature. */
export const GUIDE_NAME = "ratul";

// TODO(ratul): real contact email is NOT KNOWN (content-source). Until it is confirmed,
// "say hi" points at LinkedIn; add a `mailto:` link here once the address exists.
export const GUIDE_CONTACT_HREF = "https://www.linkedin.com/in/ratulmehta/";

export type GuideLink = { label: string; href: string; external?: boolean };

export type GuideReply = {
  lines: string[];
  links?: GuideLink[];
  /** When true, advancing past the last line closes the dialogue and no choices are shown. */
  ends?: boolean;
};

export type GuideChoiceId = "about" | "tldr" | "best" | "contact" | "bye";

export type GuideChoice = { id: GuideChoiceId; label: string };

export type GuideContext = { pathname: string; hash?: string };

export const guideChoices: GuideChoice[] = [
  { id: "about", label: "quick summary about me" },
  { id: "tldr", label: "tl;dr this page" },
  { id: "best", label: "show me your best work" },
  { id: "contact", label: "how do I contact you?" },
  { id: "bye", label: "bye" },
];

/* ---------------------------------------------------------------- helpers */

/** 2573000 → "$2.57M", 500000 → "$500K". */
export function formatUsdShort(usd: number): string {
  if (usd >= 1_000_000) {
    const m = (usd / 1_000_000).toFixed(2).replace(/\.?0+$/, "");
    return `$${m}M`;
  }
  if (usd >= 1_000) return `$${Math.round(usd / 1_000)}K`;
  return `$${usd}`;
}

function normalisePath(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname || "/";
}

const TLDR_PREFIX = /^\s*(problem|solution|what we did|impact)\s*:\s*/i;

function tldrLines(tldr: readonly [string, string, string]): string[] {
  const [p, s, i] = tldr.map((line) => line.replace(TLDR_PREFIX, ""));
  return [`problem: ${p}`, `what we did: ${s}`, `impact: ${i}`];
}

function joinList(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} & ${items[items.length - 1]}`;
}

const TV_PLATFORMS: Platform[] = ["Roku", "Samsung", "Comcast", "Fire TV", "Android TV"];
/** Backends, not device platforms: left out of platform counts. */
const NON_DEVICE_PLATFORMS: Platform[] = ["AWS Lambda"];
const XR_PLATFORMS: Platform[] = ["Apple Vision Pro", "Meta Quest 3"];

function archiveStats() {
  const platforms = new Set<Platform>();
  for (const app of streamingApps) for (const p of app.platforms) if (!NON_DEVICE_PLATFORMS.includes(p)) platforms.add(p);
  return {
    count: streamingApps.length,
    budgeted: streamingApps.filter((a) => typeof a.budgetUsd === "number" && a.budgetUsd > 0).length,
    budget: formatUsdShort(totalBudgetUsd),
    platformCount: platforms.size,
    tv: TV_PLATFORMS.filter((p) => platforms.has(p)).map((p) => p.toLowerCase()),
    xr: XR_PLATFORMS.filter((p) => platforms.has(p)).map((p) => p.toLowerCase()),
  };
}

/** The flagship case study ("best project"), falling back gracefully if the slug ever changes. */
function flagshipHref(): string {
  if (getCaseStudy("streaming-apps")) return "/work/streaming-apps";
  const related = caseStudies.find((c) => c.relatedHref === "/projects-portfolio");
  return related ? `/work/${related.slug}` : "/projects-portfolio";
}

function appFromHash(hash?: string): StreamingApp | undefined {
  if (!hash) return undefined;
  const key = decodeURIComponent(hash.replace(/^#/, "")).trim();
  return key ? getStreamingApp(key) : undefined;
}

/* --------------------------------------------------------------- summaries */

const caseHref = (slug: string) => (getCaseStudy(slug) ? `/work/${slug}` : null);

function homeSummary(): GuideReply {
  const s = archiveStats();
  return {
    lines: [
      "here's this page in a nutshell.",
      "i'm a product & project manager with two degrees: computer engineering from the university of waterloo, and an mba '26 from wilfrid laurier.",
      "today i'm co-founding utilio, an ai medical-transcription platform. before that i delivered " +
        `${s.count} streaming launches and migrations across 10+ device platforms, with ${s.budget}+ in delivery budgets.`,
      `if you scroll on, you'll find ${caseStudies.length} case studies, ${agenticTools.length} ai tools i've built, and my journey from gurugram 🇮🇳 to waterloo 🎓.`,
    ],
    links: [
      { label: "see my work ↘", href: "/#work" },
      { label: "streaming archive ↗", href: "/projects-portfolio" },
    ],
  };
}

function archiveSummary(): GuideReply {
  const s = archiveStats();
  const range: string[] = [];
  if (s.tv.length) range.push(`living-room tvs (${joinList(s.tv)})`);
  if (s.xr.length) range.push(`headsets (${joinList(s.xr)})`);
  return {
    lines: [
      "here's the archive in a nutshell.",
      `${s.count} streaming projects i delivered, with ${s.budget} in stated budgets across ${s.budgeted} of them.`,
      range.length === 2
        ? `${s.platformCount} device platforms, from ${range[0]} all the way to ${range[1]}.`
        : `${s.platformCount} device platforms in all.`,
      "tap any card for the full challenge and approach. if you open one and ask me again, i'll summarise just that project.",
    ],
  };
}

function appSummary(app: StreamingApp): GuideReply {
  return {
    lines: [`here's ${app.name.toLowerCase()} (${app.client}${app.budget ? `, ${app.budget}` : ""}) in brief.`, ...tldrLines(app.tldr)],
  };
}

/* ------------------------------------------------------------------ public */

/** First thing Ratul says when you click him, depending on the page. */
export function getGuideGreeting(ctx: GuideContext): GuideReply {
  const path = normalisePath(ctx.pathname);
  const intro = "hi, i'm ratul 🙏 thanks for stopping by.";

  if (path.startsWith("/work/")) {
    const cs = getCaseStudy(path.slice("/work/".length));
    if (cs) {
      return {
        lines: [
          intro,
          `you're reading about "${cs.shortTitle.toLowerCase()}". i'm happy to give you the short version, or you can ask me anything.`,
        ],
      };
    }
  }

  if (path === "/projects-portfolio") {
    const app = appFromHash(ctx.hash);
    return {
      lines: [
        intro,
        app
          ? `you have ${app.name.toLowerCase()} open. would you like a quick summary of it, or is there something you'd like to ask me?`
          : `this is the archive of ${streamingApps.length} streaming projects i delivered. i can walk you through it, or you can ask me anything.`,
      ],
    };
  }

  return {
    lines: [intro, "i can walk you through my work, or you can ask me anything."],
  };
}

export function getGuideReply(id: GuideChoiceId, ctx: GuideContext): GuideReply {
  switch (id) {
    case "about":
      return {
        lines: [
          "the short version: i'm a project and product manager who lives where engineering, business and people meet.",
          "i trained as a computer engineer at waterloo, then spent four years at accedo.tv running streaming-app delivery for clients like cbc and deutsche telekom: 15 app roadmaps, about $3m in engagements and a 90% renewal rate.",
          "i like stretching outside my lane. i led the design of a 178-participant clinical trial with doctors at artemis hospitals, co-founded utilio, an ai medical-transcription startup, and i'm finishing my mba at laurier.",
          "what ties it together: i'm happiest keeping a team in sync and moving toward a shared goal, and i build with ai every day. off the clock, i climb, coach adults on fitness for longevity and write candid chronicles.",
          "i'm based in waterloo and looking for my next role in canada 🇨🇦.",
        ],
      };

    case "tldr":
      return getPageTldr(ctx);

    case "best": {
      const links: GuideLink[] = [{ label: "streaming apps case study ↗", href: flagshipHref() }];
      const utilio = caseHref("utilio-clinical-documentation");
      const rct = caseHref("biofeedback-nutrition-rct");
      if (utilio) links.push({ label: "utilio ↗", href: utilio });
      if (rct) links.push({ label: "clinical trial design ↗", href: rct });
      return {
        lines: [
          `i'd start with my streaming work: ${streamingApps.length} launches and migrations across 10+ device platforms, with ${formatUsdShort(totalBudgetUsd)}+ in delivery budgets.`,
          "two moments i'm proud of: cbc's paris 2024 olympics section, where choosing a dedicated roku video player kept streams smooth, and an ar euro cup 2024 proof of concept for deutsche telekom, delivered on time with zero major issues.",
          "if you'd like something different, there's utilio, the ai medical-transcription startup i co-founded, or the 178-participant clinical trial i helped design.",
        ],
        links,
      };
    }

    case "contact":
      return {
        lines: [
          "the best way to reach me is a message on linkedin. i'd be really glad to hear from you.",
          "and if you enjoy longer reads, i also write candid chronicles on substack.",
        ],
        links: [
          { label: "say hi on linkedin ↗", href: GUIDE_CONTACT_HREF, external: true },
          { label: "substack ↗", href: "https://candidchronicles.substack.com/", external: true },
        ],
      };

    case "bye":
      return {
        lines: ["thank you so much for stopping by 🙏 it was lovely to meet you.", "i'll be right here if you need me again."],
        ends: true,
      };
  }
}

/** Page-aware TL;DR. */
export function getPageTldr(ctx: GuideContext): GuideReply {
  const path = normalisePath(ctx.pathname);

  if (path.startsWith("/work/")) {
    const cs = getCaseStudy(path.slice("/work/".length));
    if (cs) {
      const lines = [`here's "${cs.shortTitle.toLowerCase()}" in brief.`, ...tldrLines(cs.tldr)];
      if (cs.status === "coming-soon") {
        lines.push("just so you know, i'm still writing up the full story for this one.");
      }
      return { lines };
    }
  }

  if (path === "/projects-portfolio") {
    const app = appFromHash(ctx.hash);
    return app ? appSummary(app) : archiveSummary();
  }

  if (path === "/") return homeSummary();

  const fallback = homeSummary();
  return {
    ...fallback,
    lines: ["i don't have a summary for this page yet, so here's the short version of the whole site.", ...fallback.lines.slice(1)],
  };
}

/** Free-text chat copy (answers come from /api/ask). */
export const guideChat = {
  label: "Ask Ratul a question",
  placeholder: "ask me anything…",
  maxChars: 300,
  /** Show the character counter from this length on. */
  counterFrom: 240,
  thinking: "let me think about that…",
  networkError:
    "i couldn't reach my notes just now, sorry. the buttons above still work, and you can always say hi to me on linkedin.",
} as const;
