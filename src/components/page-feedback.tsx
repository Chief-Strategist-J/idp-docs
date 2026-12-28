"use client";

import { useState } from "react";
import { Check, ThumbsDown, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";

const REASONS = ["Unclear steps", "Outdated screen", "Missing detail", "Too technical"];

export function PageFeedback({ slug }: { slug: string }) {
  const [choice, setChoice] = useState<"up" | "down" | null>(null);
  const [reason, setReason] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  function selectChoice(next: "up" | "down") {
    setChoice(next);
    if (next === "up") {
      setSubmitted(true);
      try {
        localStorage.setItem(`idp-feedback-${slug}`, JSON.stringify({ vote: "up" }));
      } catch {
        // ignore storage errors
      }
    }
  }

  function submitReason(selected: string) {
    setReason(selected);
    setSubmitted(true);
    try {
      localStorage.setItem(
        `idp-feedback-${slug}`,
        JSON.stringify({ vote: "down", reason: selected })
      );
    } catch {
      // ignore storage errors
    }
  }

  return (
    <div className="mt-12 border-t border-[var(--color-border-subtle)] pt-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          {submitted ? "Thanks for the feedback." : "Was this page helpful?"}
        </p>

        {!submitted ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => selectChoice("up")}
              aria-label="Yes, this page was helpful"
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-md border px-3 text-xs font-medium motion-stage",
                choice === "up"
                  ? "border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]"
                  : "border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
              )}
            >
              <ThumbsUp className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              Yes
            </button>
            <button
              type="button"
              onClick={() => selectChoice("down")}
              aria-label="No, this page needs improvement"
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-md border px-3 text-xs font-medium motion-stage",
                choice === "down"
                  ? "border-[var(--color-border-strong)] bg-[var(--color-bg-inset)] text-[var(--color-text-primary)]"
                  : "border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
              )}
            >
              <ThumbsDown className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              No
            </button>
          </div>
        ) : (
          <span
            role="status"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent-text)]"
          >
            <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            {reason ? `Saved: ${reason}` : "Recorded locally"}
          </span>
        )}
      </div>

      {choice === "down" && !submitted && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs text-[var(--color-text-tertiary)]">What can we improve?</span>
          {REASONS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => submitReason(item)}
              className="rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-2.5 py-1 text-xs text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
