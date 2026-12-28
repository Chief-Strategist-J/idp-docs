"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Leaf, Menu, X } from "lucide-react";
import type { SearchEntry } from "@/lib/docs";
import { GlossaryPanel } from "./glossary-panel";
import { SearchDialog } from "./search-dialog";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Overview" },
  { href: "/docs/guides/deployment-pipeline", label: "Release flow" },
  { href: "/docs/guides/visual-tour", label: "Visual tour" },
  { href: "/modules", label: "Categories" },
  { href: "/docs/guides/introduction", label: "Guide" },
];

export function SiteHeader({ searchEntries }: { searchEntries: SearchEntry[] }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-[var(--header-height)] w-full border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]/95 backdrop-blur">
      <div className="flex h-full w-full items-center justify-between gap-4 px-4 sm:px-5 lg:px-6">
        <div className="flex min-w-0 items-center gap-6">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 text-[var(--color-text-primary)]"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]">
              <Leaf className="h-4 w-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold tracking-tight whitespace-nowrap">
              Platform Guide
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : link.href === "/docs/guides/introduction"
                    ? pathname.startsWith("/docs") &&
                      pathname !== "/docs/guides/deployment-pipeline" &&
                      pathname !== "/docs/guides/visual-tour"
                    : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap motion-stage",
                    active
                      ? "bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]"
                      : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-inset)] hover:text-[var(--color-text-primary)]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <GlossaryPanel />
          <SearchDialog entries={searchEntries} />
          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-4 py-3 md:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-bg-inset)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
