"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ChevronDown,
  Compass,
  Menu,
  Network,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  X,
} from "lucide-react";
import type { NavGroup } from "@/lib/docs";
import { cn } from "@/lib/utils";

interface DocsSidebarProps {
  groups: NavGroup[];
  currentSlug: string;
}

const GROUP_ICONS: Record<string, typeof Compass> = {
  "Start here": Compass,
  "Releasing updates": Rocket,
  "Traffic & connections": Network,
  "Hosting & capacity": Server,
  "Safety & access": ShieldCheck,
  "Health, recovery & cost": Activity,
};

export function DocsSidebar({ groups, currentSlug }: DocsSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [filter, setFilter] = useState("");

  const filteredGroups = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            g.title.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [groups, filter]);

  const navContent = (
    <div className="space-y-5 pb-10">
      <div className="relative">
        <label htmlFor="sidebar-topic-filter" className="sr-only">
          Filter topics in sidebar
        </label>
        <Search
          className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--color-text-tertiary)]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <input
          id="sidebar-topic-filter"
          type="search"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter topics…"
          className="h-8 w-full rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] ps-8 pe-3 text-base text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:border-[var(--color-border-strong)] focus:outline-none sm:text-xs"
        />
      </div>

      {filteredGroups.length === 0 ? (
        <p className="px-1 text-xs text-[var(--color-text-tertiary)]">
          No topics match “{filter}”.
        </p>
      ) : (
        filteredGroups.map((group) => (
          <SidebarGroup
            key={group.title}
            group={group}
            currentSlug={currentSlug}
            forceOpen={Boolean(filter.trim())}
            onNavigate={() => setMobileOpen(false)}
          />
        ))
      )}
    </div>
  );

  return (
    <>
      <div className="mb-2 flex items-center justify-between border-b border-[var(--color-border-subtle)] pb-3 lg:hidden">
        <span className="text-sm font-medium text-[var(--color-text-secondary)]">
          Browse guide
        </span>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          className="inline-flex h-9 items-center gap-2 rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-3 text-sm font-medium text-[var(--color-text-primary)]"
        >
          {mobileOpen ? (
            <X className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          )}
          <span>{mobileOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Documentation navigation"
          className="mb-4 max-h-[60dvh] overflow-y-auto overscroll-contain rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-4 lg:hidden"
        >
          {navContent}
        </nav>
      )}

      <aside className="hidden lg:block">
        <nav
          aria-label="Documentation navigation"
          className="sticky top-[calc(var(--header-height)+1.5rem)] max-h-[calc(100dvh-var(--header-height)-3rem)] overflow-y-auto overscroll-contain pe-4"
        >
          {navContent}
        </nav>
      </aside>
    </>
  );
}

function SidebarGroup({
  group,
  currentSlug,
  forceOpen,
  onNavigate,
}: {
  group: NavGroup;
  currentSlug: string;
  forceOpen: boolean;
  onNavigate: () => void;
}) {
  const activeRef = useRef<HTMLAnchorElement>(null);
  const hasActive = group.items.some((item) => item.slug === currentSlug);
  const isOverview = group.title === "Start here";
  const Icon = GROUP_ICONS[group.title] ?? Compass;

  // Enterprise standard: expand ONLY "Start here" + the group containing the active page.
  const [open, setOpen] = useState(isOverview || hasActive);

  useEffect(() => {
    if (hasActive) {
      setOpen(true);
      requestAnimationFrame(() => {
        activeRef.current?.scrollIntoView({ block: "nearest" });
      });
    }
  }, [hasActive, currentSlug]);

  const isExpanded = forceOpen || open;

  return (
    <div className={isOverview ? "border-b border-[var(--color-border-subtle)] pb-4" : ""}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={isExpanded}
        className="flex w-full items-center justify-between gap-2 py-1 text-start text-xs font-medium text-[var(--color-text-primary)] hover:text-[var(--color-accent-text)]"
      >
        <span className="flex min-w-0 items-center gap-2">
          <Icon
            className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-tertiary)]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span className="truncate">{group.title}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5">
          {!isExpanded && (
            <span className="font-mono text-[11px] tabular-nums text-[var(--color-text-tertiary)]">
              {group.items.length}
            </span>
          )}
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 shrink-0 text-[var(--color-text-tertiary)] motion-stage",
              isExpanded ? "rotate-0" : "-rotate-90"
            )}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </span>
      </button>

      {isExpanded && (
        <ul className="mt-1.5 space-y-0.5 border-s border-[var(--color-border-subtle)] ms-1.5 ps-3">
          {group.items.map((item, idx) => {
            const active = item.slug === currentSlug;
            return (
              <li key={item.slug}>
                <Link
                  ref={active ? activeRef : undefined}
                  href={`/docs/${item.slug}`}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative flex items-baseline gap-2 rounded-md py-1.5 pe-2 ps-2 text-[13px] leading-snug motion-stage",
                    active
                      ? "bg-[var(--color-bg-inset)] font-medium text-[var(--color-accent-text)]"
                      : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-surface)] hover:text-[var(--color-text-primary)]"
                  )}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 bottom-1.5 -left-[13px] w-[2px] rounded-full bg-[var(--color-accent-text)]"
                    />
                  )}
                  {isOverview && (
                    <span className="shrink-0 font-mono text-[10px] tabular-nums text-[var(--color-text-tertiary)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  )}
                  <span className="min-w-0 truncate">{item.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
