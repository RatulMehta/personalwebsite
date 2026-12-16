import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { UnderlineLink } from "@/components/ui/UnderlineLink";
import { CaseStudyHeader } from "@/components/work/CaseStudyHeader";
import { CaseStudyToc, type TocItem } from "@/components/work/CaseStudyToc";
import { CaseStudySectionBlock } from "@/components/work/CaseStudySectionBlock";
import { StudyPager } from "@/components/work/StudyPager";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { CASE_STUDY_SECTIONS } from "@/types/content";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case study not found" };
  return {
    title: `${study.shortTitle} · case study`,
    description: study.oneLiner,
    openGraph: {
      title: study.title,
      description: study.oneLiner,
      type: "article",
    },
  };
}

/** Kebab-case anchor ids, e.g. "productContext" → "product-context". */
const anchorId = (key: string) => key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const toc: TocItem[] = CASE_STUDY_SECTIONS.map((s) => ({
    id: anchorId(s.key),
    title: s.title,
  }));

  return (
    <article>
      <Container>
        <nav aria-label="Breadcrumb" className="pt-6 md:pt-10">
          <Link
            href="/#work"
            className="font-mono text-xs lowercase text-ink-soft transition-colors hover:text-ink"
          >
            ← all work
          </Link>
        </nav>

        <CaseStudyHeader study={study} />

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <CaseStudyToc items={toc} />
          </aside>

          <div className="min-w-0 space-y-16">
            {CASE_STUDY_SECTIONS.map((s, i) => (
              <CaseStudySectionBlock
                key={s.key}
                id={anchorId(s.key)}
                index={i}
                title={s.title}
                section={study.sections[s.key]}
                stats={s.key === "impact" ? study.impactStats : undefined}
              />
            ))}

            {study.relatedHref ? (
              <div className="rounded-[14px] border border-line bg-surface p-6 md:p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
                  related
                </p>
                <p className="mt-2 text-[17px] text-ink-soft">
                  every project behind this story, with budgets, platforms and approach.
                </p>
                <div className="mt-4">
                  <UnderlineLink href={study.relatedHref} arrow="→">
                    {study.relatedLabel ?? "see related work"}
                  </UnderlineLink>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <StudyPager studies={caseStudies} slug={study.slug} />
      </Container>
    </article>
  );
}
