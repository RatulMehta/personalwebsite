"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Marquee } from "@/components/ui/Marquee";
import { cn } from "@/components/ui/cn";

// Hard-coded on purpose (data/brands.ts is owned by the archive agent).
const clients = [
  "Deutsche Telekom",
  "CBC/Radio-Canada",
  "Rogers",
  "Common Sense Media",
  "Peloton",
  "Hallmark",
  "GolfPass",
  "Dish",
  "Bloomberg",
  "The CW",
  "Paramount",
  "Warner Bros. Discovery",
  "Bell",
];
const partners = [
  "Roku",
  "Samsung",
  "Comcast",
  "Amazon Fire TV",
  "Apple Vision Pro",
  "Meta Quest",
  "AT&T",
  "Verizon",
];

// Vary the typographic treatment so the wordmarks don't read as a plain list.
const styles = [
  "font-display font-extrabold tracking-[-0.03em]",
  "font-sans font-semibold tracking-[-0.01em]",
  "font-mono font-semibold uppercase text-[0.8em] tracking-[0.04em]",
  "font-display font-bold italic tracking-[-0.02em]",
];

function Wordmarks({ names }: { names: string[] }) {
  return (
    <>
      {names.map((name, i) => (
        <span
          key={name}
          className={cn(
            "flex items-center gap-10 text-[22px] leading-none whitespace-nowrap text-ink/80 md:text-[26px]",
          )}
        >
          <span className={styles[i % styles.length]}>{name}</span>
          <span aria-hidden className="size-1.5 rounded-full bg-kurta/40" />
        </span>
      ))}
    </>
  );
}

export function WorkedWith() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-labelledby="worked-with-title" className="my-14 bg-kurta-soft py-12 md:my-20 md:py-16">
      <Container className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <h2
          id="worked-with-title"
          className="font-mono text-[28px] leading-none font-extrabold tracking-[0.02em] text-kurta uppercase md:text-[40px]"
        >
          Worked with
        </h2>
        <div className="flex items-center gap-4">
          <p className="font-mono text-[12px] tracking-[0.08em] text-ink-soft uppercase">
            clients · platforms
          </p>
          {/* WCAG 2.2.2: visible pause control for keyboard and touch users. Hidden
              under reduced motion, where the marquee is already static. */}
          <button
            type="button"
            aria-pressed={paused}
            aria-label="pause scrolling names"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-kurta/25 bg-surface px-4 font-mono text-[12px] font-semibold tracking-[0.08em] text-kurta uppercase transition-colors hover:border-kurta/50 motion-reduce:hidden"
          >
            <span aria-hidden>{paused ? "▶" : "❚❚"}</span>
            <span aria-hidden>{paused ? "play" : "pause"}</span>
          </button>
        </div>
      </Container>
      <div className="flex flex-col gap-6">
        <Marquee speed={55} paused={paused}>
          <Wordmarks names={clients} />
        </Marquee>
        <Marquee speed={48} paused={paused} className="[&_[data-marquee-track]]:[animation-direction:reverse]">
          <Wordmarks names={partners} />
        </Marquee>
      </div>
    </section>
  );
}
