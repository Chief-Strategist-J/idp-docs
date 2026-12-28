import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { getDocBySlug, getDocsNav, getFeatureDocArtifacts } from "@/lib/docs";
import { DocsSidebar } from "@/components/docs-sidebar";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { TocNav } from "@/components/toc-nav";
import { ReadingProgress } from "@/components/reading-progress";
import { ScrollToTop } from "@/components/scroll-to-top";
import { GuideTracker } from "@/components/guide-tracker";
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
  const isFeatureDoc = doc.slug.startsWith("features/");
  const featureId = isFeatureDoc ? doc.slug.split("/")[1] : null;
  const siblingArtifacts = featureId ? getFeatureDocArtifacts(featureId) : [];
  const readingMinutes = estimateReadingMinutes(doc.content);

  return (
    <>
      <ReadingProgress />
      <div className="w-full px-3 py-6 sm:px-5 lg:px-6">
        <div className="grid gap-6 lg:grid-cols-[16.5rem_minmax(0,1fr)] xl:grid-cols-[16.5rem_minmax(0,1fr)_14rem]">
          {/* Left navigation sidebar with instant filter */}
          <DocsSidebar groups={navGroups} currentSlug={doc.slug} />

          {/* Main document reading pane */}
          <article className="min-w-0 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)]/55 p-5 sm:p-7 lg:p-9">
            {/* Breadcrumb + metadata rail */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] pb-3.5 text-xs">
              <div className="flex flex-wrap items-center gap-2 text-[var(--color-text-tertiary)]">
                <Link href="/docs/guides/introduction" className="hover:text-[var(--color-text-primary)]">
                  Guide
                </Link>
                <span aria-hidden="true">/</span>
                <span className="rounded border border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] px-2 py-0.5 font-medium text-[var(--color-accent-text)]">
                  {doc.section}
                </span>
              </div>

              <div className="flex items-center gap-4 text-[var(--color-text-tertiary)]">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  {readingMinutes} min read
                </span>
                {doc.updatedAt && <span className="tabular-nums">Updated {doc.updatedAt}</span>}
              </div>
            </div>

            {siblingArtifacts.length > 1 && (
              <nav
                aria-label={`${featureId} documents`}
                className="mb-6 flex flex-wrap gap-1.5"
              >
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

            {/* Prev / Next navigation */}
            {(doc.prev || doc.next) && (
              <nav
                aria-label="Adjacent documentation pages"
                className="mt-12 grid gap-3 border-t border-[var(--color-border-subtle)] pt-6 sm:grid-cols-2"
              >
                {doc.prev ? (
                  <Link
                    href={`/docs/${doc.prev.slug}`}
                    className="group flex flex-col gap-1 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-4 motion-stage hover:border-[var(--color-accent-border)] hover:bg-[var(--color-bg-inset)]"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-text-tertiary)] group-hover:text-[var(--color-accent-text)]">
                      <ArrowLeft className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      Previous
                    </span>
                    <span className="text-sm font-medium text-[var(--color-text-primary)]">
                      {doc.prev.title}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}

                {doc.next && (
                  <Link
                    href={`/docs/${doc.next.slug}`}
                    className="group flex flex-col items-end gap-1 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-4 text-end motion-stage hover:border-[var(--color-accent-border)] hover:bg-[var(--color-bg-inset)]"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-text-tertiary)] group-hover:text-[var(--color-accent-text)]">
                      Next
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-[var(--color-text-primary)]">
                      {doc.next.title}
                    </span>
                  </Link>
                )}
              </nav>
            )}
          </article>

          {/* Right scroll-spy table of contents */}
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
