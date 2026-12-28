"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, GitCompareArrows, ShieldCheck, Users } from "lucide-react";
import {
  BeforeAfterDiagram,
  PlatformOverviewDiagram,
  SafetyCheckpointsDiagram,
  TeamRolesDiagram,
} from "./visual-diagrams";
import { cn } from "@/lib/utils";

const WALKTHROUGHS = [
  {
    id: "overview",
    label: "1. Idea to live",
    subtitle: "Four calm stages from request to ongoing care",
    href: "/docs/guides/introduction",
    cta: "Read introduction guide",
    icon: Compass,
  },
  {
    id: "before-after",
    label: "2. Before vs. After",
    subtitle: "Scattered manual handoffs compared with one guided path",
    href: "/docs/guides/architecture",
    cta: "Read how it fits together",
    icon: GitCompareArrows,
  },
  {
    id: "safety",
    label: "3. Safety checkpoints",
    subtitle: "How permissions, rules, and vault locks stop mistakes early",
    href: "/docs/guides/security-model",
    cta: "Read safety & trust guide",
    icon: ShieldCheck,
  },
  {
    id: "roles",
    label: "4. Who uses what",
    subtitle: "Tailored starting guides for every role on the team",
    href: "/docs/guides/quick-start",
    cta: "Read quick start guide",
    icon: Users,
  },
] as const;

export function VisualWalkthroughTabs() {
  const [activeId, setActiveId] = useState<(typeof WALKTHROUGHS)[number]["id"]>("overview");
  const current = WALKTHROUGHS.find((w) => w.id === activeId) ?? WALKTHROUGHS[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
            Visual walkthroughs
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Switch between the four core views to understand the full platform without endless scrolling.
          </p>
        </div>

        <Link
          href={current.href}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
        >
          {current.cta}
          <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>

      {/* Tab strip */}
      <div
        role="tablist"
        aria-label="Core visual walkthroughs"
        className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4"
      >
        {WALKTHROUGHS.map((tab) => {
          const Icon = tab.icon;
          const active = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(tab.id)}
              className={cn(
                "flex items-start gap-3 rounded-lg border p-4 text-start motion-stage",
                active
                  ? "border-[var(--color-accent-solid)] bg-[var(--color-accent-subtle)]"
                  : "border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-inset)]"
              )}
            >
              <span
                className={cn(
                  "mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border",
                  active
                    ? "border-[var(--color-accent-border)] bg-[var(--color-bg-canvas)] text-[var(--color-accent-text)]"
                    : "border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] text-[var(--color-text-tertiary)]"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p
                  className={cn(
                    "text-sm font-semibold",
                    active ? "text-[var(--color-accent-text)]" : "text-[var(--color-text-primary)]"
                  )}
                >
                  {tab.label}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  {tab.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active visual panel */}
      <div role="tabpanel" aria-label={current.label} className="[&>figure]:my-0">
        {activeId === "overview" && <PlatformOverviewDiagram />}
        {activeId === "before-after" && <BeforeAfterDiagram />}
        {activeId === "safety" && <SafetyCheckpointsDiagram />}
        {activeId === "roles" && <TeamRolesDiagram />}
      </div>
    </div>
  );
}
