import React from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileWarning,
  KeyRound,
  Layers,
  Lock,
  MailWarning,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  AlertTriangle,
  EyeOff,
} from "lucide-react";

/**
 * Crisp HTML/SVG architectural diagrams designed specifically for the
 * dark + emerald theme — infinitely sharp, accessible, zero bitmap images.
 */

export function PlatformOverviewDiagram() {
  const stages = [
    {
      step: "01",
      title: "Team Request",
      detail: "Someone submits an approved change",
      icon: Users,
    },
    {
      step: "02",
      title: "Safety Checks",
      detail: "Permissions, rules & package screening",
      icon: ShieldCheck,
    },
    {
      step: "03",
      title: "Safe Launch",
      detail: "Gradual rollout to real customers",
      icon: Layers,
    },
    {
      step: "04",
      title: "Ongoing Care",
      detail: "Live health, scaling & cost tracking",
      icon: Activity,
    },
  ];

  return (
    <figure
      aria-label="Four-stage overview diagram showing how a team request moves through safety checks, safe launch, and ongoing care"
      className="my-6 overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)]"
    >
      <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] px-4 py-2.5 text-xs">
        <span className="font-medium text-[var(--color-text-primary)]">
          Platform journey at a glance
        </span>
        <span className="font-mono text-[11px] text-[var(--color-accent-text)]">
          Idea → Live
        </span>
      </div>

      <div className="schematic-grid p-5 sm:p-6">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] md:items-center">
          {stages.map((stage, i) => {
            const Icon = stage.icon;
            return (
              <React.Fragment key={stage.step}>
                <div className="flex h-full flex-col gap-3 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-canvas)]/95 p-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]">
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-medium text-[var(--color-text-tertiary)]">
                      {stage.step}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                      {stage.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      {stage.detail}
                    </p>
                  </div>
                </div>
                {i < stages.length - 1 && (
                  <div className="flex justify-center text-[var(--color-accent-solid)]">
                    <ArrowRight
                      className="h-4 w-4 shrink-0 rotate-90 md:rotate-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Lower foundation bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] px-4 py-2.5 text-xs text-[var(--color-text-primary)]">
          <span className="inline-flex items-center gap-2 font-medium">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent-text)]" aria-hidden="true" />
            Protected by shared guardrails at every step
          </span>
          <span className="text-[var(--color-text-secondary)]">
            No manual guesswork · Full activity record
          </span>
        </div>
      </div>
    </figure>
  );
}

export function SafetyCheckpointsDiagram() {
  const gates = [
    {
      title: "Gate 1 · Identity",
      question: "Is this person allowed?",
      detail: "Checks verified sign-in and team role before proceeding.",
      icon: KeyRound,
    },
    {
      title: "Gate 2 · Rules",
      question: "Does it pass standards?",
      detail: "Screens packages and confirms company safety policies.",
      icon: ShieldCheck,
    },
    {
      title: "Gate 3 · Protection",
      question: "Are secrets locked?",
      detail: "Keeps sensitive details inside an encrypted vault.",
      icon: Lock,
    },
  ];

  return (
    <figure
      aria-label="Safety checkpoints diagram showing three gates that either allow a release to continue or pause it with a clear explanation"
      className="my-6 overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)]"
    >
      <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] px-4 py-2.5 text-xs">
        <span className="font-medium text-[var(--color-text-primary)]">
          Three automated checkpoints before anything goes live
        </span>
        <span className="font-mono text-[11px] text-[var(--color-accent-text)]">
          Closed by default
        </span>
      </div>

      <div className="schematic-grid space-y-4 p-5 sm:p-6">
        <div className="grid gap-3 md:grid-cols-3">
          {gates.map((gate) => {
            const Icon = gate.icon;
            return (
              <div
                key={gate.title}
                className="flex flex-col gap-2.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-canvas)]/95 p-4"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]">
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-[var(--color-accent-text)]">
                    {gate.title}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                  {gate.question}
                </p>
                <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  {gate.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* Two clear outcomes */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-lg border border-[var(--color-status-ready-border)] bg-[var(--color-status-ready-bg)] p-3.5">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-status-ready-text)]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-semibold text-[var(--color-status-ready-text)]">
                All checks pass
              </p>
              <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
                The update moves smoothly to launch and every approval is logged in the tamper-proof activity log.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-[var(--color-status-partial-border)] bg-[var(--color-status-partial-bg)] p-3.5">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-status-partial-text)]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-semibold text-[var(--color-status-partial-text)]">
                Any check fails
              </p>
              <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
                The release pauses automatically before live customers are affected, with plain reasons to fix.
              </p>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

export function OperationsHealthDiagram() {
  const pillars = [
    {
      label: "Live visibility",
      note: "Tracks speed, errors, and customer experience in real time.",
      icon: Activity,
    },
    {
      label: "Smart capacity",
      note: "Expands smoothly during busy hours and trims waste during quiet ones.",
      icon: TrendingUp,
    },
    {
      label: "Calm recovery",
      note: "Pauses risky changes and alerts the right owner immediately.",
      icon: RefreshCw,
    },
  ];

  return (
    <figure
      aria-label="Continuous health diagram showing a steady service line supported by live visibility, smart capacity, and calm recovery"
      className="my-6 overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)]"
    >
      <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] px-4 py-2.5 text-xs">
        <span className="font-medium text-[var(--color-text-primary)]">
          Keeping services steady after launch day
        </span>
        <span className="font-mono text-[11px] text-[var(--color-accent-text)]">
          24/7 watch
        </span>
      </div>

      <div className="schematic-grid space-y-5 p-5 sm:p-6">
        {/* Crisp vector stability wave */}
        <div className="rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]/95 p-4">
          <svg
            viewBox="0 0 640 120"
            role="img"
            aria-label="Calm steady emerald signal wave representing reliable uptime"
            className="h-auto w-full"
          >
            {/* Subtle horizontal datum lines */}
            <line x1="0" y1="30" x2="640" y2="30" stroke="#1d2f27" strokeWidth="1" strokeDasharray="4 6" />
            <line x1="0" y1="60" x2="640" y2="60" stroke="#243b31" strokeWidth="1" />
            <line x1="0" y1="90" x2="640" y2="90" stroke="#1d2f27" strokeWidth="1" strokeDasharray="4 6" />

            {/* Soft area fill */}
            <path
              d="M0 78 C 80 76, 120 46, 200 50 C 270 54, 310 68, 390 60 C 460 52, 520 42, 640 46 L 640 120 L 0 120 Z"
              fill="rgba(16, 185, 129, 0.12)"
            />
            {/* Secondary contour */}
            <path
              d="M0 84 C 90 80, 140 58, 220 62 C 290 66, 340 76, 420 68 C 490 60, 540 54, 640 58"
              fill="none"
              stroke="#2b453a"
              strokeWidth="1.5"
            />
            {/* Primary steady emerald line */}
            <path
              d="M0 78 C 80 76, 120 46, 200 50 C 270 54, 310 68, 390 60 C 460 52, 520 42, 640 46"
              fill="none"
              stroke="#10b981"
              strokeWidth="2.5"
            />

            {/* Milestone nodes */}
            {[
              { x: 110, y: 63, label: "Launch" },
              { x: 295, y: 60, label: "Scale up" },
              { x: 495, y: 49, label: "Steady" },
            ].map((pt) => (
              <g key={pt.label}>
                <circle cx={pt.x} cy={pt.y} r="6" fill="#090e0c" stroke="#34d399" strokeWidth="2" />
                <text
                  x={pt.x}
                  y={pt.y - 14}
                  textAnchor="middle"
                  fill="#a1b8ad"
                  fontSize="11"
                  fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
                >
                  {pt.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.label}
                className="flex flex-col gap-2 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-canvas)]/95 p-4"
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 shrink-0 text-[var(--color-accent-text)]" strokeWidth={1.85} aria-hidden="true" />
                  <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                    {pillar.label}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  {pillar.note}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </figure>
  );
}

export function TeamRolesDiagram() {
  const roles = [
    {
      role: "Founders & Leaders",
      focus: "Clarity & confidence",
      actions: [
        "See overall delivery pace and reliability goals at a glance",
        "Verify every release passes automated safety standards",
        "Track hosting spend by product and team",
      ],
      guideLabel: "Introduction guide",
      href: "/docs/guides/introduction",
      icon: Briefcase,
    },
    {
      role: "Product Managers",
      focus: "Predictable launches",
      actions: [
        "Follow updates cleanly from request to live customers",
        "Roll out features gradually to small groups first",
        "Know instantly if a release pauses and why",
      ],
      guideLabel: "Release flow guide",
      href: "/docs/guides/deployment-pipeline",
      icon: Compass,
    },
    {
      role: "Operations Leads",
      focus: "Safety & steady care",
      actions: [
        "Review roles, vault locks, and automated rules",
        "Spot alerts early and coordinate calm recovery",
        "Pull tamper-proof activity records for audits",
      ],
      guideLabel: "Safety & trust guide",
      href: "/docs/guides/security-model",
      icon: ShieldCheck,
    },
    {
      role: "Builders / New Hires",
      focus: "Fast, safe first release",
      actions: [
        "Connect a project space using ready-made blueprints",
        "Run guided launches without manual ticket chains",
        "Confirm readiness checks before sharing live links",
      ],
      guideLabel: "Quick start guide",
      href: "/docs/guides/quick-start",
      icon: Rocket,
    },
  ];

  return (
    <figure
      aria-label="Four-column role guide showing what Founders and Leaders, Product Managers, Operations Leads, and Builders or New Hires do in the Platform Portal and which guide to open first"
      className="my-6 overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] px-4 py-2.5 text-xs">
        <span className="font-medium text-[var(--color-text-primary)]">
          Who uses the Platform Portal — and where to start
        </span>
        <span className="font-mono text-[11px] text-[var(--color-accent-text)]">
          4 team perspectives
        </span>
      </div>

      <div className="schematic-grid p-5 sm:p-6">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {roles.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.role}
                href={item.href}
                className="group flex h-full flex-col justify-between gap-5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-canvas)]/95 p-4 motion-stage hover:border-[var(--color-accent-solid)] hover:bg-[var(--color-bg-inset)]"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]">
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-text-tertiary)]">
                      {item.focus}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold tracking-[-0.015em] text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-text)]">
                      {item.role}
                    </h3>
                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      {item.actions.map((action) => (
                        <li key={action} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-solid)]"
                          />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[var(--color-border-subtle)] pt-3 text-xs font-medium text-[var(--color-accent-text)]">
                  <span>Open {item.guideLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 ease-out motion-safe:group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </figure>
  );
}

export function BeforeAfterDiagram() {
  const beforeItems = [
    {
      title: "Scattered emails & chat threads",
      detail: "Approvals hide in long message histories with no single source of truth.",
      icon: MailWarning,
    },
    {
      title: "Manual launch checklists",
      detail: "Steps are easy to skip under deadline pressure, causing avoidable surprises.",
      icon: ClipboardList,
    },
    {
      title: "Passwords passed around privately",
      detail: "Sensitive keys end up copied into documents, spreadsheets, or direct messages.",
      icon: EyeOff,
    },
    {
      title: "Unclear live status",
      detail: "Teams ask around to find out what actually launched, who approved it, or if it works.",
      icon: FileWarning,
    },
  ];

  const afterItems = [
    {
      title: "Automatic safety checks",
      detail: "Every update is screened for permissions, rules, and readiness before going live.",
      icon: ShieldCheck,
    },
    {
      title: "Locked encrypted vault",
      detail: "Passwords and sensitive settings stay sealed inside one protected vault.",
      icon: Lock,
    },
    {
      title: "Gradual, protected rollout",
      detail: "Changes reach small groups first, pausing early if live health ever dips.",
      icon: Layers,
    },
    {
      title: "Full activity record",
      detail: "One clear timeline shows every request, approval, launch, and rewind in an append-only record.",
      icon: CheckCircle2,
    },
  ];

  return (
    <figure
      aria-label="Side-by-side comparison of manual scattered release steps versus one guided path with the Platform Portal"
      className="my-6 overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-surface)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-inset)] px-4 py-2.5 text-xs">
        <span className="font-medium text-[var(--color-text-primary)]">
          Why teams switch: scattered handoffs vs. one guided path
        </span>
        <span className="font-mono text-[11px] text-[var(--color-accent-text)]">
          Before → After
        </span>
      </div>

      <div className="schematic-grid p-5 sm:p-6">
        <div className="grid gap-4 lg:grid-cols-2">
          {/* Before column — muted neutral-amber */}
          <div className="flex flex-col gap-3 rounded-lg border border-[var(--color-status-partial-border)] bg-[var(--color-status-partial-bg)] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--color-status-partial-border)] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--color-status-partial-border)] bg-[var(--color-bg-canvas)]/80 text-[var(--color-status-partial-text)]">
                  <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-[var(--color-status-partial-text)]">
                    Before: Manual scattered steps
                  </p>
                  <p className="text-[11px] text-[var(--color-text-secondary)]">
                    Slow handoffs, higher stress, harder to audit
                  </p>
                </div>
              </div>
            </div>

            <ul className="space-y-2.5">
              {beforeItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="flex items-start gap-3 rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]/85 p-3"
                  >
                    <Icon
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-status-partial-text)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--color-text-primary)]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* After column — crisp emerald */}
          <div className="flex flex-col gap-3 rounded-lg border border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--color-accent-border)] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--color-accent-border)] bg-[var(--color-bg-canvas)]/90 text-[var(--color-accent-text)]">
                  <Sparkles className="h-4 w-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-[var(--color-accent-text)]">
                    With the platform: One guided path
                  </p>
                  <p className="text-[11px] text-[var(--color-text-secondary)]">
                    Predictable launches, built-in safety, calm operations
                  </p>
                </div>
              </div>
            </div>

            <ul className="space-y-2.5">
              {afterItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="flex items-start gap-3 rounded-md border border-[var(--color-accent-border)]/70 bg-[var(--color-bg-canvas)]/92 p-3"
                  >
                    <Icon
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-text)]"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--color-text-primary)]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </figure>
  );
}
