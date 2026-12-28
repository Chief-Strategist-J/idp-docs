"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const ORDERED_GUIDES = [
  { slug: "guides/introduction", label: "Intro" },
  { slug: "guides/architecture", label: "Big picture" },
  { slug: "guides/deployment-pipeline", label: "Release flow" },
  { slug: "guides/security-model", label: "Safety" },
  { slug: "guides/quick-start", label: "Get started" },
  { slug: "guides/visual-tour", label: "Visual tour" },
];

const COMPLETED_KEY = "idp-docs-completed-guides";
const LAST_READ_KEY = "idp-docs-last-read";

export function GuideTracker({ slug, title }: { slug: string; title: string }) {
  const [completed, setCompleted] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = JSON.parse(localStorage.getItem(COMPLETED_KEY) || "[]") as string[];
      if (Array.isArray(saved)) setCompleted(saved);
      localStorage.setItem(LAST_READ_KEY, JSON.stringify({ slug, title }));
    } catch {
      // ignore storage errors
    }
  }, [slug, title]);

  const guideIndex = ORDERED_GUIDES.findIndex((g) => g.slug === slug);
  const isDone = completed.includes(slug);

  function toggleComplete() {
    setCompleted((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      try {
        localStorage.setItem(COMPLETED_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  if (guideIndex === -1) return null;

  return (
    <div className="mb-6 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)]/70 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="me-1.5 font-mono text-[11px] font-semibold tabular-nums text-[var(--color-accent-text)]">
            Step {guideIndex + 1} of {ORDERED_GUIDES.length}
          </span>
          {ORDERED_GUIDES.map((step, i) => {
            const current = i === guideIndex;
            const done = mounted && completed.includes(step.slug);
            return (
              <Link
                key={step.slug}
                href={`/docs/${step.slug}`}
                className={cn(
                  "inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-medium transition-colors duration-150",
                  current
                    ? "border-[var(--color-accent-solid)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]"
                    : done
                      ? "border-[var(--color-status-ready-border)] bg-[var(--color-status-ready-bg)] text-[var(--color-status-ready-text)]"
                      : "border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] text-[var(--color-text-tertiary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
                )}
              >
                {done && !current && <Check className="h-3 w-3 shrink-0" strokeWidth={2.5} aria-hidden="true" />}
                <span>{step.label}</span>
              </Link>
            );
          })}
        </div>

        <button
          type="button"
          onClick={toggleComplete}
          aria-pressed={isDone}
          className={cn(
            "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors duration-150",
            isDone
              ? "border-[var(--color-status-ready-border)] bg-[var(--color-status-ready-bg)] text-[var(--color-status-ready-text)]"
              : "border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent-border)] hover:text-[var(--color-text-primary)]"
          )}
        >
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} aria-hidden="true" />
          <span>{isDone ? "Completed" : "Mark as read"}</span>
        </button>
      </div>
    </div>
  );
}
