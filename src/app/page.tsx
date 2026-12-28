import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getDocStats, getFeatureDocArtifacts } from "@/lib/docs";
import { PLATFORM_MODULES } from "@/lib/modules";
import { PipelineWireframe } from "@/components/pipeline-wireframe";
import { ModuleDirectory } from "@/components/module-directory";
import { VisualWalkthroughTabs } from "@/components/visual-walkthrough-tabs";
import { BeforeAfterDiagram, TeamRolesDiagram } from "@/components/visual-diagrams";
import { ResumeReading } from "@/components/resume-reading";

export default function HomePage() {
  const stats = getDocStats();
  const enrichedModules = PLATFORM_MODULES.map((mod) => ({
    ...mod,
    artifacts: getFeatureDocArtifacts(mod.id),
  }));

  const highlights = [
    { label: "Platform topics", value: `${PLATFORM_MODULES.length} guided pages` },
    { label: "Release journey", value: "5 clear steps from request to live" },
    { label: "Visual guides", value: `${stats.totalDocs} pages with interactive flow diagrams` },
    { label: "Built for", value: "Leaders, product, ops & new team members" },
  ];

  return (
    <div>
      {/* Dual-panel dark emerald split hero */}
      <section className="border-b border-[var(--color-border-subtle)]">
        <div className="w-full px-3 py-5 sm:px-5 lg:px-6 lg:py-7">
          <div className="frame-corner frame-corner-tl grid overflow-hidden rounded-xl border border-[var(--color-border-frame)] bg-[var(--color-bg-surface)] lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.22fr)]">
            {/* Left panel — plain-language introduction */}
            <div className="flex flex-col justify-between gap-8 border-b border-[var(--color-border-subtle)] p-6 sm:p-8 lg:border-e lg:border-b-0 lg:p-10">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] pb-3 text-xs text-[var(--color-text-secondary)]">
                  <span className="font-medium text-[var(--color-accent-text)]">
                    Internal Developer Platform
                  </span>
                </div>

                <h1 className="max-w-[16ch] text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--color-text-primary)] text-wrap-balance sm:text-5xl lg:text-[3.35rem]">
                  How our software moves safely from idea to live
                </h1>

                <p className="max-w-[54ch] text-base leading-relaxed text-[var(--color-text-secondary)]">
                  A calm, visual handbook explaining every screen, step, and safety rule inside the
                  real Platform Portal — written in plain everyday language.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/docs/guides/introduction"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[var(--color-accent-solid)] px-5 text-sm font-semibold text-[var(--color-text-on-accent)] motion-stage hover:bg-[var(--color-accent-hover)]"
                  >
                    Start reading
                    <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/docs/guides/quick-start"
                    className="inline-flex h-10 items-center justify-center rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg-inset)] px-4 text-sm font-medium text-[var(--color-text-primary)] motion-stage hover:border-[var(--color-accent-border)]"
                  >
                    Quick start walkthrough
                  </Link>
                  <ResumeReading />
                </div>
              </div>

              <dl className="divide-y divide-[var(--color-border-subtle)] border-t border-b border-[var(--color-border-subtle)] text-sm">
                {highlights.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[minmax(0,9.5rem)_minmax(0,1fr)] gap-4 py-2.5"
                  >
                    <dt className="text-[var(--color-text-tertiary)]">{row.label}</dt>
                    <dd className="min-w-0 font-medium tabular-nums text-[var(--color-text-primary)]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Right panel — interactive five-step visual flow */}
            <div className="schematic-grid bg-[var(--color-bg-canvas)] p-6 sm:p-8 lg:p-10">
              <PipelineWireframe />
            </div>
          </div>
        </div>
      </section>

      {/* Sequential reading index — what to read first */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]">
        <div className="w-full px-3 py-9 sm:px-5 lg:px-6 lg:py-11">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                Start here: what to read first
              </h2>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                Follow these six short stops in order for the complete end-to-end story.
              </p>
            </div>
            <Link
              href="/docs/guides/introduction"
              className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
            >
              Begin at step 1
              <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-6">
            {[
              {
                step: "01",
                title: "Introduction",
                time: "2 min",
                note: "What the platform is, who it helps, and what it promises.",
                href: "/docs/guides/introduction",
              },
              {
                step: "02",
                title: "How it fits together",
                time: "3 min",
                note: "Big-picture map of every building block and handoff.",
                href: "/docs/guides/architecture",
              },
              {
                step: "03",
                title: "How a release goes live",
                time: "4 min",
                note: "Five ordered stages from request to steady live care.",
                href: "/docs/guides/deployment-pipeline",
              },
              {
                step: "04",
                title: "Safety, access & trust",
                time: "3 min",
                note: "Permissions, automated safety gates, and activity logs.",
                href: "/docs/guides/security-model",
              },
              {
                step: "05",
                title: "Getting started",
                time: "5 min",
                note: "Real screen-by-screen walkthrough from connect to live.",
                href: "/docs/guides/quick-start",
              },
              {
                step: "06",
                title: "Visual tour & screens",
                time: "3 min",
                note: "All 28 real Platform Portal screens organized by category.",
                href: "/docs/guides/visual-tour",
              },
            ].map((item) => (
              <li key={item.step} className="min-w-0">
                <Link
                  href={item.href}
                  className="group flex h-full flex-col justify-between gap-4 rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] p-4 motion-stage hover:border-[var(--color-accent-solid)] hover:bg-[var(--color-bg-inset)]"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold tabular-nums text-[var(--color-accent-text)]">
                        Step {item.step}
                      </span>
                      <span className="tabular-nums text-[var(--color-text-tertiary)]">
                        {item.time}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-text)]">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      {item.note}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-accent-text)]">
                    Open step
                    <ArrowRight className="h-3 w-3 shrink-0 transition-transform duration-150 ease-out motion-safe:group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Instant plain-English story: why it matters & who uses what */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]">
        <div className="w-full space-y-10 px-3 py-10 sm:px-5 lg:px-6 lg:py-12">
          <div>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                  The short version: before and after
                </h2>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                  How one guided path replaces scattered emails, manual checklists, and guesswork.
                </p>
              </div>
              <Link
                href="/docs/guides/architecture"
                className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
              >
                See how it fits together
                <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
            <div className="[&>figure]:my-0">
              <BeforeAfterDiagram />
            </div>
          </div>

          <div>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                  Pick your starting point by role
                </h2>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                  Jump straight into the guide written for what you care about day to day.
                </p>
              </div>
            </div>
            <div className="[&>figure]:my-0">
              <TeamRolesDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive tabbed visual walkthroughs (eliminates excessive vertical scrolling) */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)]/40">
        <div className="w-full px-3 py-10 sm:px-5 lg:px-6 lg:py-12">
          <VisualWalkthroughTabs />
        </div>
      </section>

      {/* Real Platform Portal screenshots gallery */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]">
        <div className="w-full px-3 py-10 sm:px-5 lg:px-6">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                Inside the real Platform Portal
              </h2>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                Razor-sharp 2× Retina screenshots from the actual portal teams use every day.
              </p>
            </div>
            <Link
              href="/docs/guides/visual-tour"
              className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
            >
              Open full portal tour
              <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Clusters & overview",
                detail: "Main Platform Portal landing view with delivery categories and live tabs.",
                img: "/screenshots/portal-home.png",
                href: "/docs/guides/introduction",
              },
              {
                title: "Deployments console",
                detail: "Step-by-step release screen for source, build mode, and rollout target.",
                img: "/screenshots/portal-deployment-orchestrator.png",
                href: "/docs/features/deployment-orchestrator",
              },
              {
                title: "Source control setup",
                detail: "Connect team project spaces, inspect branches, and monitor checks.",
                img: "/screenshots/step-scm-1-overview.png",
                href: "/docs/features/source-control-integration",
              },
            ].map((shot) => (
              <Link
                key={shot.href}
                href={shot.href}
                className="group flex flex-col overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] motion-stage hover:border-[var(--color-accent-solid)]"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]">
                  <img
                    src={shot.img}
                    alt={`${shot.title} screenshot`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-200 ease-out motion-safe:group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-text)]">
                    {shot.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    {shot.detail}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Category explorer — cards by default on home, switchable to table */}
      <section className="bg-[var(--color-bg-canvas)]">
        <div className="w-full px-3 py-10 sm:px-5 lg:px-6 lg:py-14">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                Browse by category
              </h2>
              <p className="mt-1 max-w-[65ch] text-sm text-[var(--color-text-secondary)]">
                Every topic explained with step-by-step instructions, flow diagrams, and real screens.
              </p>
            </div>
            <Link
              href="/modules"
              className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
            >
              Open full list
              <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
          <ModuleDirectory modules={enrichedModules} compact />
        </div>
      </section>
    </div>
  );
}
