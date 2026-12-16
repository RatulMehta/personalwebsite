import type { AgenticTool } from "@/types/content";

/**
 * Agentic tools, framed for product & project management.
 * Facts from content/knowledge/01-about-ratul.md; no numbers are claimed.
 * `status` is local to this module (the shared AgenticTool type has none);
 * consumers typed as AgenticTool[] still work.
 */
export type AgenticToolEntry = AgenticTool & {
  status: "live" | "in-the-works";
};

export const agenticTools: AgenticToolEntry[] = [
  {
    id: "demo-video-editor-mcp",
    status: "live",
    name: "Demo video editor: Claude + MCP",
    tagline: "cut, caption and polish demo videos by asking, not by dragging timelines.",
    problem:
      "PMs live on demos: product walkthroughs, design-iteration reels, sales and marketing cuts. Hand-editing timelines for each one is slow, so demos lag behind the product and stakeholders see stale work.",
    stack: ["Claude", "MCP connection", "Desktop video editor"],
    result:
      "Claude connects to a desktop video editor over MCP and does the cutting, captioning and polishing. Stakeholder demos go out faster, and the feedback loop on each iteration gets shorter.",
    tldr: [
      "Problem: hand-editing demo videos slows down every stakeholder update.",
      "Solution: Claude drives a desktop video editor over MCP to cut, caption and polish.",
      "Impact: faster stakeholder demos and quicker iteration loops.",
    ],
  },
  {
    id: "design-to-user-stories",
    status: "in-the-works",
    placeholder: true,
    name: "Design → user stories agent",
    tagline: "from design files to testable user stories, then on to delivery orchestration.",
    problem:
      "Turning a design file into well-formed backlog items is careful, repetitive work, and gaps between what was designed and what gets built often show up only in QA.",
    stack: ["AI agents", "Design files", "User stories & acceptance criteria", "Multi-agent orchestration"],
    result:
      "In the works: an agent that reads design files and drafts structured, testable user stories with acceptance criteria, growing into multi-agent orchestration for project delivery.",
    tldr: [
      "Problem: translating designs into a backlog is slow and leaks requirements.",
      "Solution: an agent that turns design files into testable user stories with acceptance criteria.",
      "Impact: in the works; next it grows into multi-agent delivery orchestration.",
    ],
  },
];
