---
title: "Traffic Switch & Web Paths"
summary: "Create and validate gateways, web routes, destination rules, and traffic policies, then approve, apply, or roll back every network change."
order: 7
updated: 2026-12-30
---

# Traffic Switch & Web Paths

The **Routing** screen controls how outside visitors and internal applications reach your services. Instead of applying risky live edits instantly, creating, editing, or deleting any gateway, route, or destination rule prepares a **planned change** in a full-page form. An authorized reviewer then reviews the differences, approves it, applies it, and can roll it back from **Network changes** if needed. (When a deployment publishes a service's own gateway and route, the platform applies the change automatically if no approval is required **and** the requester holds the apply permission; otherwise it waits in **Network changes**.)

## How the flow works

```mermaid
flowchart LR
    A["Admin sets Delivery settings and Allowed GitOps hosts"] --> B["Load cluster on Routing screen"]
    B --> C["Create, edit, or delete Gateway, Virtual service, Rule, or Entry"]
    C --> D["Change queued in Network changes (AWAITING_APPROVAL)"]
    D --> E["Reviewer clicks Diff, then Approve"]
    E --> F["Operator clicks Apply"]
    F --> G{"Sync and checks pass?"}
    G -->|"Yes"| H["SUCCEEDED"]
    G -->|"No"| I["FAILED — inspect Status or click Roll back"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Routing** → **Delivery settings** tab → **Platform** (Platform Admin) | **Apply lease (seconds)**, optional **Egress gateway selector (key=value)**, and at least one host added with **Allow a Git host** | Platform-wide guardrails required before any routing change can be applied | Clicking **Submit** saves the platform settings; hosts appear in **Allowed GitOps hosts** (with **Remove** to revoke) |
| 2 | **Routing** → **Delivery settings** tab → **Edit delivery settings** (Platform Admin) | **GitOps repository URL (https)**, **Branch**, **Manifest path**, **Argo CD application**, **Change expiry (seconds)**, **Sync timeout (seconds)**, **Verification window (seconds)**, **Max error ratio (0 to 1)**, and **Max P99 latency (ms)** | Tells the platform where to store planned routing changes and what error or speed limits verify a change safely | Unlocks planning changes for the selected cluster |
| 3 | **Routing** → Top bar → **Cluster ID** → **Load cluster** | The cluster identifier you want to manage | Scopes resource lists, changes, and delivery settings to one cluster | Enables **Gateways**, **Virtual services**, **Destination rules**, **Service entries**, **Egress gateways**, and **Delivery settings** |
| 4 | **Gateways** / **Egress gateways** tabs → **Create** (or row actions **Details**, **Edit**, **Delete**, **Validate**, **Listeners**, **Routes**, **Status**, **Addresses**) | **Environment**, **Namespace**, **Name**, and **Servers** (port, protocol, hosts, optional TLS mode and secret name) | Defines the front doors where incoming or outgoing traffic enters and leaves your cluster | Queues a planned change and reminds you to approve and apply it under **Network changes** |
| 5 | **Virtual services** tab → **Create** (or **Add route**, **Edit**, **Delete**, **Move up**, **Validate**, **History**) | **Environment**, **Namespace**, **Name**, **Hosts**, optional **Gateway IDs**, and **Routes** (**Matches** on path, host, method, or header; **Destinations** whose weights sum to 100) | Connects web addresses and paths to the right destination service and controls route priority | Queues the planned change under **Network changes** |
| 6 | **Destination rules** tab → **Create** (or **Set subsets**, **Set traffic policy**, **Subsets**, **Validate**) | **Environment**, **Namespace**, **Name**, **Service host**, **Subsets** (name and key=value labels), and optional **Traffic policy** (load balancing, max connections, outlier detection) | Groups app versions (such as stable vs. canary) and sets connection limits | Queues the planned change under **Network changes** |
| 7 | **Service entries** tab → **Create** (or **Endpoints**, **Validate**) | **Environment**, **Namespace**, **Name**, **Hosts**, **Location** (**MESH_EXTERNAL** or **MESH_INTERNAL**), **Resolution**, **Ports**, and **Endpoints** | Registers outside or internal destinations your services are allowed to reach | Queues the planned change under **Network changes** |
| 8 | **Traffic policy** tab → **Application ID** & **Environment** → **Load policy** | A required application identifier and environment name (validated when submitted) | Sets or replaces per-app timeout, retries, load balancing, and circuit breaker limits, or opens **History** | Use **Create policy** / **Replace policy**, or quick buttons **Set timeout**, **Set retries**, **Set load balancing**, **Set circuit breaker** |
| 9 | **Network changes** tab → Filter by **State** → **Details**, **Diff**, **Status**, **Approve**, **Apply**, **Roll back** | Review the **Diff** before deciding; use **Refresh** to update states | Enforces review and approval before any routing change touches live traffic; during verification, temporary errors reading health checks are retried until the verification timeout expires | Moves through **AWAITING_APPROVAL** → **APPROVED** → **COMMITTING** → **AWAITING_SYNC** → **VERIFYING** → **SUCCEEDED** (or **FAILED** / **ROLLED_BACK**) |

### Making a safe routing change end to end

1. **Confirm setup first (one time per cluster):** Make sure a Platform Admin has saved **Platform settings**, added at least one host under **Allowed GitOps hosts**, and saved **Delivery settings** for your cluster.
2. **Load your cluster:** Enter **Cluster ID** at the top of the **Routing** screen and click **Load cluster**.
3. **Create or edit a routing resource:** Open the tab you need (**Gateways**, **Virtual services**, **Destination rules**, **Service entries**, or **Egress gateways**). Click **Create** or use row actions such as **Edit**, **Add route**, or **Set traffic policy**, then click **Submit**. Use **Validate** on a row anytime to double-check a resource.
4. **Review and approve:** Switch to **Network changes**. Click **Diff** on your new row to inspect what will change, then click **Approve**.
5. **Apply and verify:** Click **Apply** and watch **Status** move through committing, syncing, and verifying until it reaches **SUCCEEDED**. If a change fails or causes trouble, click **Roll back** to plan a reversal.

## Real-world example

A marketing team wants to point a new seasonal campaign web address to a dedicated landing page without risking the main storefront. Their engineer adds the route under Virtual services, double-checks that destination weights add up to 100, and clicks Submit—which safely queues a planned change instead of altering live visitors immediately. A teammate opens Network changes, reviews the Diff, clicks Approve, and applies it; once the verification window completes with healthy error and latency numbers, the change finishes as Succeeded.

## What happens if something pauses or fails?

```mermaid
flowchart TD
    A["Submit routing create, edit, or delete"] --> B{"Platform and delivery settings ready?"}
    B -->|"No"| C["Admin saves allowed Git host and delivery settings"]
    C --> A
    B -->|"Yes"| D["Change queued as AWAITING_APPROVAL"]
    D --> E{"Reviewer approves Diff?"}
    E -->|"No"| F["Hold change or adjust route rules"]
    E -->|"Yes"| G["Operator clicks Apply"]
    G --> H{"Sync and verification checks pass?"}
    H -->|"Yes"| I["Change reaches SUCCEEDED"]
    H -->|"No"| J["Marked FAILED — inspect Status or click Roll back"]
```

## Frequently asked questions

**Why does live customer traffic not switch the instant I click Submit?**
Manual routing edits create a planned change first so a second pair of eyes can inspect the Diff, click Approve, and then Apply it safely—preventing accidental typos from taking down a live web path. For a service's own address created during a deployment, the platform applies the change right away only when no approval is required and the deployment requester also holds the apply permission; otherwise it stays queued in **Network changes**.

**Why must destination weights on a Virtual service add up to 100?**
Weights represent the exact percentage split of visitor traffic across destinations. Requiring them to total 100 ensures there is never ambiguity about where requests go.

**What if someone tries to edit a route while a gradual rollout is running?**
The platform blocks conflicting manual edits until that rollout finishes or is stopped, keeping traffic splits predictable and safe.

## Common mistakes & troubleshooting

- **Changes cannot be planned yet:** Both **Platform settings** (including at least one allowed Git host) and cluster **Delivery settings** must be saved by a Platform Admin before planning works. If you see an alert asking for a cluster ID, fill in **Cluster ID** at the top and click **Load cluster**.
- **Destination weights rejected on Virtual services:** When adding route **Destinations**, make sure the weights add up to exactly 100.
- **Change does not take effect immediately after clicking Submit:** Submitting a manual routing form creates a *planned* change for safety—it will not alter live visitor traffic until someone opens **Network changes**, clicks **Approve**, and then clicks **Apply**. During a deployment, if the requester lacks the apply permission (or approval is required), the service's own route change waits there too. If a stored app gateway's previous change never reached Git, redeploying queues it again automatically.
- **Verification temporarily cannot read health readings:** While a change is in **VERIFYING**, a missing or errored health reading is treated as *unknown* rather than immediately unhealthy. The platform keeps retrying until the cluster's verification timeout window expires before marking the change **FAILED**.
- **Active rollout conflict:** If a gradual rollout is currently controlling a route or host, manual edits are blocked until the rollout finishes or is stopped.

## Real Platform Portal screen

![Real Platform Portal screen for Traffic Switch & Web Paths](/screenshots/portal-routing.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

**Ready to use** — Gateways, egress gateways, virtual services, destination rules, service entries, per-application traffic policies, platform and delivery settings, validation checks, and approval-gated network changes with rollback planning are active.

## Related guides

- [Deployment pipeline overview](/docs/guides/deployment-pipeline)
- [Internal Traffic Network](/docs/features/mesh)
- [Safe Rollout Options](/docs/features/deployment-strategies)
- [Service Directory](/docs/features/service-catalog)
