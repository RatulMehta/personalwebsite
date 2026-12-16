// Server-side fallback brain for /api/ask: answers common visitor questions in Ratul's first
// person, from facts in content/knowledge and docs/content-source.md, when Claude is not
// reachable (no ANTHROPIC_API_KEY, auth error). Keyword-scored; never invents facts.

const LINKEDIN = "linkedin.com/in/ratulmehta";

type Topic = { keys: string[]; answer: string };

const TOPICS: Topic[] = [
  {
    keys: ["who are you", "about you", "yourself", "summary", "introduce", "who is ratul", "overview"],
    answer:
      "i'm a project and product manager who sits where engineering, business and people meet. i trained as a computer engineer at waterloo, spent four years delivering streaming apps at accedo.tv, co-founded an ai health startup, and i'm finishing my mba at laurier. i'm based in waterloo and looking for my next role in canada.",
  },
  {
    keys: ["accedo", "streaming", "ott", "tv app", "cbc", "olympic", "roku", "comcast", "peloton", "deutsche", "telekom", "euro cup", "vision pro", "budget"],
    answer:
      "at accedo.tv (nov 2020 to aug 2024) i managed streaming-app delivery across 10+ platforms: roadmaps for 15 apps and 12 engagements worth about $3m, with a 90% renewal rate. highlights were cbc's paris 2024 olympics section and an ar euro cup 2024 proof of concept for deutsche telekom on apple vision pro, plus accedo's first comcast app certification in north america.",
  },
  {
    keys: ["utilio", "startup", "founder", "founded", "co-found", "transcription", "medical ai", "queen"],
    answer:
      "since feb 2026 i've been co-founding utilio, an ai medical-transcription platform that gives physicians time back from paperwork. i own the product: architecture, the phased roadmap, the physician-facing ui and a lean validation mvp on a us$200 budget. we started in waterloo, have a second base in gurugram, and we're now part of a research project with queen's university.",
  },
  {
    keys: ["trial", "rct", "research", "clinical", "nutrition", "biofeedback", "artemis", "icmr", "diabet"],
    answer:
      "i'm not a doctor, but at artemis hospitals i co-authored and led the design of a 178-participant randomized controlled trial on biofeedback and personalized nutrition for prediabetes, working with physicians, nutritionists and data analysts. it's submitted to icmr for funding and under review, so there are no results yet.",
  },
  {
    keys: ["bell", "black friday", "churn", "data engineer", "sas", "teradata", "tableau"],
    answer:
      "at bell (a 2019 co-op) i worked on the data side: finding patterns and building scheduled jobs that fetched and prepared data so the data-science team could model churn. i also built the sas etl behind a black friday campaign that reached about 10 million customers, and sped up teradata queries by roughly 40%.",
  },
  {
    keys: ["opentext", "qa", "co-op", "coop", "internship", "intern"],
    answer:
      "my waterloo co-ops were at accedo (business analyst, product integration and product solutions engineer), opentext (qa automation with jenkins, cutting manual testing by about 20%) and bell (bi data engineering).",
  },
  {
    keys: ["education", "degree", "study", "studied", "school", "university", "waterloo", "laurier", "mba", "engineering", "cspo", "certif"],
    answer:
      "i studied computer engineering at the university of waterloo and i'm finishing my mba '26 at wilfrid laurier, where i also led a consulting team for health-tech startup caddie health. i'm a certified scrum product owner too.",
  },
  {
    keys: ["consult", "caddie", "market", "strategy"],
    answer:
      "at the laurier consulting club i led a 5-person team on a market assessment for caddie health: 10 provinces, 20+ competitors benchmarked, and the pricing whitespace we found for them.",
  },
  {
    keys: ["ai", "agent", "claude", "mcp", "tool", "prototype", "automation", "llm"],
    answer:
      "i build with ai every day: custom skills, multi-agent orchestration and agents that turn ideas into working prototypes. one tool i use connects claude to a video editor over mcp to cut and caption demo videos, and i'm building an agent that turns designs into user stories.",
  },
  {
    keys: ["strength", "good at", "why hire", "why should", "skills", "superpower", "work style", "how do you work", "team", "manage", "leader"],
    answer:
      "i'm at my best keeping a cross-functional team in sync: engineering, design, qa, clients and vendors on the same page, blockers cleared early, and everyone moving toward a goal we share. the engineering background helps me speak the team's language, and the mba helps me connect it to the business.",
  },
  {
    keys: ["hobb", "fun", "free time", "outside work", "climb", "fitness", "coach", "longevity", "write", "substack", "football", "sport", "interest"],
    answer:
      "off the clock i'm rock climbing (in india and canada), coaching adults on fitness for longevity, and writing candid chronicles on substack. football and athletics have been with me since i was a kid, and i love being outdoors.",
  },
  {
    keys: ["where", "location", "based", "live", "relocat", "canada", "remote", "india", "gurugram", "gurgaon"],
    answer:
      "i grew up in gurugram, india, and i live in waterloo, ontario. i'm looking for my next role here in canada.",
  },
  {
    keys: ["hiring", "available", "open to", "looking for", "job", "role", "opportunit", "work together"],
    answer:
      "yes, i'm open to project and product management roles in canada, especially where tech, delivery and ai meet. the best way to start that conversation is a message on linkedin (" + LINKEDIN + ").",
  },
  {
    keys: ["contact", "reach", "email", "message", "linkedin", "connect", "talk"],
    answer: "the best way to reach me is linkedin (" + LINKEDIN + "). i'd love to hear from you.",
  },
  {
    keys: ["resume", "résumé", "cv"],
    answer: "you can open my résumé from the 'résumé' link at the top of the page, and linkedin (" + LINKEDIN + ") has the full history.",
  },
  {
    keys: ["hi", "hello", "hey", "namaste", "yo"],
    answer: "namaste, and thanks for stopping by! ask me about my work, my startup, my studies or what i do for fun.",
  },
  {
    keys: ["thank", "thanks", "bye", "cheers"],
    answer: "thank you for visiting! if you'd like to keep talking, i'm on linkedin (" + LINKEDIN + ").",
  },
];

const FALLBACK =
  "good question. i don't have a confident answer for that one here, but i'm happy to talk about my streaming work at accedo, utilio, the clinical trial i designed, my studies, or how i work with teams. for anything else, message me on linkedin (" +
  LINKEDIN +
  ").";

function score(q: string, key: string): number {
  // short keys must match a whole word; longer ones may match inside words ("hobb" → hobbies)
  if (key.length <= 3) return new RegExp(`(^|[^a-z])${key}([^a-z]|$)`).test(q) ? 1 : 0;
  return q.includes(key) ? key.length >= 6 ? 2 : 1.5 : 0;
}

export function offlineAnswer(question: string): string {
  const q = question.toLowerCase();
  let best: Topic | null = null;
  let bestScore = 0;
  for (const t of TOPICS) {
    const s = t.keys.reduce((n, k) => n + score(q, k), 0);
    if (s > bestScore) {
      best = t;
      bestScore = s;
    }
  }
  return best ? best.answer : FALLBACK;
}
