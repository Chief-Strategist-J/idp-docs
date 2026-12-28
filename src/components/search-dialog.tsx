"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { FileText, Search, X } from "lucide-react";
import type { SearchEntry } from "@/lib/docs";

interface SearchDialogProps {
  entries: SearchEntry[];
}

export function SearchDialog({ entries }: SearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 12);
    const tokens = q.split(/\s+/).filter(Boolean);
    return entries
      .filter((entry) => {
        const hay = `${entry.title} ${entry.section} ${entry.slug} ${entry.excerpt}`.toLowerCase();
        return tokens.every((t) => hay.includes(t));
      })
      .slice(0, 20);
  }, [entries, query]);

  function openDialog() {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setOpen(true);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }

  function closeDialog() {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setOpen(false);
    setQuery("");
  }

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) {
          closeDialog();
        } else {
          openDialog();
        }
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-label="Search documentation"
        className="inline-flex h-9 items-center gap-2 rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-3 text-sm text-[var(--color-text-secondary)] motion-stage hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
      >
        <Search className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        <span className="hidden sm:inline">Search docs</span>
        <kbd className="hidden rounded border border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--color-text-tertiary)] md:inline-block">
          Ctrl K
        </kbd>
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
        aria-label="Search documentation"
        className="m-auto w-[min(92vw,42rem)] rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] p-0 text-[var(--color-text-primary)] shadow-[var(--shadow-overlay)] backdrop:bg-black/45"
      >
        <div className="flex items-center gap-3 border-b border-[var(--color-border-subtle)] px-4 py-3">
          <Search
            className="h-4 w-4 shrink-0 text-[var(--color-text-tertiary)]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <label htmlFor="idp-doc-search" className="sr-only">
            Filter documentation pages
          </label>
          <input
            ref={inputRef}
            id="idp-doc-search"
            name="q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules, runbooks, ADRs, failure cases…"
            className="w-full min-w-0 bg-transparent text-base text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:outline-none sm:text-sm"
          />
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close search"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-inset)] hover:text-[var(--color-text-primary)]"
          >
            <X className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Stable polite live region rendered before updates */}
        <div role="status" className="sr-only">
          {open ? `${results.length} matching documentation pages` : ""}
        </div>

        <div className="max-h-[min(60vh,26rem)] overflow-y-auto overscroll-contain p-2">
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <p className="text-sm font-medium text-[var(--color-text-primary)]">
                No pages match “{query}”
              </p>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                Try a module name like deployment-orchestrator, mesh, or secrets.
              </p>
            </div>
          ) : (
            <ul className="space-y-0.5">
              {results.map((entry) => (
                <li key={entry.slug}>
                  <Link
                    href={`/docs/${entry.slug}`}
                    onClick={closeDialog}
                    className="flex items-start gap-3 rounded-md px-3 py-2.5 hover:bg-[var(--color-bg-inset)] focus-visible:bg-[var(--color-bg-inset)]"
                  >
                    <FileText
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-text-tertiary)]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-medium text-[var(--color-text-primary)]">
                          {entry.title}
                        </span>
                        <span className="text-xs text-[var(--color-text-tertiary)]">
                          {entry.section}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[var(--color-text-secondary)]">
                        {entry.excerpt}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] px-4 py-2 text-xs text-[var(--color-text-tertiary)]">
          <span>
            <span className="tabular-nums">{entries.length}</span> indexed documents
          </span>
          <span>Press Esc to close</span>
        </div>
      </dialog>
    </>
  );
}
