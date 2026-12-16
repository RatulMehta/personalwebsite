// Server-only: Mini-Ratul's chatbot knowledge base. Owned by chibi-guide-agent.
// Reads content/knowledge/*.md (sorted by filename), strips HTML comments, and appends a compact
// summary generated from the site's data modules. Cached in module scope (one read per server
// instance). Imports node:fs, so it must never be pulled into a client component.

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { caseStudies } from "@/data/caseStudies";
import { streamingApps } from "@/data/streamingApps";
import { timeline } from "@/data/timeline";

const KNOWLEDGE_DIR = path.join(process.cwd(), "content/knowledge");

let cached: Promise<string> | null = null;

function stripComments(md: string): string {
  return md.replace(/<!--[\s\S]*?-->/g, "").replace(/\n{3,}/g, "\n\n").trim();
}

async function readMarkdown(): Promise<string> {
  let files: string[] = [];
  try {
    files = (await readdir(KNOWLEDGE_DIR)).filter((f) => f.endsWith(".md")).sort();
  } catch {
    return ""; // folder missing: fall back to the generated summary only
  }
  const parts = await Promise.all(
    files.map(async (f) => stripComments(await readFile(path.join(KNOWLEDGE_DIR, f), "utf8"))),
  );
  return parts.filter(Boolean).join("\n\n---\n\n");
}

/** Deterministic, compact project list from the data modules (no dates or ids that change per request). */
function generatedSummary(): string {
  const studies = caseStudies.map(
    (c) =>
      `- ${c.title} (${c.client}; role: ${c.role}${c.budget ? `; budget ${c.budget}` : ""}; ${
        c.status === "coming-soon" ? "write-up coming soon" : "case study live"
      }; page /work/${c.slug}). ${c.oneLiner}`,
  );
  const apps = streamingApps.map(
    (a) =>
      `- ${a.name}: ${a.client}${a.budget ? `, ${a.budget}` : ", budget not stated"}${a.year ? `, ${a.year}` : ""}; ${
        a.platformNote ?? a.platforms.join(", ")
      }; ${a.types.join(", ")}. ${a.tldr.join(" ")}`,
  );
  const journey = timeline.map(
    (t) => `- ${t.title} (${t.place}${t.placeholder ? "" : `, ${t.year}`}): ${t.detail}`,
  );
  return [
    "## Case studies on this site",
    ...studies,
    "",
    "## Streaming project archive (/projects-portfolio)",
    ...apps,
    "",
    "## Journey (order only; dates are approximate or unknown unless stated)",
    ...journey,
  ].join("\n");
}

/** Full knowledge text for the system prompt. Byte-stable across requests (prompt caching). */
export function getKnowledge(): Promise<string> {
  if (!cached) {
    cached = readMarkdown()
      .then((md) => [md, "# Generated from the site's data", generatedSummary()].filter(Boolean).join("\n\n"))
      .catch((err) => {
        cached = null; // retry on the next request
        throw err;
      });
  }
  return cached;
}
