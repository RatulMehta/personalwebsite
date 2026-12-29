import type { AgenticTool } from "@/types/content";

/**
 * Tools and AI builds created by Ratul.
 * Facts from content/knowledge/01-about-ratul.md and MultiCam Studio/PLAN.md + BUILD_STATUS.md.
 * `status` and detail-page fields are local to this module so the shared AgenticTool type stays untouched.
 */
export type AgenticToolEntry = AgenticTool & {
  status: "live" | "in-the-works";
  category: string;
  highlights: string[];
  builtWith?: string[];
  builtWithNote?: string;
  demoLabel?: string;
  whatsNext?: string;
  videoHref?: string;
  videoLabel?: string;
};

export const agenticTools: AgenticToolEntry[] = [
  {
    id: "demo-video-editor-mcp",
    status: "live",
    category: "ai workflow",
    name: "Demo video editor: Claude + MCP",
    tagline: "cut, caption and polish demo videos by asking, not by dragging timelines.",
    problem:
      "PMs live on demos: product walkthroughs, design-iteration reels, sales and marketing cuts. Hand-editing timelines for each one is slow, so demos lag behind the product and stakeholders see stale work.",
    stack: ["Claude", "MCP connection", "Desktop video editor"],
    result:
      "Claude connects to a desktop video editor over MCP and does the cutting, captioning and polishing. Stakeholder demos go out faster, and the feedback loop on each iteration gets shorter.",
    highlights: [
      "Natural-language edits executed directly against a desktop video editor timeline over MCP.",
      "Handles cutting, captioning and polishing for product walkthroughs and iteration reels.",
      "Removes repetitive manual timeline work so demos ship while the build is still fresh.",
    ],
    builtWith: ["Claude", "MCP"],
    builtWithNote: "Built and wired over MCP so Claude can drive editing actions directly.",
    tldr: [
      "Problem: hand-editing demo videos slows down every stakeholder update.",
      "Solution: Claude drives a desktop video editor over MCP to cut, caption and polish.",
      "Impact: faster stakeholder demos and quicker iteration loops.",
    ],
  },
  {
    id: "multicam-studio",
    status: "live",
    category: "hardware & media",
    name: "MultiCam Phone Studio",
    tagline:
      "turn spare iPhones into a synced multi-cam studio rig with one click from your Mac or a Bluetooth shutter button.",
    problem:
      "Shooting multi-angle podcasts, tutorials, or interviews usually takes capture cards, HDMI cables, or flaky cloud apps. Old iPhones sitting in drawers are already great cameras, but hitting record separately, dealing with audio pops, tracking overheating phones, and chasing files across AirDrop makes every shoot painful.",
    stack: [
      "Swift / iOS 15+",
      "CoreAudio / AVAudioEngine",
      "TypeScript + Fastify",
      "React + Vite",
      "AB Shutter 3 (IOKit)",
    ],
    result:
      "Open-source (MIT) macOS coordinator plus native iOS camera app. Pair phones once by QR code, pick your cameras and USB or wireless mic, and hit one button on your Mac dashboard (or press an inexpensive AB Shutter 3 Bluetooth remote) to schedule every phone and your master mic to start together. Every phone records full-quality 1080p30 video locally in segmented .mov chunks, transfers over Wi-Fi, verifies byte-for-byte, stitches into full.mov, and cleans up temp chunks automatically.",
    highlights: [
      "No capture cards, HDMI cables, or cloud subscriptions: works with spare iPhones running iOS 15+ (tested on iPhone 6s, iPhone 7, and iPhone 13).",
      "Synchronized start and stop across 2+ iPhones via scheduled future start timestamps, triggered from the Mac web dashboard or an optional AB Shutter 3 Bluetooth remote.",
      "Pop-free 48 kHz master audio through native macOS CoreAudio / AVAudioEngine (bypassing ffmpeg buffer-drop pops on USB and wireless mics), plus non-destructive cleanup that keeps audio_raw.wav untouched.",
      "Interruption-resilient local recording in segmented .mov chunks: brief Wi-Fi drops or app switches never kill a take, and the phone displays a clear reconnect banner while keeping recording active.",
      "Per-take camera selection (respected by both the dashboard and Bluetooth remote), centered modal alerts if a phone is overheating or offline, and QR pairing with single-use Keychain tokens.",
    ],
    builtWith: ["Gemini", "Antigravity"],
    builtWithNote:
      "Architected from a single-source-of-truth execution plan and built collaboratively using Gemini in Antigravity.",
    demoHref: "https://github.com/RatulMehta/multicam-phone-studio",
    demoLabel: "get it on github (MIT)",
    whatsNext:
      "Live and open-source on GitHub with a 3-command macOS quick start (./mcs setup, ./mcs start, and Xcode sideloading with a free or paid Apple ID). Next up: a short animated explainer showing how the rig works end to end.",
    tldr: [
      "Problem: multi-angle recording usually requires expensive gear, fragile streams, and tedious file juggling.",
      "Solution: an MIT-licensed Mac coordinator, native CoreAudio recorder, Bluetooth shutter trigger, and iOS app that turn spare iPhones into a synced studio rig.",
      "Impact: live and open-source on GitHub, tested across iPhone 6s, 7, and 13 with a 3-command Mac setup.",
    ],
  },
  {
    id: "design-to-user-stories",
    status: "in-the-works",
    category: "agentic product",
    placeholder: true,
    name: "Design → user stories agent",
    tagline: "from design files to testable user stories, then on to delivery orchestration.",
    problem:
      "Turning a design file into well-formed backlog items is careful, repetitive work, and gaps between what was designed and what gets built often show up only in QA.",
    stack: [
      "AI agents",
      "Design files",
      "User stories & acceptance criteria",
      "Multi-agent orchestration",
    ],
    result:
      "In the works: an agent that reads design files and drafts structured, testable user stories with acceptance criteria, growing into multi-agent orchestration for project delivery.",
    highlights: [
      "Reads design specs directly to catch missing states and edge cases before engineering starts.",
      "Drafts consistent, testable user stories paired with clear acceptance criteria.",
      "Designed as the first building block toward multi-agent orchestration for delivery teams.",
    ],
    whatsNext:
      "Refining the design-to-story translation loop before expanding into multi-agent task coordination.",
    tldr: [
      "Problem: translating designs into a backlog is slow and leaks requirements.",
      "Solution: an agent that turns design files into testable user stories with acceptance criteria.",
      "Impact: in the works; next it grows into multi-agent delivery orchestration.",
    ],
  },
];

export function getAgenticTool(slug: string): AgenticToolEntry | undefined {
  return agenticTools.find((tool) => tool.id === slug);
}
