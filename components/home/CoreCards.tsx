import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/components/ui/cn";

// First-person voice across all three (Ratul, Dec 15 round 3).
const cards = [
  {
    label: "#14 CENTER MID",
    title: "Play for the team",
    line: "I bring engineering, design, QA, clients and vendors onto the same page, help clear what's in our way, and keep us moving toward a goal we all own.",
  },
  {
    label: "COMPUTER ENGINEERING + MBA",
    title: "Waterloo × Laurier",
    line: "Computer engineering rigour from Waterloo, plus business strategy and hands-on consulting from my Laurier MBA.",
  },
  {
    label: "AI SYSTEMS",
    title: "AI-native builder",
    line: "I build with AI every day: custom skills, multi-agent orchestration, and agents that turn ideas into working prototypes.",
  },
] as const;

export function CoreCards() {
  return (
    <section aria-labelledby="core-title" className="py-10 md:py-14">
      <Container>
        <h2 id="core-title" className="sr-only">
          how i work
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal as="li" key={c.label} delay={i * 0.06} className="h-full">
              <Card interactive as="article" className="flex h-full flex-col gap-3 p-6">
                <p className="font-mono text-[12px] leading-none font-medium tracking-[0.08em] text-ink-ghost uppercase">
                  {c.label}
                </p>
                <h3
                  className={cn(
                    "font-display text-[24px] leading-[1.1] font-extrabold tracking-[-0.025em] text-ink",
                  )}
                >
                  {c.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-ink-soft">{c.line}</p>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
