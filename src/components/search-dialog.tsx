"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CornerDownLeft, FileText, Search, X } from "lucide-react";
import type { SearchEntry } from "@/lib/docs";
import { cn } from "@/lib/utils";

interface SearchDialogProps {
  entries: SearchEntry[];
}

export function SearchDialog({ entries }: SearchDialogProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Surface the ordered Start here guides first when search opens empty.
      const guides = entries.filter((e) => e.slug.startsWith("guides/"));
      const rest = entries.filter((e) => !e.slug.startsWith("guides/")).slice(0, 6);
      return [...guides, ...rest].slice(0, 12);
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    return entries
      .filter((entry) => {
        const hay = `${entry.title} ${entry.section} ${entry.slug} ${entry.excerpt}`.toLowerCase();
        return tokens.every((t) => hay.includes(t));
      })
      .slice(0, 20);
  }, [entries, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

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
    if (dialog?.open) dialog.close();
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      const picked = results[activeIndex];
      if (picked) {
        e.preventDefault();
        closeDialog();
        router.push(`/docs/${picked.slug}`);
      }
    }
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
      } else if (e.key === "/" && !dialogRef.current?.open) {
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName?.toLowerCase();
        if (tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable) {
          return;
        }
        e.preventDefault();
        openDialog();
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
        aria-label="Search handbook"
        className="inline-flex h-9 items-center gap-2 rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-3 text-sm text-[var(--color-text-secondary)] motion-stage hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
      >
        <Search className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden rounded border border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--color-text-tertiary)] md:inline-block">
          Ctrl K
        </kbd>
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => {
          setOpen(false);
          setQuery("");
          setActiveIndex(0);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeDialog();
        }}
        aria-label="Search handbook"
        className="m-auto w-[min(94vw,44rem)] overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] p-0 text-[var(--color-text-primary)] shadow-[var(--shadow-overlay)] backdrop:bg-black/65 backdrop:backdrop-blur-xs"
      >
        <div className="flex items-center gap-3 border-b border-[var(--color-border-subtle)] px-4 py-3.5">
          <Search
            className="h-4 w-4 shrink-0 text-[var(--color-accent-text)]"
            strokeWidth={1.85}
            aria-hidden="true"
          />
          <label htmlFor="idp-doc-search" className="sr-only">
            Search guides and topics
          </label>
          <input
            ref={inputRef}
            id="idp-doc-search"
            name="q"
            type="search"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Search guides, topics, steps, or questions…"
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

        <div role="status" className="sr-only">
          {open ? `${results.length} matching pages` : ""}
        </div>

        <div className="max-h-[min(60vh,28rem)] overflow-y-auto overscroll-contain p-2">
          {!query.trim() && (
            <p className="px-3 pt-1.5 pb-1 text-[11px] font-medium text-[var(--color-text-tertiary)]">
              Recommended starting points
            </p>
          )}

          {results.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <p className="text-sm font-medium text-[var(--color-text-primary)]">
                No pages match “{query}”
              </p>
              <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                Try searching for source control, deployment, permissions, or secrets.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {[
                  { label: "Introduction", href: "/docs/guides/introduction" },
                  { label: "Getting started", href: "/docs/guides/quick-start" },
                  { label: "Visual tour", href: "/docs/guides/visual-tour" },
                ].map((quick) => (
                  <Link
                    key={quick.href}
                    href={quick.href}
                    onClick={closeDialog}
                    className="rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-accent-text)] hover:border-[var(--color-accent-solid)] hover:bg-[var(--color-accent-subtle)]"
                  >
                    {quick.label}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <ul className="space-y-0.5" role="listbox" aria-label="Search results">
              {results.map((entry, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={entry.slug} role="option" aria-selected={isActive}>
                    <Link
                      href={`/docs/${entry.slug}`}
                      onClick={closeDialog}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={cn(
                        "flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors duration-100",
                        isActive
                          ? "bg-[var(--color-accent-subtle)]"
                          : "hover:bg-[var(--color-bg-inset)]"
                      )}
                    >
                      <FileText
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          isActive
                            ? "text-[var(--color-accent-text)]"
                            : "text-[var(--color-text-tertiary)]"
                        )}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span
                            className={cn(
                              "text-sm font-medium",
                              isActive
                                ? "text-[var(--color-accent-text)]"
                                : "text-[var(--color-text-primary)]"
                            )}
                          >
                            {entry.title}
                          </span>
                          <span className="text-[11px] text-[var(--color-text-tertiary)]">
                            {entry.section}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[var(--color-text-secondary)]">
                          {entry.excerpt}
                        </p>
                      </div>
                      {isActive && (
                        <CornerDownLeft
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--color-accent-text)]"
                          strokeWidth={1.85}
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-4 py-2 text-[11px] text-[var(--color-text-tertiary)]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] px-1 py-0.5 font-mono">↑</kbd>
              <kbd className="rounded border border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] px-1 py-0.5 font-mono">↓</kbd>
              navigate
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] px-1 py-0.5 font-mono">Enter</kbd>
              open
            </span>
            <span className="hidden items-center gap-1 sm:inline-flex">
              <kbd className="rounded border border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] px-1 py-0.5 font-mono">/</kbd>
              search
            </span>
          </div>
          <span>
            <span className="tabular-nums">{entries.length}</span> pages · Esc to close
          </span>
        </div>
      </dialog>
    </>
  );
}
