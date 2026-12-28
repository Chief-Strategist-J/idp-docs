"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  text: string;
  label?: string;
}

export function CopyButton({ text, label = "Copy command" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard denied — ignore silently
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied to clipboard" : label}
      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-2.5 text-xs font-medium text-[var(--color-text-secondary)] motion-stage hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 shrink-0 text-[var(--color-status-verified-text)]" strokeWidth={2} aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
      <span role="status" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </button>
  );
}
