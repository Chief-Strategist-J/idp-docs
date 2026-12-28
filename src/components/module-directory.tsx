"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  LayoutGrid,
  List,
  Search,
  Wrench,
} from "lucide-react";
import {
  MODULE_DOMAINS,
  type ModuleDomainId,
  type ModuleStatus,
  type PlatformModule,
} from "@/lib/modules";
import { cn } from "@/lib/utils";

export interface EnrichedModule extends PlatformModule {
  artifacts: Array<{ slug: string; label: string }>;
}

interface ModuleDirectoryProps {
  modules: EnrichedModule[];
  compact?: boolean;
}

const STATUS_META: Record<
  ModuleStatus,
  { label: string; className: string; icon: typeof CheckCircle2 }
> = {
  ready: {
    label: "Ready",
    className:
      "border-[var(--color-status-ready-border)] bg-[var(--color-status-ready-bg)] text-[var(--color-status-ready-text)]",
    icon: CheckCircle2,
  },
  partial: {
    label: "In progress",
    className:
      "border-[var(--color-status-partial-border)] bg-[var(--color-status-partial-bg)] text-[var(--color-status-partial-text)]",
    icon: AlertCircle,
  },
  active: {
    label: "Active build",
    className:
      "border-[var(--color-status-active-border)] bg-[var(--color-status-active-bg)] text-[var(--color-status-active-text)]",
    icon: Wrench,
  },
};

const DOMAIN_LABEL = new Map(MODULE_DOMAINS.map((d) => [d.id, d.label]));

export function ModuleDirectory({ modules, compact = false }: ModuleDirectoryProps) {
  const [domain, setDomain] = useState<ModuleDomainId | "all">("all");
  const [statusFilter, setStatusFilter] = useState<ModuleStatus | "all">("all");
  const [view, setView] = useState<"table" | "cards">(compact ? "cards" : "table");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return modules.filter((mod) => {
      if (domain !== "all" && mod.domain !== domain) return false;
      if (statusFilter !== "all" && mod.status !== statusFilter) return false;
      if (!q) return true;
      return (
        mod.name.toLowerCase().includes(q) ||
        mod.summary.toLowerCase().includes(q) ||
        mod.stage.toLowerCase().includes(q) ||
        (DOMAIN_LABEL.get(mod.domain) ?? "").toLowerCase().includes(q)
      );
    });
  }, [modules, domain, statusFilter, query]);

  return (
    <div className="space-y-5">
      {/* Filter & view toolbar */}
      <div className="flex flex-col gap-3 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-3.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => setDomain("all")}
            aria-pressed={domain === "all"}
            className={cn(
              "rounded-md border px-2.5 py-1.5 text-xs font-medium motion-stage",
              domain === "all"
                ? "border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]"
                : "border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
            )}
          >
            All ({modules.length})
          </button>
          {MODULE_DOMAINS.map((d) => {
            const count = modules.filter((m) => m.domain === d.id).length;
            const active = domain === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setDomain(d.id)}
                aria-pressed={active}
                className={cn(
                  "rounded-md border px-2.5 py-1.5 text-xs font-medium motion-stage",
                  active
                    ? "border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]"
                    : "border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
                )}
              >
                {d.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:w-56 sm:flex-none">
            <label htmlFor="capability-filter" className="sr-only">
              Search topics
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--color-text-tertiary)]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              id="capability-filter"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topics…"
              className="h-9 w-full rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] ps-9 pe-3 text-base text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:border-[var(--color-accent-solid)] sm:text-xs"
            />
          </div>

          <label htmlFor="status-filter" className="sr-only">
            Filter by status
          </label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as ModuleStatus | "all")}
            className="h-9 rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-2.5 text-base font-medium text-[var(--color-text-secondary)] focus:border-[var(--color-accent-solid)] sm:text-xs"
          >
            <option value="all">All status</option>
            <option value="ready">Ready</option>
            <option value="partial">In progress</option>
            <option value="active">Active build</option>
          </select>

          <div
            role="group"
            aria-label="View mode"
            className="inline-flex h-9 overflow-hidden rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]"
          >
            <button
              type="button"
              onClick={() => setView("cards")}
              aria-label="Card grid view"
              aria-pressed={view === "cards"}
              className={cn(
                "inline-flex w-9 items-center justify-center motion-stage",
                view === "cards"
                  ? "bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]"
                  : "text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)]"
              )}
            >
              <LayoutGrid className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setView("table")}
              aria-label="Table list view"
              aria-pressed={view === "table"}
              className={cn(
                "inline-flex w-9 items-center justify-center border-s border-[var(--color-border-subtle)] motion-stage",
                view === "table"
                  ? "bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]"
                  : "text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)]"
              )}
            >
              <List className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div role="status" className="sr-only">
        Showing {filtered.length} of {modules.length} topics
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-4 py-12 text-center">
          <p className="text-sm font-medium text-[var(--color-text-primary)]">
            No topics match your current filters
          </p>
          <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
            Try clearing the search or resetting the category and status filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setDomain("all");
              setStatusFilter("all");
              setQuery("");
            }}
            className="mt-4 inline-flex h-8 items-center rounded-md border border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] px-3 text-xs font-medium text-[var(--color-accent-text)] hover:bg-[var(--color-accent-solid)] hover:text-[var(--color-text-on-accent)]"
          >
            Reset filters
          </button>
        </div>
      ) : view === "cards" ? (
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((mod) => {
            const statusInfo = STATUS_META[mod.status];
            const StatusIcon = statusInfo.icon;
            return (
              <Link
                key={mod.id}
                href={`/docs/features/${mod.id}`}
                className="group flex h-full flex-col justify-between gap-4 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-4 motion-stage hover:border-[var(--color-accent-border)] hover:bg-[var(--color-bg-inset)]"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[var(--color-text-tertiary)]">
                      {DOMAIN_LABEL.get(mod.domain)}
                    </span>
                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1 rounded border px-1.5 py-0.5 text-[11px] font-medium",
                        statusInfo.className
                      )}
                    >
                      <StatusIcon className="h-3 w-3 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                      {statusInfo.label}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-text)]">
                    {mod.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    {mod.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--color-border-subtle)] pt-3 text-xs">
                  <span className="font-mono text-[11px] tabular-nums text-[var(--color-text-tertiary)]">
                    {mod.stage}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[var(--color-accent-text)]">
                    Open guide
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 ease-out motion-safe:group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)]">
          <table className="w-full min-w-[640px] border-collapse text-start text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border-strong)] bg-[var(--color-bg-inset)] text-xs font-semibold text-[var(--color-text-primary)]">
                <th className="px-4 py-3 text-start">Topic</th>
                <th className="px-4 py-3 text-start">Category</th>
                <th className="px-4 py-3 text-start">Journey step</th>
                <th className="px-4 py-3 text-start">Status</th>
                <th className="px-4 py-3 text-start">What it does</th>
                <th className="px-4 py-3 text-start">Guide</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-subtle)]">
              {filtered.map((mod) => {
                const statusInfo = STATUS_META[mod.status];
                const StatusIcon = statusInfo.icon;
                const href = `/docs/features/${mod.id}`;
                return (
                  <tr
                    key={mod.id}
                    className="align-top transition-colors hover:bg-[var(--color-bg-inset)]/70"
                  >
                    <td className="px-4 py-3.5 font-medium text-[var(--color-text-primary)]">
                      <Link
                        href={href}
                        className="hover:text-[var(--color-accent-text)] hover:underline underline-offset-4"
                      >
                        {mod.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 text-xs whitespace-nowrap text-[var(--color-text-tertiary)]">
                      {DOMAIN_LABEL.get(mod.domain)}
                    </td>
                    <td className="px-4 py-3.5 text-xs whitespace-nowrap tabular-nums text-[var(--color-text-secondary)]">
                      {mod.stage}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-xs font-medium",
                          statusInfo.className
                        )}
                      >
                        <StatusIcon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} aria-hidden="true" />
                        <span>{statusInfo.label}</span>
                      </span>
                    </td>
                    <td className="max-w-md px-4 py-3.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {mod.summary}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <Link
                        href={href}
                        className="inline-flex items-center gap-1 rounded border border-[var(--color-border-strong)] bg-[var(--color-bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--color-accent-text)] hover:border-[var(--color-accent-solid)] hover:bg-[var(--color-accent-subtle)]"
                      >
                        Open flow
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
