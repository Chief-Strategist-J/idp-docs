"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

interface HeadingAnchorProps {
  id: string;
  label: string;
}

export function HeadingAnchor({ id, label }: HeadingAnchorProps) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      const url = `${window.location.origin}${window.location.pathname}#${id}`;
      await navigator.clipboard.writeText(url);
      window.history.replaceState(null, "", `#${id}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.hash = id;
    }
  }

  return (
    <button
      type="button"
      onClick={copyLink}
      aria-label={copied ? `Link copied for ${label}` : `Copy link to ${label}`}
      className="ms-2 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-transparent text-[var(--color-text-tertiary)] opacity-0 align-middle transition-opacity duration-150 ease-out hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-inset)] hover:text-[var(--color-accent-text)] group-hover:opacity-100 focus-visible:opacity-100"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent-text)]" strokeWidth={2} aria-hidden="true" />
      ) : (
        <Link2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      )}
      <span role="status" className="sr-only">
        {copied ? "Section link copied" : ""}
      </span>
    </button>
  );
}
