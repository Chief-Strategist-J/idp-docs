import { getDocStats, getFeatureDocArtifacts } from "@/lib/docs";
import { PLATFORM_MODULES } from "@/lib/modules";
import { ModuleDirectory } from "@/components/module-directory";

export const metadata = {
  title: "Capabilities",
  description: "Plain-language guide to all 28 platform capabilities with visual flow diagrams.",
};

export default function ModulesPage() {
  const stats = getDocStats();
  const enriched = PLATFORM_MODULES.map((mod) => ({
    ...mod,
    artifacts: getFeatureDocArtifacts(mod.id),
  }));

  const readyCount = PLATFORM_MODULES.filter((m) => m.status === "ready").length;
  const partialCount = PLATFORM_MODULES.filter((m) => m.status === "partial").length;
  const activeCount = PLATFORM_MODULES.filter((m) => m.status === "active").length;

  return (
    <div className="w-full px-3 py-8 sm:px-5 lg:px-6">
      <div className="mb-8 flex flex-col gap-6 border-b border-[var(--color-border-subtle)] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[65ch]">
          <h1 className="text-3xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
            Platform capabilities
          </h1>
          <p className="mt-2 text-base text-[var(--color-text-secondary)]">
            Every area of the platform explained in everyday language — select any capability to see
            why it matters and follow its visual flow diagram.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Total", value: PLATFORM_MODULES.length },
            { label: "Ready", value: readyCount },
            { label: "In progress", value: partialCount },
            { label: "Active build", value: activeCount },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-4 py-3"
            >
              <dt className="text-xs text-[var(--color-text-tertiary)]">{stat.label}</dt>
              <dd className="mt-0.5 text-xl font-semibold tabular-nums text-[var(--color-text-primary)]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-2 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-4 py-3 text-xs text-[var(--color-text-secondary)]">
        <span className="font-semibold text-[var(--color-accent-text)]">Suggested order:</span>
        <span>1. Releasing updates</span>
        <span aria-hidden="true" className="text-[var(--color-text-tertiary)]">→</span>
        <span>2. Traffic &amp; connections</span>
        <span aria-hidden="true" className="text-[var(--color-text-tertiary)]">→</span>
        <span>3. Hosting &amp; capacity</span>
        <span aria-hidden="true" className="text-[var(--color-text-tertiary)]">→</span>
        <span>4. Safety &amp; access</span>
        <span aria-hidden="true" className="text-[var(--color-text-tertiary)]">→</span>
        <span>5. Health, recovery &amp; cost</span>
      </div>

      <p className="mb-5 text-xs text-[var(--color-text-tertiary)]">
        Showing <span className="tabular-nums font-medium text-[var(--color-text-secondary)]">{stats.documentedFeatures}</span>{" "}
        illustrated capability pages plus {stats.guides} overview guides.
      </p>

      <ModuleDirectory modules={enriched} />
    </div>
  );
}
