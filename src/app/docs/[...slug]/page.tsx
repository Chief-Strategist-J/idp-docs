import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getDocBySlug, getDocsNav, getFeatureDocArtifacts } from "@/lib/docs";
import { DocsSidebar } from "@/components/docs-sidebar";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { cn } from "@/lib/utils";

interface DocPageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: DocPageProps) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) return { title: "Document not found" };
  return {
    title: doc.title,
    description: `Documentation from ${doc.sourceLabel}`,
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

  return (
    <div className="mx-auto max-w-[90rem] px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[16.5rem_minmax(0,1fr)] xl:grid-cols-[16.5rem_minmax(0,1fr)_14.5rem]">
        {/* Left navigation sidebar */}
        <DocsSidebar groups={navGroups} currentSlug={doc.slug} />

        {/* Main document reading pane */}
        <article className="min-w-0">
          {/* Breadcrumb + source metadata rail */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] pb-3 text-xs text-[var(--color-text-tertiary)]">
            <div className="flex flex-wrap items-center gap-2">
              <Link href="/docs/guides/introduction" className="hover:text-[var(--color-text-primary)]">
                Docs
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[var(--color-text-secondary)]">{doc.section}</span>
            </div>

            <div className="flex items-center gap-3">
              {doc.updatedAt && <span className="tabular-nums">Updated {doc.updatedAt}</span>}
            </div>
          </div>

          {/* Sibling artifact tabs when viewing a feature module */}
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
                  className="flex flex-col gap-1 rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-4 hover:border-[var(--color-border-strong)]"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-text-tertiary)]">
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
                  className="flex flex-col items-end gap-1 rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-4 text-end hover:border-[var(--color-border-strong)]"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-text-tertiary)]">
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

        {/* Right table-of-contents rail */}
        <aside className="hidden xl:block">
          <div className="sticky top-[calc(var(--header-height)+1.5rem)] max-h-[calc(100dvh-var(--header-height)-3rem)] overflow-y-auto overscroll-contain">
            {doc.headings.length > 0 && (
              <nav aria-label="On this page">
                <p className="mb-3 text-xs font-semibold text-[var(--color-text-primary)]">
                  On this page
                </p>
                <ul className="space-y-1.5 border-s border-[var(--color-border-subtle)] ps-3 text-xs">
                  {doc.headings.map((h) => (
                    <li key={h.id} className={h.level === 3 ? "ps-3" : ""}>
                      <a
                        href={`#${h.id}`}
                        className="block leading-snug text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
