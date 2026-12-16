import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { StatChip } from "@/components/ui/StatChip";
import type { Tone } from "@/components/ui/tones";

// Exact copy from content-source (Dec 15): value + label read as one phrase.
const stats: { value: string; label: string; tone: Tone }[] = [
  { value: "Managed $2.57M+", label: "delivery budget", tone: "signal" },
  { value: "Co-founded", label: "an AI medical-transcription startup", tone: "kurta" },
  { value: "Led", label: "a 178-participant clinical trial design", tone: "pitch" },
];

export function StatStrip() {
  return (
    <section aria-label="at a glance" className="py-6 md:py-8">
      <Container>
        <ul className="flex flex-wrap items-center gap-3 md:justify-center">
          {stats.map((s, i) => (
            <Reveal as="li" key={s.value} delay={i * 0.06}>
              <StatChip value={s.value} label={s.label} tone={s.tone} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
