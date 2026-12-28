import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { getDocBySlug, getDocsNav, getFeatureDocArtifacts } from "@/lib/docs";
import { MODULE_DOMAINS } from "@/lib/modules";
import { DocsSidebar } from "@/components/docs-sidebar";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { TocNav } from "@/components/toc-nav";
import { ReadingProgress } from "@/components/reading-progress";
import { ScrollToTop } from "@/components/scroll-to-top";
import { GuideTracker } from "@/components/guide-tracker";
import { PageFeedback } from "@/components/page-feedback";
import { cn } from "@/lib/utils";

interface DocPageProps {
  params: Promise<{ slug: string[] }>;
}

function estimateReadingMinutes(markdown: string): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, "")
    .replace(/[#>*_`[\]()|]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export async function generateMetadata({ params }: DocPageProps) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) return { title: "Document not found" };
  return {
    title: doc.title,
    description: doc.summary || `${doc.section} documentation`,
  };
}

export default async function DocPage({ params }: DocPageProps) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) notFound();

  const navGroups = getDocsNav();
  const isGuide = doc.slug.startsWith("guides/");
  const isFeatureDoc = doc.slug.startsWith("features/");
  const featureId = isFeatureDoc ? doc.slug.split("/")[1] : null;
  const siblingArtifacts = featureId ? getFeatureDocArtifacts(featureId) : [];
  const readingMinutes = estimateReadingMinutes(doc.content);
  const sectionMatchesDomain = MODULE_DOMAINS.some((d) => d.label === doc.section);

  return (
    <>
      <ReadingProgress />
      <div className="w-full px-3 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)_13.5rem]">
          <DocsSidebar groups={navGroups} currentSlug={doc.slug} />

          {/* Calm editorial reading column directly on obsidian canvas */}
          <article className="min-w-0 py-1 lg:px-4">
            {/* Clickable low-noise breadcrumb + metadata rail */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] pb-3.5 text-xs">
              <div className="flex flex-wrap items-center gap-2 text-[var(--color-text-tertiary)]">
                <Link href="/" className="hover:text-[var(--color-text-primary)]">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <Link
                  href={sectionMatchesDomain ? "/modules" : "/docs/guides/introduction"}
                  className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                >
                  {doc.section}
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[var(--color-text-primary)]">{doc.title}</span>
              </div>

              <div className="flex items-center gap-3 text-[var(--color-text-tertiary)]">
                <span className="rounded border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-text-secondary)]">
                  {isGuide ? "Guide" : "Capability"}
                </span>
                {isGuide && (
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    {readingMinutes} min
                  </span>
                )}
                {doc.updatedAt && <span className="tabular-nums">Updated {doc.updatedAt}</span>}
              </div>
            </div>

            {siblingArtifacts.length > 1 && (
              <nav aria-label={`${featureId} documents`} className="mb-6 flex flex-wrap gap-1.5">
                {siblingArtifacts.map((art) => {
                  const active = art.slug === doc.slug;
                  return (
                    <Link
                      key={art.slug}
                      href={`/docs/${art.slug}`}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "rounded border px-2.5 py-1 text-xs font-medium motion-stage",
                        active
                          ? "border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]"
                          : "border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
                      )}
                    >
                      {art.label}
                    </Link>
                  );
                })}
              </nav>
            )}

            <GuideTracker slug={doc.slug} title={doc.title} />

            <MarkdownRenderer content={doc.content} currentSlug={doc.slug} />

            <PageFeedback slug={doc.slug} />

            {(doc.prev || doc.next) && (
              <nav
                aria-label="Adjacent documentation pages"
                className="mt-8 grid gap-3 border-t border-[var(--color-border-subtle)] pt-6 sm:grid-cols-2"
              >
                {doc.prev ? (
                  <Link
                    href={`/docs/${doc.prev.slug}`}
                    className="group flex flex-col gap-1 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-4 motion-stage hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-inset)]"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-text-tertiary)]">
                      <ArrowLeft className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      Previous · {doc.prev.section}
                    </span>
                    <span className="text-sm font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-text)]">
                      {doc.prev.title}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}

                {doc.next && (
                  <Link
                    href={`/docs/${doc.next.slug}`}
                    className="group flex flex-col items-end gap-1 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-4 text-end motion-stage hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-inset)]"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-text-tertiary)]">
                      Next · {doc.next.section}
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-text)]">
                      {doc.next.title}
                    </span>
                  </Link>
                )}
              </nav>
            )}
          </article>

          <aside className="hidden xl:block">
            <div className="sticky top-[calc(var(--header-height)+1.5rem)] max-h-[calc(100dvh-var(--header-height)-3rem)] overflow-y-auto overscroll-contain pe-2">
              <TocNav headings={doc.headings} />
            </div>
          </aside>
        </div>
      </div>
      <ScrollToTop />
    </>
  );
}
