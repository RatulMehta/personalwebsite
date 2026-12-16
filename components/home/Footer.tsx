import { Container } from "@/components/ui/Container";
import { UnderlineLink } from "@/components/ui/UnderlineLink";

// TODO: real email — the address is unknown, so no mailto ships until Ratul confirms it.
const LINKEDIN = "https://www.linkedin.com/in/ratulmehta/";

const socials = [
  { label: "instagram", href: "https://instagram.com/ratulmehta" },
  { label: "substack", href: "https://candidchronicles.substack.com/" },
];

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();
  return (
    <footer className="border-t border-line bg-paper pt-16 pb-36 md:pt-20">
      <Container>
        <p className=" max-w-3xl font-display text-[32px] leading-[1.08] font-extrabold tracking-[-0.025em] text-balance md:text-[48px]">
          <span className="text-ink-faint">let’s set up</span> the next through pass
          <span className="text-kurta">.</span>
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-[17px]">
          <UnderlineLink href={LINKEDIN} arrow="↗" external>
            say hi on linkedin
          </UnderlineLink>
          {socials.map((s) => (
            <UnderlineLink key={s.label} href={s.href} arrow="↗" external>
              {s.label}
            </UnderlineLink>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 font-mono text-[12px] tracking-[0.04em] text-ink-ghost">
          <p>© {year} ratul mehta</p>
        </div>
      </Container>
    </footer>
  );
}
