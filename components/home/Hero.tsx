import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { PortalPortrait } from "@/components/ui/PortalPortrait";
import { UnderlineLink } from "@/components/ui/UnderlineLink";
import { cn } from "@/components/ui/cn";

/** Pale connective words. `large` uses the lighter decorative grey (large text only, 3.2:1). */
function G({ children, large }: { children: ReactNode; large?: boolean }) {
  return <span className={large ? "text-ink-faint" : "text-ink-ghost"}>{children}</span>;
}

/**
 * Above-the-fold entrance: transform-only CSS rise (opacity stays 1), so the h1 and
 * portrait are visible in server HTML and LCP never waits on JS.
 */
function rise(delayMs: number) {
  return { className: "animate-rise", style: { animationDelay: `${delayMs}ms` } };
}

/** Bold ink keywords. */
function K({ children, className }: { children: ReactNode; className?: string }) {
  return <strong className={cn("font-bold text-ink", className)}>{children}</strong>;
}

/** Inline sticker chip that springs on hover. */
function Sticker({
  children,
  label,
  tilt = "-rotate-3",
  textSize = "text-[0.62em]",
  className,
}: {
  children: ReactNode;
  /** Accessible name for emoji-only stickers. */
  label?: string;
  tilt?: string;
  /** Size relative to the surrounding text. */
  textSize?: string;
  className?: string;
}) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      className={cn(
        "mx-0.5 inline-flex whitespace-nowrap -translate-y-[0.08em] items-center gap-1 rounded-full border border-line bg-surface px-2 py-0.5 align-middle leading-[1.3] font-semibold",
        "cursor-default transition-transform duration-[240ms] ease-[cubic-bezier(0.3,1.3,0.5,1)] hover:scale-[1.15] hover:rotate-0",
        tilt,
        textSize,
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Faint centre-circle pitch marking with a ball dot travelling round it. */
function PitchMarking() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 400"
      className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[125%] max-w-none -translate-x-1/2 -translate-y-1/2 text-line-strong"
      fill="none"
    >
      <line x1="-200" y1="200" x2="600" y2="200" stroke="currentColor" strokeWidth="1" />
      <circle cx="200" cy="200" r="182" stroke="currentColor" strokeWidth="1" />
      <circle cx="200" cy="200" r="4" fill="currentColor" />
      <g
        className="animate-orbit motion-reduce:animate-none"
        style={{ transformOrigin: "200px 200px", animationDuration: "22s" }}
      >
        <circle cx="200" cy="18" r="7" className="fill-surface" stroke="var(--color-ink)" strokeWidth="1.5" />
        <circle cx="200" cy="18" r="2.6" fill="var(--color-ink)" />
      </g>
    </svg>
  );
}

function Portrait() {
  return (
    <figure className="relative isolate mx-auto w-full max-w-[380px] md:max-w-none">
      <PitchMarking />
      <PortalPortrait />
      <figcaption className="mt-5 text-center font-hand text-[24px] leading-none text-ink-soft">
        chai in hand, always.
      </figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-x-clip pt-10 pb-16 md:pt-20 md:pb-24">
      <Container className="grid items-center gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <div {...rise(60)}>
            <h1
              id="hero-title"
              className="font-display text-[34px] leading-[1.14] font-bold tracking-[-0.025em] text-balance sm:text-[42px] lg:text-[52px]"
            >
              <G large>i am</G> <K className="text-kurta">ratul</K>
              <G large>, a</G> <K>product &amp; project manager</K> <G large>from</G>{" "}
              <K>gurugram</K>
              <Sticker label="India" tilt="-rotate-6">🇮🇳</Sticker> <G large>→</G>{" "}
              <K>waterloo</K>{" "}
              <Sticker
                label="Computer Engineering, University of Waterloo"
                tilt="rotate-2"
                textSize="text-[0.46em]"
              >
                🎓 <span className="font-mono">eng · uwaterloo</span>
              </Sticker>
              <Sticker label="MBA, Wilfrid Laurier University" tilt="-rotate-2" textSize="text-[0.46em]">
                🎓 <span className="font-mono">mba · laurier</span>
              </Sticker>{" "}
              <G large>→</G>{" "}
              <K>building in canada</K>
              <Sticker label="Canada" tilt="-rotate-2">🇨🇦</Sticker>
            </h1>
          </div>

          <div {...rise(120)}>
            <p className="mt-7 max-w-[38rem] text-[19px] leading-[1.6] text-pretty md:text-[21px]">
              <G>before i led</G> <K>cross-functional engineering teams</K>
              <G>, i was an</G> <K>engineer</K> <G>obsessed with</G>{" "}
              <K>how systems move</K> <G>and a</G> <K>center midfielder</K>{" "}
              <Sticker tilt="rotate-3" textSize="text-[0.8em]">
                <span aria-hidden>⚽</span>
                <span className="font-mono">
                  <span className="sr-only">(</span>#14<span className="sr-only">)</span>
                </span>
              </Sticker>{" "}
              <G>who loves setting up</G> <K>consistent through passes</K>{" "}
              <G>for the team to win.</G>
            </p>
          </div>

          <div {...rise(180)}>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 text-[17px]">
              <UnderlineLink href="/#work" arrow="↘">
                see my work
              </UnderlineLink>
            </div>
          </div>
        </div>

        <div className="animate-rise px-6 md:col-span-5 md:px-4" style={{ animationDelay: "100ms" }}>
          <Portrait />
        </div>
      </Container>
    </section>
  );
}
