export type ModuleDomainId =
  | "releasing"
  | "connections"
  | "hosting"
  | "safety"
  | "reliability";

export type ModuleStatus = "ready" | "partial" | "active";

export interface PlatformModule {
  id: string;
  name: string;
  domain: ModuleDomainId;
  status: ModuleStatus;
  stage: string;
  summary: string;
}

export const MODULE_DOMAINS: Array<{
  id: ModuleDomainId;
  label: string;
  description: string;
}> = [
  {
    id: "releasing",
    label: "Releasing updates",
    description: "Coordinating new launches, gradual rollouts, syncing, and safe rewind options.",
  },
  {
    id: "connections",
    label: "Traffic & connections",
    description: "Directing visitors cleanly to the right service and keeping internal communication reliable.",
  },
  {
    id: "hosting",
    label: "Hosting & capacity",
    description: "Preparing environments, cloud capacity, shared blueprints, and automatic growth.",
  },
  {
    id: "safety",
    label: "Safety & access",
    description: "Checking who is allowed in, locking down sensitive details, and recording every action.",
  },
  {
    id: "reliability",
    label: "Health, recovery & cost",
    description: "Watching live service health, responding to issues, planning backups, and tracking spend.",
  },
];

export const PLATFORM_MODULES: PlatformModule[] = [
  // Releasing updates
  {
    id: "deployment-orchestrator",
    name: "Release coordinator",
    domain: "releasing",
    status: "ready",
    stage: "Steps 1–5",
    summary: "Guides every new update from initial request through safety checks, change-approval decision records, and live launch.",
  },
  {
    id: "deployment-strategies",
    name: "Gradual rollout modes",
    domain: "releasing",
    status: "ready",
    stage: "Step 3",
    summary: "Releases changes slowly to small groups first before opening them to everyone.",
  },
  {
    id: "gitops-reconciliation",
    name: "Approved state sync",
    domain: "releasing",
    status: "ready",
    stage: "Step 3",
    summary: "Keeps what is running live aligned with the latest approved plan automatically.",
  },
  {
    id: "automated-rollback",
    name: "Automatic safety rewind",
    domain: "releasing",
    status: "partial",
    stage: "Step 4",
    summary: "Pauses troubled launches and supports reverting to the last known healthy version.",
  },
  {
    id: "source-control-integration",
    name: "Project workspace connection",
    domain: "releasing",
    status: "ready",
    stage: "Step 1",
    summary: "Organizes repositories in a 6-tab vertical rail so approved updates flow in smoothly; connections live under Connectors → Git providers.",
  },

  // Traffic & connections
  {
    id: "mesh",
    name: "Internal service network",
    domain: "connections",
    status: "active",
    stage: "Step 3",
    summary: "Helps internal services discover each other and stay healthy under everyday load.",
  },
  {
    id: "routing",
    name: "Visitor traffic routing",
    domain: "connections",
    status: "active",
    stage: "Step 3",
    summary: "Sends customer requests to the right destination while protecting active launches.",
  },

  // Hosting & capacity
  {
    id: "kubernetes-workload-provisioning",
    name: "Application hosting",
    domain: "hosting",
    status: "ready",
    stage: "Step 3",
    summary: "Starts, updates, and keeps customer-facing applications isolated per team, with per-node team CPU capacity limits and pinning.",
  },
  {
    id: "server-deployment",
    name: "Direct server deployments",
    domain: "hosting",
    status: "active",
    stage: "Step 3",
    summary: "Connects your own SSH servers with trust-gated discovery, setup, and logs, key rotation, app detail, top errors, server logs, HTTPS/DNS, and rollbacks.",
  },
  {
    id: "infrastructure-as-code",
    name: "Repeatable setup plans",
    domain: "hosting",
    status: "ready",
    stage: "Step 3",
    summary: "Creates and updates cloud foundations from reviewed, approved blueprints, paired with the unified Connectors hub for cloud, SSH, monitoring, Git, and Docker.",
  },
  {
    id: "environment-management",
    name: "Environment spaces",
    domain: "hosting",
    status: "ready",
    stage: "Step 3",
    summary: "Manages testing, preview, and live spaces with controlled promotion between them.",
  },
  {
    id: "self-service-provisioning",
    name: "On-demand cloud resources",
    domain: "hosting",
    status: "ready",
    stage: "Step 3",
    summary: "Lets teams request approved cloud resources and vote on priority without manual tickets; choice lists are currently backend-only.",
  },
  {
    id: "autoscaling",
    name: "Automatic capacity scaling",
    domain: "hosting",
    status: "ready",
    stage: "Step 5",
    summary: "Adds extra capacity during busy periods and scales back when traffic quiets down.",
  },

  // Safety & access
  {
    id: "role-based-access-control",
    name: "Permissions & roles",
    domain: "safety",
    status: "ready",
    stage: "Step 1",
    summary: "Controls who can view or change each area with a custom roles matrix, two-person access requests, and guest extensions.",
  },
  {
    id: "identity-integration",
    name: "Sign-in & identity",
    domain: "safety",
    status: "ready",
    stage: "Step 1",
    summary: "Handles sign-in, members and invites, the org directory, the Keycloak admin connection, and offboarding when someone leaves.",
  },
  {
    id: "secrets-management",
    name: "Encrypted vault",
    domain: "safety",
    status: "ready",
    stage: "Step 2",
    summary: "Locks away passwords, keys, and sensitive settings instead of storing them in plain view.",
  },
  {
    id: "image-security",
    name: "Package safety scanning",
    domain: "safety",
    status: "ready",
    stage: "Step 2",
    summary: "Checks every release package for known weaknesses before it can go live.",
  },
  {
    id: "policy-as-code",
    name: "Automated safety rules",
    domain: "safety",
    status: "ready",
    stage: "Step 2",
    summary: "Applies company standards automatically and explains clearly if something is blocked.",
  },
  {
    id: "platform-regime",
    name: "Operating guardrails",
    domain: "safety",
    status: "ready",
    stage: "Step 1",
    summary: "Sets organization-wide compliance rules and safe release windows.",
  },
  {
    id: "platform-audit-trail",
    name: "Tamper-proof activity log",
    domain: "safety",
    status: "ready",
    stage: "Step 5",
    summary: "Unifies sensitive changes and identity audit events in one timeline with diffs, export, and a retention setting.",
  },

  // Health, recovery & cost
  {
    id: "service-catalog",
    name: "Service directory",
    domain: "reliability",
    status: "ready",
    stage: "Step 1",
    summary: "Central directory showing every live product, its owner, and its public address.",
  },
  {
    id: "service-templates",
    name: "Starter blueprints",
    domain: "reliability",
    status: "ready",
    stage: "Step 1",
    summary: "Ready-made starting points so new projects launch with good defaults on day one.",
  },
  {
    id: "centralized-observability",
    name: "Live health visibility",
    domain: "reliability",
    status: "ready",
    stage: "Step 5",
    summary: "Brings together platform probes, server logs and agents, mesh views, trends, and alerts in a vertical rail; the overview card is not yet mounted.",
  },
  {
    id: "slo-management",
    name: "Reliability goals",
    domain: "reliability",
    status: "ready",
    stage: "Step 5",
    summary: "Tracks uptime promises using fixed-point error budgets, burn rates, release freezes, and scorecards.",
  },
  {
    id: "incident-management",
    name: "Issue response",
    domain: "reliability",
    status: "ready",
    stage: "Step 5",
    summary: "Routes alerts, reduces duplicate noise, tracks resolution, and manages on-call handoffs with read-back, confirm, accept, and escalation.",
  },
  {
    id: "health-checks",
    name: "Readiness checks",
    domain: "reliability",
    status: "partial",
    stage: "Step 2",
    summary: "Confirms the platform and new updates are healthy before serving visitors, grouped under Observability → Health & Diagnostics → Platform probes.",
  },
  {
    id: "disaster-recovery",
    name: "Backup & continuity",
    domain: "reliability",
    status: "ready",
    stage: "Step 2",
    summary: "Coordinates recovery plans, safety drills, and emergency access during major outages.",
  },
  {
    id: "cost-allocation",
    name: "Cloud spend tracking",
    domain: "reliability",
    status: "ready",
    stage: "Step 5",
    summary: "Breaks down hosting costs by team and product with budget forecasts.",
  },
];

export interface PipelineLayer {
  id: string;
  stepLabel: string;
  title: string;
  summary: string;
  promise: string;
  docSlug: string;
}

export const PIPELINE_LAYERS: PipelineLayer[] = [
  {
    id: "auth",
    stepLabel: "Step 1",
    title: "Verify & authorize",
    summary:
      "Confirms who submitted the change, checks their team permissions, and verifies the request is allowed right now.",
    promise: "If permission cannot be confirmed, nothing moves forward.",
    docSlug: "features/role-based-access-control",
  },
  {
    id: "gates",
    stepLabel: "Step 2",
    title: "Automated safety checks",
    summary:
      "Screens the update for known risks, checks company rules, confirms readiness, and keeps sensitive credentials locked away.",
    promise: "Blocking issues stop the launch early with clear plain-English explanations.",
    docSlug: "features/policy-as-code",
  },
  {
    id: "rollout",
    stepLabel: "Step 3",
    title: "Prepare & launch",
    summary:
      "Sets up the right space, starts the updated service, and smoothly guides visitor traffic to the new version.",
    promise: "Updates roll out predictably with zero manual guesswork.",
    docSlug: "features/deployment-orchestrator",
  },
  {
    id: "recovery",
    stepLabel: "Step 4",
    title: "Protect & pause if needed",
    summary:
      "Holds new launches during active issues and helps teams return quickly to the last healthy version.",
    promise: "Automated pause checks protect live users while recovery tooling keeps maturing.",
    docSlug: "features/automated-rollback",
  },
  {
    id: "day2",
    stepLabel: "Step 5",
    title: "Watch health & spend",
    summary:
      "Tracks uptime goals, scales capacity with traffic, alerts responders on trouble, logs sensitive actions, and attributes costs.",
    promise: "Leaders and teams stay informed long after launch day.",
    docSlug: "features/centralized-observability",
  },
];
