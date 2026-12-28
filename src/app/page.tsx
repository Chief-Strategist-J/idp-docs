import Link from "next/link";
import { getDocStats, getFeatureDocArtifacts } from "@/lib/docs";
import { PLATFORM_MODULES } from "@/lib/modules";
import { PipelineWireframe } from "@/components/pipeline-wireframe";
import { ModuleDirectory } from "@/components/module-directory";
import {
  OperationsHealthDiagram,
  PlatformOverviewDiagram,
  SafetyCheckpointsDiagram,
} from "@/components/visual-diagrams";

export default function HomePage() {
  const stats = getDocStats();
  const enrichedModules = PLATFORM_MODULES.map((mod) => ({
    ...mod,
    artifacts: getFeatureDocArtifacts(mod.id),
  }));

  const highlights = [
    { label: "Total capabilities", value: `${PLATFORM_MODULES.length} building blocks` },
    { label: "Release journey", value: "5 guided steps from request to live" },
    { label: "Visual guides", value: `${stats.totalDocs} pages with interactive flow diagrams` },
    { label: "Audience", value: "Written for leaders, product, ops & new hires" },
  ];

  return (
    <div>
      {/* Dual-panel dark emerald split hero */}
      <section className="border-b border-[var(--color-border-subtle)]">
        <div className="w-full px-3 py-5 sm:px-5 lg:px-6 lg:py-7">
          <div className="frame-corner frame-corner-tl grid overflow-hidden rounded-md border border-[var(--color-border-frame)] bg-[var(--color-bg-surface)] lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.25fr)]">
            {/* Left panel — plain-language introduction */}
            <div className="flex flex-col justify-between gap-8 border-b border-[var(--color-border-subtle)] p-6 sm:p-8 lg:border-e lg:border-b-0 lg:p-10">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] pb-3 text-xs text-[var(--color-text-tertiary)]">
                  <span className="font-medium text-[var(--color-accent-text)]">
                    Internal Developer Platform
                  </span>
                  <span>Plain-language visual handbook</span>
                </div>

                <h1 className="max-w-[18ch] text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-text-primary)] text-wrap-balance sm:text-4xl lg:text-[2.65rem]">
                  How our software moves safely from idea to live
                </h1>

                <p className="max-w-[54ch] text-base leading-relaxed text-[var(--color-text-secondary)]">
                  A clear, visual handbook explaining what the platform does, how releases stay safe,
                  and how every capability fits together — using clean HTML diagrams with zero code
                  jargon.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/docs/guides/introduction"
                    className="inline-flex h-10 items-center justify-center rounded-md bg-[var(--color-accent-solid)] px-5 text-sm font-semibold text-[var(--color-text-on-accent)] motion-stage hover:bg-[var(--color-accent-hover)]"
                  >
                    Start reading
                  </Link>
                  <Link
                    href="/docs/guides/deployment-pipeline"
                    className="inline-flex h-10 items-center justify-center rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg-inset)] px-4 text-sm font-medium text-[var(--color-text-primary)] motion-stage hover:border-[var(--color-accent-border)]"
                  >
                    See release flow
                  </Link>
                </div>
              </div>

              <dl className="divide-y divide-[var(--color-border-subtle)] border-t border-b border-[var(--color-border-subtle)] text-sm">
                {highlights.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[minmax(0,10.5rem)_minmax(0,1fr)] gap-4 py-2.5"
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
        <div className="w-full px-3 py-8 sm:px-5 lg:px-6 lg:py-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                Start here: what to read first
              </h2>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                New to the platform? Follow these five stops in order to understand the full picture.
              </p>
            </div>
            <Link
              href="/docs/guides/introduction"
              className="text-sm font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
            >
              Begin at step 1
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
                note: "Big-picture map of every building block and how they connect.",
                href: "/docs/guides/architecture",
              },
              {
                step: "03",
                title: "How a release goes live",
                time: "4 min",
                note: "Step-by-step flow from update request to steady live service.",
                href: "/docs/guides/deployment-pipeline",
              },
              {
                step: "04",
                title: "Safety, access & trust",
                time: "3 min",
                note: "Permissions, automated safety gates, and activity logging.",
                href: "/docs/guides/security-model",
              },
              {
                step: "05",
                title: "Getting started",
                time: "5 min",
                note: "Practice your first release safely before going live.",
                href: "/docs/guides/quick-start",
              },
              {
                step: "06",
                title: "Visual tour & screens",
                time: "3 min",
                note: "Real page screenshots plus the full end-to-end journey.",
                href: "/docs/guides/visual-tour",
              },
            ].map((item) => (
              <li key={item.step} className="min-w-0">
                <Link
                  href={item.href}
                  className="flex h-full flex-col justify-between gap-4 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)] p-4 motion-stage hover:border-[var(--color-accent-solid)] hover:bg-[var(--color-bg-inset)]"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="font-semibold text-[var(--color-accent-text)]">
                        Step {item.step}
                      </span>
                      <span className="tabular-nums text-[var(--color-text-tertiary)]">
                        {item.time}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      {item.note}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[var(--color-accent-text)]">
                    Open step
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Visual architecture walkthrough using native HTML/SVG diagrams */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]">
        <div className="w-full space-y-10 px-3 py-10 sm:px-5 lg:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                Visual walkthroughs
              </h2>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                Three core diagrams showing how updates move safely and stay healthy every day.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
                  1. From team idea to live service
                </h3>
                <Link
                  href="/docs/guides/introduction"
                  className="text-xs font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
                >
                  Open introduction guide
                </Link>
              </div>
              <PlatformOverviewDiagram />
            </div>

            <div>
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
                  2. Safety, access, and approval checkpoints
                </h3>
                <Link
                  href="/docs/guides/security-model"
                  className="text-xs font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
                >
                  Open safety &amp; trust guide
                </Link>
              </div>
              <SafetyCheckpointsDiagram />
            </div>

            <div>
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
                  3. Continuous health &amp; steady operations
                </h3>
                <Link
                  href="/docs/guides/deployment-pipeline"
                  className="text-xs font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
                >
                  Open release flow guide
                </Link>
              </div>
              <OperationsHealthDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* Real screenshots gallery — visible straight on the landing page */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)]/50">
        <div className="w-full px-3 py-10 sm:px-5 lg:px-6">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                Inside the real Platform Portal
              </h2>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                Actual screenshots of the Platform Portal teams use every day — no mockups.
              </p>
            </div>
            <Link
              href="/docs/guides/visual-tour"
              className="text-sm font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
            >
              Open full portal tour (all 28 screens)
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Clusters & overview",
                detail: "Main Platform Portal landing view showing delivery categories and status.",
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
                title: "Policies & safety rules",
                detail: "Automated rules screen guarding releases before anything goes live.",
                img: "/screenshots/portal-policy-as-code.png",
                href: "/docs/features/policy-as-code",
              },
            ].map((shot) => (
              <Link
                key={shot.href}
                href={shot.href}
                className="group flex flex-col overflow-hidden rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-canvas)] motion-stage hover:border-[var(--color-accent-solid)]"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-[var(--color-border-subtle)]">
                  <img
                    src={shot.img}
                    alt={`${shot.title} screenshot`}
                    className="h-full w-full object-cover object-top motion-stage group-hover:scale-[1.02]"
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

      {/* Capability explorer */}
      <section className="bg-[var(--color-bg-canvas)]">
        <div className="w-full px-3 py-10 sm:px-5 lg:px-6 lg:py-12">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                Explore every capability
              </h2>
              <p className="mt-1 max-w-[65ch] text-sm text-[var(--color-text-secondary)]">
                All 27 platform capabilities explained in plain English, each with its own step-by-step
                visual flow diagram.
              </p>
            </div>
            <Link
              href="/modules"
              className="text-sm font-medium text-[var(--color-accent-text)] hover:underline underline-offset-4"
            >
              Open full list
            </Link>
          </div>
          <ModuleDirectory modules={enrichedModules} compact />
        </div>
      </section>
    </div>
  );
}
