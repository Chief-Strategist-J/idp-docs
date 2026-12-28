"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Search, Wrench } from "lucide-react";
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

export function ModuleDirectory({ modules, compact = false }: ModuleDirectoryProps) {
  const [domain, setDomain] = useState<ModuleDomainId | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return modules.filter((mod) => {
      if (domain !== "all" && mod.domain !== domain) return false;
      if (!q) return true;
      return (
        mod.name.toLowerCase().includes(q) ||
        mod.summary.toLowerCase().includes(q) ||
        mod.stage.toLowerCase().includes(q)
      );
    });
  }, [modules, domain, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 border-b border-[var(--color-border-subtle)] pb-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by area">
          <button
            type="button"
            onClick={() => setDomain("all")}
            aria-pressed={domain === "all"}
            className={cn(
              "rounded-md border px-2.5 py-1.5 text-xs font-medium motion-stage",
              domain === "all"
                ? "border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]"
                : "border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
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
                    : "border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
                )}
              >
                {d.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <label htmlFor="capability-filter" className="sr-only">
            Search capabilities
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-text-tertiary)]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <input
            id="capability-filter"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a capability…"
            className="h-9 w-full rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] ps-9 pe-3 text-base text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:border-[var(--color-accent-solid)] sm:text-sm"
          />
        </div>
      </div>

      <div role="status" className="sr-only">
        Showing {filtered.length} of {modules.length} platform capabilities
      </div>

      <div className="overflow-x-auto rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)]">
        <table className="w-full min-w-[640px] border-collapse text-start text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border-strong)] bg-[var(--color-bg-inset)] text-xs font-semibold text-[var(--color-text-primary)]">
              <th className="px-4 py-3 text-start">Capability</th>
              <th className="px-4 py-3 text-start">Journey step</th>
              <th className="px-4 py-3 text-start">Status</th>
              <th className="px-4 py-3 text-start">What it does</th>
              <th className="px-4 py-3 text-start">Guide</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border-subtle)]">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center text-sm text-[var(--color-text-secondary)]"
                >
                  No capabilities match “{query}”. Clear the search to see all 27.
                </td>
              </tr>
            ) : (
              filtered.map((mod) => {
                const statusInfo = STATUS_META[mod.status];
                const StatusIcon = statusInfo.icon;
                const href = `/docs/features/${mod.id}`;

                return (
                  <tr
                    key={mod.id}
                    className="align-top hover:bg-[var(--color-bg-inset)]/70"
                  >
                    <td className="px-4 py-3.5 font-medium text-[var(--color-text-primary)]">
                      <Link
                        href={href}
                        className="hover:text-[var(--color-accent-text)] hover:underline underline-offset-4"
                      >
                        {mod.name}
                      </Link>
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
                        className="inline-flex items-center rounded border border-[var(--color-border-strong)] bg-[var(--color-bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--color-accent-text)] hover:border-[var(--color-accent-solid)] hover:bg-[var(--color-accent-subtle)]"
                      >
                        {compact ? "Open flow" : "Read guide"}
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
