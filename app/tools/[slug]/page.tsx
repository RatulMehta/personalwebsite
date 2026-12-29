import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Chip } from "@/components/ui/Chip";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { UnderlineLink } from "@/components/ui/UnderlineLink";
import { ToolStatusBadge } from "@/components/tools/ToolStatusBadge";
import { agenticTools, getAgenticTool } from "@/data/agenticTools";

export function generateStaticParams() {
  return agenticTools.map((tool) => ({ slug: tool.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/tools/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tool = getAgenticTool(slug);
  if (!tool) return { title: "Tool not found" };
  return {
    title: `${tool.name} · built to solve real problems`,
    description: tool.tagline,
    alternates: { canonical: `/tools/${tool.id}` },
    openGraph: {
      title: tool.name,
      description: tool.tagline,
      type: "article",
    },
  };
}

export default async function ToolDetailPage({ params }: PageProps<"/tools/[slug]">) {
  const { slug } = await params;
  const index = agenticTools.findIndex((t) => t.id === slug);
  if (index === -1) notFound();

  const tool = agenticTools[index];
  const prev = index > 0 ? agenticTools[index - 1] : undefined;
  const next = index < agenticTools.length - 1 ? agenticTools[index + 1] : undefined;

  return (
    <article className="pb-20 md:pb-28">
      <Container>
        <nav aria-label="Breadcrumb" className="pt-6 md:pt-10">
          <Link
            href="/tools"
            className="font-mono text-xs lowercase text-ink-soft transition-colors hover:text-ink"
          >
            ← all builds
          </Link>
        </nav>

        <header className="mt-8 max-w-3xl md:mt-12">
          <div className="flex flex-wrap items-center gap-3">
            <Eyebrow>
              build {String(index + 1).padStart(2, "0")} · {tool.category}
            </Eyebrow>
            <ToolStatusBadge status={tool.status} />
          </div>

          <h1 className="mt-4 font-display text-[38px] font-extrabold leading-[1.04] tracking-[-0.025em] text-ink text-balance md:text-[60px]">
            {tool.name}
          </h1>
          <p className="mt-5 text-[19px] leading-relaxed text-ink-soft md:text-[21px]">
            {tool.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {tool.stack.map((item) => (
              <Chip key={item} size="sm">
                {item}
              </Chip>
            ))}
          </div>

          {tool.builtWith && tool.builtWith.length > 0 ? (
            <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-line pt-4 font-mono text-[12px] text-ink-soft">
              <span className="uppercase tracking-[0.08em] text-[11px]">built with</span>
              <span aria-hidden="true" className="text-line-strong">
                ·
              </span>
              <span className="text-ink">{tool.builtWith.join(" + ")}</span>
              {tool.builtWithNote ? (
                <span className="w-full text-[13px] font-sans leading-relaxed text-ink-soft sm:w-auto sm:before:mr-2.5 sm:before:content-['·']">
                  {tool.builtWithNote}
                </span>
              ) : null}
            </div>
          ) : null}
        </header>

        <div className="mt-12 grid gap-12 border-t border-line pt-12 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
          <div className="min-w-0 space-y-12">
            <section aria-labelledby="tool-problem">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
                01 · the problem
              </p>
              <h2
                id="tool-problem"
                className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-ink md:text-[28px]"
              >
                why i built it
              </h2>
              <p className="mt-4 max-w-2xl text-[17px] leading-[1.7] text-ink-soft">{tool.problem}</p>
            </section>

            <section aria-labelledby="tool-solution">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
                02 · {tool.status === "live" ? "what it does" : "how it works"}
              </p>
              <h2
                id="tool-solution"
                className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-ink md:text-[28px]"
              >
                under the hood
              </h2>
              <p className="mt-4 max-w-2xl text-[17px] leading-[1.7] text-ink-soft">{tool.result}</p>
              <ul className="mt-6 max-w-2xl space-y-3 border-l-2 border-line-strong pl-5">
                {tool.highlights.map((item) => (
                  <li key={item} className="text-[16px] leading-relaxed text-ink-soft">
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {tool.whatsNext ? (
              <section aria-labelledby="tool-next">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
                  03 · roadmap
                </p>
                <h2
                  id="tool-next"
                  className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-ink md:text-[28px]"
                >
                  where it&apos;s heading
                </h2>
                <p className="mt-4 max-w-2xl text-[17px] leading-[1.7] text-ink-soft">
                  {tool.whatsNext}
                </p>
              </section>
            ) : null}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[14px] border border-line bg-surface p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
                tl;dr
              </p>
              <ul className="mt-4 space-y-3">
                {tool.tldr.map((line) => (
                  <li key={line} className="text-[14px] leading-relaxed text-ink-soft">
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            {tool.demoHref || tool.videoHref ? (
              <div className="rounded-[14px] border border-line bg-paper p-6 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
                  watch &amp; explore
                </p>
                {tool.demoHref ? (
                  <div>
                    <UnderlineLink href={tool.demoHref} arrow="↗" external>
                      {tool.demoLabel ?? "see the demo"}
                    </UnderlineLink>
                  </div>
                ) : null}
                {tool.videoHref ? (
                  <div>
                    <UnderlineLink href={tool.videoHref} arrow="↗" external>
                      {tool.videoLabel ?? "watch the reel on youtube"}
                    </UnderlineLink>
                  </div>
                ) : null}
              </div>
            ) : null}
          </aside>
        </div>

        <nav
          aria-label="More tools built by me"
          className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8"
        >
          <div>
            {prev ? (
              <UnderlineLink href={`/tools/${prev.id}`} arrow="←">
                {prev.name}
              </UnderlineLink>
            ) : (
              <UnderlineLink href="/tools" arrow="←">
                all builds
              </UnderlineLink>
            )}
          </div>
          <div>
            {next ? (
              <UnderlineLink href={`/tools/${next.id}`} arrow="→">
                {next.name}
              </UnderlineLink>
            ) : (
              <UnderlineLink href="/tools" arrow="→">
                all builds
              </UnderlineLink>
            )}
          </div>
        </nav>
      </Container>
    </article>
  );
}
