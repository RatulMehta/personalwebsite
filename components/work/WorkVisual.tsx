import Image from "next/image";
import type { CaseStudy } from "@/types/content";
import { FloatingChips } from "./FloatingChips";
import { FloatingStatPanel } from "./FloatingStatPanel";
import { TrialDesignVisual } from "./TrialDesignVisual";

/** Euro Cup 2024 AR app screenshot in a 16:9 hairline frame. */
function EuroCupFrame() {
  return (
    <figure>
      <div className="overflow-hidden rounded-[14px] border border-line bg-surface-sunk">
        <Image
          src="/work/euro-cup-vision-pro.webp"
          alt="Deutsche Telekom's Euro Cup 2024 AR app on Apple Vision Pro: panels floating in a living room show a live Germany vs Italy match tile, the Group A standings, tournament magazine videos, upcoming fixtures and a football boot that can be viewed in AR."
          width={1600}
          height={900}
          sizes="(min-width: 1152px) 540px, (min-width: 768px) 46vw, 100vw"
          className="block aspect-video h-auto w-full object-cover"
        />
      </div>
      <figcaption className="mt-3 font-mono text-xs text-ink-soft">
        euro cup 2024 · AR on vision pro
      </figcaption>
    </figure>
  );
}

/** Utilio splash in a slim CSS phone frame on a soft backdrop. */
function UtilioPhone() {
  return (
    <figure>
      <div className="flex items-center justify-center rounded-[14px] bg-kurta-soft px-6 py-10 sm:py-12">
        <div className="relative w-[150px] rounded-[36px] bg-ink p-[7px] sm:w-[176px]">
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-[13px] z-10 h-[14px] w-[56px] -translate-x-1/2 rounded-full bg-ink"
          />
          <div className="overflow-hidden rounded-[29px] bg-surface">
            <Image
              src="/work/utilio-splash.webp"
              alt="Utilio app splash screen: a hand-drawn scribble mark beside the lowercase utilio wordmark on white."
              width={600}
              height={1299}
              sizes="176px"
              className="block h-auto w-full"
            />
          </div>
        </div>
      </div>
      <figcaption className="mt-3 font-mono text-xs text-ink-soft">
        utilio · AI medical transcription
      </figcaption>
    </figure>
  );
}

/** Picks the visual for a work row; chips float around it. */
export function WorkVisual({ study }: { study: CaseStudy }) {
  const label = `${study.shortTitle} highlights`;

  switch (study.slug) {
    case "streaming-apps":
      return (
        <FloatingChips chips={study.chips.slice(0, 4)} tone={study.accent} label={label}>
          <EuroCupFrame />
        </FloatingChips>
      );
    case "utilio-clinical-documentation":
      return (
        <FloatingChips chips={study.chips.slice(0, 3)} tone={study.accent} label={label}>
          <UtilioPhone />
        </FloatingChips>
      );
    case "biofeedback-nutrition-rct":
      return (
        <FloatingChips chips={study.chips.slice(0, 3)} tone={study.accent} label={label}>
          <TrialDesignVisual />
        </FloatingChips>
      );
    default:
      return <FloatingStatPanel study={study} />;
  }
}
