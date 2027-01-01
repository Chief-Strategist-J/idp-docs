"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Search, X } from "lucide-react";

interface GlossaryTerm {
  term: string;
  definition: string;
  example: string;
  href: string;
  guideLabel: string;
}

const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: "Workspace",
    definition:
      "The shared project folder where a team stores approved plans and updates before sending them to the platform.",
    example: "Connecting a team workspace lets the portal pick up approved changes automatically.",
    href: "/docs/features/source-control-integration",
    guideLabel: "Project workspace connection",
  },
  {
    term: "Release",
    definition:
      "A single packaged update moving from a team request through automated checks to live customers.",
    example: "Every release follows the same five guided steps so nothing is skipped.",
    href: "/docs/features/deployment-orchestrator",
    guideLabel: "Release coordinator",
  },
  {
    term: "Safety gate",
    definition:
      "An automated checkpoint that verifies permissions, rules, or package health before a change can advance.",
    example: "If a safety gate fails, the update pauses early with a plain-English reason.",
    href: "/docs/features/policy-as-code",
    guideLabel: "Automated safety rules",
  },
  {
    term: "Gradual rollout",
    definition:
      "Opening a new update to a small group of visitors first, watching health, then expanding to everyone.",
    example: "Start with 10% of visitors so any surprise is caught before most people notice.",
    href: "/docs/features/deployment-strategies",
    guideLabel: "Gradual rollout modes",
  },
  {
    term: "Locked vault",
    definition:
      "A protected, encrypted storage box for passwords, access keys, and private configuration details.",
    example: "Teams reference secret names safely instead of pasting passwords into emails.",
    href: "/docs/features/secrets-management",
    guideLabel: "Encrypted vault",
  },
  {
    term: "Automatic rewind",
    definition:
      "Pausing a troubled launch and switching back to the last known healthy version without frantic guesswork.",
    example: "When error rates climb during a rollout, rewind stops further impact quickly.",
    href: "/docs/features/automated-rollback",
    guideLabel: "Automatic safety rewind",
  },
  {
    term: "Traffic routing",
    definition:
      "Directing each visitor's request cleanly to the right running service and version.",
    example: "Traffic routing shifts people smoothly between old and new versions during a launch.",
    href: "/docs/features/routing",
    guideLabel: "Visitor traffic routing",
  },
  {
    term: "Service directory",
    definition:
      "A central list of every live product or service, showing who owns it, its health, and its public address.",
    example: "New hires open the service directory to find the right owner in seconds.",
    href: "/docs/features/service-catalog",
    guideLabel: "Service directory",
  },
  {
    term: "Reliability goal",
    definition:
      "A clear promise for how fast and dependable a service should be for everyday customers.",
    example: "If a service dips below its reliability goal, risky changes pause until it stabilizes.",
    href: "/docs/features/slo-management",
    guideLabel: "Reliability goals",
  },
  {
    term: "Activity log",
    definition:
      "An append-only, tamper-proof timeline recording sensitive actions, approvals, and access changes.",
    example: "Leaders and auditors check the activity log to confirm who approved a launch and when.",
    href: "/docs/features/platform-audit-trail",
    guideLabel: "Tamper-proof activity log",
  },
  {
    term: "Readiness check",
    definition:
      "A quick health test confirming a new version is fully awake and responding before real visitors arrive.",
    example: "Visitor traffic waits until readiness checks return green across every instance.",
    href: "/docs/features/health-checks",
    guideLabel: "Readiness checks",
  },
  {
    term: "Backup & recovery",
    definition:
      "Prepared copies, practice drills, and emergency playbooks that restore service after a major outage.",
    example: "Regular recovery drills ensure teams stay calm if an unexpected cloud issue occurs.",
    href: "/docs/features/disaster-recovery",
    guideLabel: "Backup & continuity",
  },
];

export function GlossaryPanel() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    const tokens = q.split(/\s+/).filter(Boolean);
    return GLOSSARY_TERMS.filter((item) => {
      const hay = `${item.term} ${item.definition} ${item.example} ${item.guideLabel}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
  }, [query]);

  function openDialog() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function closeDialog() {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setOpen(false);
    setQuery("");
  }

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-label="Open plain-English glossary"
        className="inline-flex h-9 items-center gap-2 rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-2.5 text-sm font-medium text-[var(--color-text-secondary)] whitespace-nowrap motion-stage hover:border-[var(--color-accent-border)] hover:text-[var(--color-accent-text)] sm:px-3"
      >
        <BookOpen className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        <span className="hidden lg:inline">Plain-English Glossary</span>
        <span className="hidden sm:inline lg:hidden">Glossary</span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => {
          setOpen(false);
          setQuery("");
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeDialog();
        }}
        aria-labelledby="glossary-dialog-title"
        className="fixed inset-y-3 right-3 left-auto m-0 h-[calc(100dvh-1.5rem)] max-h-[calc(100dvh-1.5rem)] w-[min(calc(100vw-1.5rem),29rem)] overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] p-0 text-[var(--color-text-primary)] shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop:bg-black/65 backdrop:backdrop-blur-xs"
      >
        {open && (
          <div className="flex h-full flex-col">
            {/* Drawer header */}
            <div className="flex items-start justify-between gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-5 py-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]">
                  <BookOpen className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id="glossary-dialog-title"
                    className="text-base font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]"
                  >
                    Plain-English Glossary
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
                    12 everyday terms used throughout the Platform Guide.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeDialog}
                aria-label="Close glossary"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-inset)] hover:text-[var(--color-text-primary)]"
              >
                <X className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            {/* Live search filter */}
            <div className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]/70 px-4 py-3">
              <div className="relative">
                <label htmlFor="glossary-search" className="sr-only">
                  Filter glossary terms
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-accent-text)]"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <input
                  ref={inputRef}
                  id="glossary-search"
                  type="search"
                  autoComplete="off"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter terms (e.g., vault, rollout, log)…"
                  className="h-9 w-full rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] ps-9 pe-3 text-base text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:border-[var(--color-accent-solid)] sm:text-sm"
                />
              </div>
            </div>

            <div role="status" className="sr-only">
              {`${filteredTerms.length} matching glossary terms`}
            </div>

            {/* Scrollable term list */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-4">
              {filteredTerms.length === 0 ? (
                <div className="rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-4 py-8 text-center">
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    No terms match “{query}”
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                    Try searching for release, safety, vault, traffic, or backup.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="mt-4 inline-flex items-center justify-center rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg-inset)] px-3 py-1.5 text-xs font-medium text-[var(--color-accent-text)] hover:border-[var(--color-accent-solid)]"
                  >
                    Show all 12 terms
                  </button>
                </div>
              ) : (
                <dl className="space-y-2.5">
                  {filteredTerms.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]/90 p-3.5"
                    >
                      <dt className="font-display text-sm font-semibold text-[var(--color-accent-text)]">
                        {item.term}
                      </dt>
                      <dd className="mt-1 space-y-2">
                        <p className="text-xs leading-relaxed text-[var(--color-text-primary)]">
                          {item.definition}
                        </p>
                        <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                          <span className="font-medium text-[var(--color-text-tertiary)]">
                            In practice:{" "}
                          </span>
                          {item.example}
                        </p>
                        <Link
                          href={item.href}
                          onClick={closeDialog}
                          className="inline-flex items-center gap-1 pt-0.5 text-[11px] font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
                        >
                          See {item.guideLabel}
                          <ArrowRight className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
                        </Link>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-2 border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-5 py-2.5 text-[11px] text-[var(--color-text-tertiary)]">
              <span className="tabular-nums">
                Showing {filteredTerms.length} of {GLOSSARY_TERMS.length} terms
              </span>
              <span>Esc to close</span>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
