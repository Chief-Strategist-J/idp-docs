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
        <div className="mx-auto max-w-[90rem] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="frame-corner frame-corner-tl grid overflow-hidden rounded-md border border-[var(--color-border-frame)] bg-[var(--color-bg-surface)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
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

      {/* Visual architecture walkthrough using native HTML/SVG diagrams */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]">
        <div className="mx-auto max-w-[90rem] space-y-10 px-4 py-12 sm:px-6 lg:px-8">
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

      {/* Capability explorer */}
      <section className="bg-[var(--color-bg-canvas)]">
        <div className="mx-auto max-w-[90rem] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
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
