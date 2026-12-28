"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import type { NavGroup } from "@/lib/docs";
import { cn } from "@/lib/utils";

interface DocsSidebarProps {
  groups: NavGroup[];
  currentSlug: string;
}

export function DocsSidebar({ groups, currentSlug }: DocsSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navContent = (
    <div className="space-y-6 pb-8">
      {groups.map((group) => (
        <SidebarGroup
          key={group.title}
          group={group}
          currentSlug={currentSlug}
          onNavigate={() => setMobileOpen(false)}
        />
      ))}
    </div>
  );

  return (
    <>
      {/* Mobile drawer trigger */}
      <div className="mb-4 flex items-center justify-between border-b border-[var(--color-border-subtle)] pb-3 lg:hidden">
        <span className="text-sm font-medium text-[var(--color-text-secondary)]">
          Documentation menu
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
          <span>{mobileOpen ? "Close" : "Browse"}</span>
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Documentation navigation"
          className="mb-6 max-h-[60dvh] overflow-y-auto overscroll-contain rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-4 lg:hidden"
        >
          {navContent}
        </nav>
      )}

      {/* Desktop sticky sidebar */}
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
  onNavigate,
}: {
  group: NavGroup;
  currentSlug: string;
  onNavigate: () => void;
}) {
  const hasActive = group.items.some((item) => {
    if (item.slug === currentSlug) return true;
    // Highlight module overview link when reading sibling docs (adr, diagrams, etc.)
    if (item.slug.startsWith("features/") && currentSlug.startsWith("features/")) {
      return item.slug.split("/")[1] === currentSlug.split("/")[1];
    }
    return false;
  });

  const [open, setOpen] = useState(
    hasActive ||
      group.title === "Start here" ||
      group.title === "Releasing updates" ||
      group.title === "Safety & access"
  );

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 py-1 text-start text-xs font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-accent-text)]"
      >
        <span>{group.title}</span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 shrink-0 text-[var(--color-text-tertiary)] motion-stage",
            open ? "rotate-0" : "-rotate-90"
          )}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul className="mt-1.5 space-y-0.5 border-s border-[var(--color-border-subtle)] ps-3">
          {group.items.map((item, idx) => {
            const isExact = item.slug === currentSlug;
            const isModuleMatch =
              item.slug.startsWith("features/") &&
              currentSlug.startsWith("features/") &&
              item.slug.split("/")[1] === currentSlug.split("/")[1];
            const active = isExact || isModuleMatch;
            const isOrderedGuide = group.title === "Start here";

            return (
              <li key={item.slug}>
                <Link
                  href={`/docs/${item.slug}`}
                  onClick={onNavigate}
                  aria-current={isExact ? "page" : undefined}
                  className={cn(
                    "flex items-baseline justify-between gap-2 rounded py-1.5 pe-2 ps-2 text-sm motion-stage",
                    active
                      ? "bg-[var(--color-accent-subtle)] font-medium text-[var(--color-accent-text)]"
                      : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-inset)] hover:text-[var(--color-text-primary)]"
                  )}
                >
                  <span className="flex min-w-0 items-baseline gap-2">
                    {isOrderedGuide && (
                      <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--color-accent-text)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    )}
                    <span className="min-w-0 truncate">{item.title}</span>
                  </span>
                  {item.subtitle && (
                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--color-text-tertiary)]">
                      {item.subtitle.replace(" docs", "")}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
