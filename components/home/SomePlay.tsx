import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { UnderlineLink } from "@/components/ui/UnderlineLink";
import { cn } from "@/components/ui/cn";

type Tile = {
  emoji: string;
  emojiLabel: string;
  title: string;
  line: string;
  tint: string;
  link?: { href: string; label: string };
};

const tiles: Tile[] = [
  {
    emoji: "🧗",
    emojiLabel: "person climbing",
    title: "rock climbing",
    line: "crags in india, crags in canada. i plan trips around new routes and keep finding new rock in both countries.",
    tint: "bg-pitch-soft",
  },
  {
    emoji: "🏋️",
    emojiLabel: "person lifting weights",
    title: "fitness coaching",
    line: "i coach adults for longevity: strength, mobility and energy for the life you actually live. built to last, not built for the mirror.",
    tint: "bg-signal-soft",
  },
  {
    emoji: "✍️",
    emojiLabel: "writing hand",
    title: "candid chronicles",
    line: "my blog on substack, where i write things down honestly.",
    tint: "bg-kurta-soft",
    link: { href: "https://candidchronicles.substack.com/", label: "read on substack" },
  },
  {
    emoji: "📱",
    emojiLabel: "mobile phone",
    title: "content creation",
    line: "optimism, but practical. short posts on instagram about showing up, getting a little better, and staying kind to yourself.",
    tint: "bg-surface-sunk",
    // TODO: point at Ratul's Instagram handle once confirmed; LinkedIn for now.
    link: { href: "https://www.linkedin.com/in/ratulmehta/", label: "say hi on linkedin" },
  },
];

export function SomePlay() {
  return (
    <section id="play" aria-labelledby="play-title" className="py-16 md:py-24">
      <Container>
        <SectionHeader
          id="play-title"
          eyebrow="off the clock"
          title="some play"
          intro="the stuff that keeps the engine running when the laptop is closed."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((t, i) => (
            <Reveal as="li" key={t.title} delay={i * 0.06} className="h-full">
              <Card interactive as="article" className="flex h-full flex-col gap-3 p-6">
                <span
                  role="img"
                  aria-label={t.emojiLabel}
                  className={cn("grid size-12 place-items-center rounded-full text-[24px]", t.tint)}
                >
                  {t.emoji}
                </span>
                <h3 className="font-display text-[22px] leading-tight font-extrabold tracking-[-0.025em] text-ink">
                  {t.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-ink-soft">{t.line}</p>
                {t.link ? (
                  <UnderlineLink
                    href={t.link.href}
                    arrow="↗"
                    external
                    className="mt-auto pt-2 text-[15px]"
                  >
                    {t.link.label}
                  </UnderlineLink>
                ) : null}
              </Card>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
