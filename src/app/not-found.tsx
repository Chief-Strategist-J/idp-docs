import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start gap-4 px-4 py-20 sm:px-6">
      <p className="font-mono text-xs text-[var(--color-text-tertiary)]">404</p>
      <h1 className="text-2xl font-semibold tracking-tight text-[var(--color-text-primary)]">
        Document not found
      </h1>
      <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
        The requested markdown file does not exist in the repository docs index. It may have been
        renamed or moved.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/docs/guides/introduction"
          className="inline-flex h-9 items-center rounded-md bg-[var(--color-accent-solid)] px-4 text-sm font-medium text-[var(--color-text-on-accent)] hover:bg-[var(--color-accent-hover)]"
        >
          Go to docs introduction
        </Link>
        <Link
          href="/modules"
          className="inline-flex h-9 items-center rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-4 text-sm font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-bg-inset)]"
        >
          Browse module matrix
        </Link>
      </div>
    </div>
  );
}
