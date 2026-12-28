import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-4 px-4 py-7 text-sm text-[var(--color-text-secondary)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="min-w-0">
          <p className="font-medium text-[var(--color-text-primary)]">
            Internal Developer Platform
          </p>
          <p className="text-xs text-[var(--color-text-tertiary)]">
            Visual, plain-language handbook for teams, leaders, and operators.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-xs">
          <Link href="/docs/guides/architecture" className="hover:text-[var(--color-accent-text)]">
            How it fits together
          </Link>
          <Link href="/docs/guides/deployment-pipeline" className="hover:text-[var(--color-accent-text)]">
            Release flow
          </Link>
          <Link href="/docs/guides/security-model" className="hover:text-[var(--color-accent-text)]">
            Safety &amp; trust
          </Link>
          <Link href="/modules" className="hover:text-[var(--color-accent-text)]">
            All capabilities
          </Link>
        </div>
      </div>
    </footer>
  );
}
