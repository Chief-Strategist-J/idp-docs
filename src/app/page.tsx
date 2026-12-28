import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Compass,
  Images,
  Network,
  Rocket,
  Server,
  ShieldCheck,
} from "lucide-react";
import { MODULE_DOMAINS, PLATFORM_MODULES } from "@/lib/modules";
import { PipelineWireframe } from "@/components/pipeline-wireframe";
import { ResumeReading } from "@/components/resume-reading";

const DOMAIN_ICONS = {
  releasing: Rocket,
  connections: Network,
  hosting: Server,
  safety: ShieldCheck,
  reliability: Activity,
};

/**
 * Gold-standard 3-band enterprise documentation homepage
 * (Stripe + Supabase + Datadog + Diátaxis intent-router pattern):
 *   Band 1: Calm intent router + prominent CTAs + 3 role/task entry cards
 *   Band 2: Single interactive 5-step journey schematic
 *   Band 3: 5 clean category index cards with direct top links
 */
export default function HomePage() {
  return (
    <div>
      {/* Band 1 — Calm, authoritative intent router */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]">
        <div className="w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-3xl space-y-5">
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.032em] text-[var(--color-text-primary)] text-wrap-balance sm:text-5xl lg:text-[3.25rem]">
              Internal Developer Platform documentation
            </h1>
            <p className="max-w-[58ch] text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-[1.0625rem]">
              Clear visual guides explaining how teams connect work, pass safety checks, launch
              updates, and keep live services steady — written for both leaders and operators.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/docs/guides/introduction"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[var(--color-accent-plate-border)] bg-[var(--color-accent-solid)] px-5 text-sm font-medium text-[var(--color-text-on-accent)] motion-stage hover:bg-[var(--color-accent-hover)]"
              >
                Start with the overview
                <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
              </Link>
              <Link
                href="/docs/guides/quick-start"
                className="inline-flex h-10 items-center justify-center rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] px-4 text-sm font-medium text-[var(--color-text-primary)] motion-stage hover:bg-[var(--color-bg-inset)]"
              >
                Quick start walkthrough
              </Link>
              <ResumeReading />
            </div>
          </div>

          {/* 3 Diátaxis-inspired intent cards (one job each, zero clutter) */}
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Executive overview",
                description:
                  "Understand the full picture in minutes: what the platform solves, how risk is reduced, and how costs stay visible.",
                href: "/docs/guides/introduction",
                cta: "Read overview",
                icon: Compass,
              },
              {
                title: "Step-by-step walkthrough",
                description:
                  "Follow real Platform Portal screens from connecting a project space through automated checks and live rollout.",
                href: "/docs/guides/quick-start",
                cta: "Open walkthrough",
                icon: Rocket,
              },
              {
                title: "Visual portal tour",
                description:
                  "Browse all 60 verified, razor-sharp screenshots organized by task — connect, launch, secure, and monitor.",
                href: "/docs/guides/visual-tour",
                cta: "Browse screenshots",
                icon: Images,
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex flex-col justify-between gap-5 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5 motion-stage hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-inset)]"
                >
                  <div className="space-y-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] text-[var(--color-text-secondary)] group-hover:border-[var(--color-accent-border)] group-hover:text-[var(--color-accent-text)]">
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <h2 className="text-base font-medium tracking-[-0.015em] text-[var(--color-text-primary)]">
                      {card.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {card.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent-text)]">
                    {card.cta}
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 ease-out motion-safe:group-hover:translate-x-0.5"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 2 — Single interactive 5-step release map */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-void)]/60">
        <div className="w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.022em] text-[var(--color-text-primary)]">
                How every release flows end to end
              </h2>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                Select any layer to inspect its responsibility, promise, and linked documentation.
              </p>
            </div>
            <Link
              href="/docs/guides/deployment-pipeline"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
            >
              Read full release guide
              <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5 sm:p-7 lg:p-8">
            <PipelineWireframe />
          </div>
        </div>
      </section>

      {/* Band 3 — 5-category Datadog/Stripe-style index */}
      <section className="bg-[var(--color-bg-canvas)]">
        <div className="w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.022em] text-[var(--color-text-primary)]">
                Browse by category
              </h2>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                All {PLATFORM_MODULES.length} platform capabilities organized by everyday outcome.
              </p>
            </div>
            <Link
              href="/modules"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
            >
              Open searchable matrix
              <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {MODULE_DOMAINS.map((domain) => {
              const Icon = DOMAIN_ICONS[domain.id];
              const items = PLATFORM_MODULES.filter((m) => m.domain === domain.id);
              const preview = items.slice(0, 4);

              return (
                <div
                  key={domain.id}
                  className="flex flex-col justify-between gap-5 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-primary)]">
                        <Icon
                          className="h-4 w-4 shrink-0 text-[var(--color-text-tertiary)]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        {domain.label}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[var(--color-text-tertiary)]">
                        {items.length}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      {domain.description}
                    </p>

                    <ul className="space-y-1.5 border-t border-[var(--color-border-subtle)] pt-3 text-sm">
                      {preview.map((mod) => (
                        <li key={mod.id}>
                          <Link
                            href={`/docs/features/${mod.id}`}
                            className="inline-flex items-center gap-1.5 text-[var(--color-text-body)] hover:text-[var(--color-accent-text)]"
                          >
                            <span>{mod.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {items.length > preview.length ? (
                    <Link
                      href="/modules"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
                    >
                      View all {items.length} topics
                      <ArrowRight className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
                    </Link>
                  ) : (
                    <Link
                      href={`/docs/features/${items[0].id}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
                    >
                      Explore category
                      <ArrowRight className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
