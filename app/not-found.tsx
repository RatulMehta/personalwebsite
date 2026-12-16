import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { UnderlineLink } from "@/components/ui/UnderlineLink";

export const metadata: Metadata = {
  title: "offside! (404)",
};

export default function NotFound() {
  return (
    <section className="py-24 md:py-36">
      <Container className="flex flex-col items-start gap-6">
        <Eyebrow>404 · flag is up</Eyebrow>
        <h1 className="font-display text-[56px] leading-none font-extrabold tracking-[-0.035em] md:text-[96px]">
          offside<span className="text-kurta">!</span>
        </h1>
        <p className="max-w-xl text-[19px] leading-relaxed text-ink-soft">
          <span className="text-ink-ghost">this page drifted</span>{" "}
          <strong className="font-bold text-ink">behind the last defender</strong>
          <span className="text-ink-ghost">. let’s reset the play from the centre circle.</span>
        </p>
        <UnderlineLink href="/" arrow="←" className="text-[17px]">
          back to the kick-off
        </UnderlineLink>
        <p aria-hidden className="font-hand text-[22px] text-ink-ghost">
          (the ref has spoken.)
        </p>
      </Container>
    </section>
  );
}
