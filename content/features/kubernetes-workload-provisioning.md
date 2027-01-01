---
title: "Managed App Hosting"
summary: "Launch hardened application workloads with clear safety limits, track workload event history, and inspect live clusters, capacity, and Docker hosts."
order: 8
updated: 2027-01-01
---

# Managed App Hosting

Open **Workloads** under **Compute & Scaling** in the left menu to launch hardened applications inside isolated team spaces, check any previously launched workload, and log operational timeline events. When you want to inspect what is actually running afterward—applications, nodes, networking, storage, or Docker engine hosts—open **Clusters & Docker** under **Delivery**.

## How the flow works

```mermaid
flowchart LR
    A["Open Workloads Console"] --> B["Enter service, image, and limits"]
    B --> C["Set rollout strategy and tier"]
    C --> D["Click Provision workload"]
    D --> E["Review generated setup and status"]
    E --> F["Inspect live state in Clusters and Docker"]
    F --> G["Record updates on incident timeline"]
```

## Step-by-step guide

Use **Workloads → Console** to submit and track workloads, **Settings** to review minimum replica rules, **History** for live cluster lists, and **Clusters & Docker** for day-to-day live inspection.

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Workloads → Console → Provision hardened Kubernetes workload** (identity & image) | **Tenant ID** (filled from your sign-in), **Service ID** (from the catalog), **Namespace**, **Workload name**, **Container image** (version tag or digest required; `:latest` is rejected), and **Replicas** (1 to 100; default 2). | Links the running application to the right team, isolates it in its own space, and locks the exact software version so launches stay repeatable. | Prepares the core identity and sizing of your hosted application. |
| 2 | **Workloads → Console → Provision hardened Kubernetes workload** (rollout & reliability) | **Strategy** (Canary, Rolling Update, or Recreate), **Incident tier** (Tier 0, Tier 1, Tier 2, or Tier 3), **CPU request** / **CPU limit**, **Memory request** / **Memory limit**, **On-call pager** (required for Tier 0 and Tier 1), and **Runbook web address**. | Ensures the platform reserves guaranteed capacity, caps runaway usage, rolls out updates safely, and knows who to alert if a critical service has trouble. | Click **Provision workload** to submit. The platform validates your request and displays the generated deployment configuration along with the workload status badge. |
| 3 | **Workloads → Console → Inspect workload by ID** → **Fetch** | Pick a provisioned entry from the searchable **Workload** dropdown. | Checks the current lifecycle state (such as Submitted, Provisioning, Active, Observed Ready, Degraded, Rejected, or Decommissioned). | A summary banner displays the status badge, namespace, rollout strategy, and replica count. |
| 4 | **Workloads → Console → Record timeline event** → **Record** | **Workload**, **Type** (short event label such as Deployed), and **Description**. | Keeps a shared, timestamped trail of launches, checks, and actions tied directly to the workload. | The entry appears immediately in the **Workload event history** table below (click **Refresh** to load the latest events). |
| 5 | **Delivery → Clusters & Docker** (runtime switcher & vertical rail) | Toggle between **Kubernetes Cluster** and **Docker Hosts**, or click **Create / Register Cluster** to add a new cluster. | Lets you inspect everything running inside your cluster—or manage standalone Docker engine hosts separately from Kubernetes namespaces. | Under **Kubernetes Cluster**, filter by **Namespace** (or choose **+ Create new namespace**) and browse the 8 vertical pill rail tabs (loaded lazily): **Applications**, **Cluster**, **Workloads & events**, **Network**, **Volumes**, **Where is my app**, **Capacity**, and **Manage clusters**. |
| 6 | **Workloads → Settings** tab (1 setting) | **Minimum replicas** — lowest copy count permitted for provisioned workloads. | Protects services from accidentally being launched with too few running copies. | Saved in your browser only while shared server settings are being connected. |

### Exploring live apps and clusters step by step

#### 1. Applications tab

Start on **Clusters & Docker** by picking **Kubernetes Cluster** or **Docker Hosts** (or clicking the green **Create / Register Cluster** button on the right), narrowing the **Namespace** selector, and opening **Applications**. Use **Refresh** or **Hard refresh** when the view looks stale so you can confirm which app versions are actually running inside each team space.

![Clusters & Docker Applications tab showing the Kubernetes Cluster and Docker Hosts switcher, Create / Register Cluster button, Namespace filter, and Refresh and Hard refresh controls](/screenshots/step-cluster-1-apps.png)

#### 2. Cluster tab

Switch to the **Cluster** tab to inspect three stacked health panels: **Cluster**, **Nodes**, and **Namespaces and quota**, each with its own **Refresh** button (and **Auto refresh** on **Nodes**). Check this screen first when an app refuses to start so you can spot unhealthy machines or a team space that has run out of room.

![Clusters & Docker Cluster tab showing the Cluster, Nodes with Auto refresh, and Namespaces and quota panels](/screenshots/step-cluster-2-cluster.png)

#### 3. Workloads & events tab

Open **Workloads & events**, pick a resource type from the **Kind** dropdown (defaulting to **Deployment**), and toggle **Auto refresh** while inspecting **Workloads**, **Pods**, and **Autoscalers**. This view tells you at a glance whether your running application copies are healthy, restarting, or scaling cleanly.

![Clusters & Docker Workloads & events tab showing the Workloads Kind selector, Auto refresh toggle, Pods, and Autoscalers panels](/screenshots/step-cluster-3-workloads.png)

#### 4. Network tab

Click the **Network** tab to review **Services** (with the green **Create service** button and **Auto refresh**), **Ingresses and routes**, and **Network policies**. Checking these three panels helps you quickly fix unreachable apps by verifying how incoming traffic is routed and filtered.

![Clusters & Docker Network tab showing Services with the Create service button, Ingresses and routes, and Network policies](/screenshots/step-cluster-4-network.png)

#### 5. Capacity tab

Switch to **Capacity** in the vertical rail (`CapacityTab` in `cluster-capacity.tab.tsx`) to view live CPU requests across nodes, set operator-managed per-node team CPU limits, and preview or move `Deployment` and `StatefulSet` workloads between nodes.

- **Node capacity cards:** Each card displays roles, blocking taints (`NoSchedule` / `NoExecute`), `not ready` or `cordoned` flags, `used / ceiling cores`, `free` or `over` cores, a proportional bar with the ceiling line at 80% scale (overflow is hatched), and clickable workload chips. `Succeeded` and `Failed` pods are excluded; ReplicaSet-owned pods are grouped under their parent `Deployment`. A **Stale** badge appears if a refresh fails, and the header shows `● N over capacity`.
- **Team CPU limit editor (platform operators only):** Click a node card's `used / ceiling cores` readout to open **Team CPU limit (cores)** (`min 0.001`, up to 3 decimals) with **Save limit** and **Clear**. The effective ceiling is `min(entered limit, node allocatable CPU)`, or the node's allocatable CPU when no limit is set. Non-operators see `"Node capacity is available to platform operators only."` when node data is withheld, and `PUT` requests return `403`.
- **Move preview & execution:** Click any **Deployment** or **StatefulSet** chip to open the bottom move bar showing before/after CPU on source and target nodes. Moving pins the workload via node name and restarts its pods, so the preview accounts for **all replicas** across the cluster (not just those on the source node). Moves are blocked with a reason when:
  - Kind is not `Deployment` or `StatefulSet` (`"Only Deployments and StatefulSets can be moved."`)
  - Target node is not ready or cordoned (`"The target node is not ready or not schedulable."`)
  - Target node has a blocking taint (`NoSchedule`/`NoExecute`) (`"The target node has a taint that blocks scheduling."`)
  - Target node would exceed its ceiling (`"The move would put the target node over capacity."`)
- **REST API endpoints:**
  - `GET /api/v1/clusters/{clusterId}/capacity-limits` (`infrastructure:read`, returns `ETag`).
  - `PUT /api/v1/clusters/{clusterId}/nodes/{nodeName}/capacity-limit` (`infrastructure:write`, `Idempotency-Key` required, **platform operators only**, `If-Match` required—pass `"0"` when no limit exists yet; body `{ "cpuMillis": <int >= 1 | null> }`, where `null` clears the limit; returns new `ETag`).
  - `PATCH /api/v1/clusters/{clusterId}/workloads/{kind}/{namespace}/{name}` (`infrastructure:write`, `Idempotency-Key` required) — called by **Move to `<node>`** with `{ "nodeName": "<target>" }`.
- **Database schema & RLS** (`20270101240000_create_capacity_limits.up.sql`): `kubernetes_workload_provisioning.capacity_limits` with PK `(tenant_id, cluster_id, node_name)`, `cpu_millis BIGINT >= 1`, `version BIGINT >= 1`, `created_at`, and `updated_at`. Enables `FORCE ROW LEVEL SECURITY` scoped by `tenant_id = NULLIF(current_setting('app.current_tenant_id', true), '')`, revokes access from `PUBLIC`, and grants `SELECT, INSERT, UPDATE, DELETE` to `svc_workload_provisioning`.

#### 6. Manage clusters tab

Visit **Manage clusters** to pick a **Cluster** and **Namespace**, browse the row of sub-tabs from **Registered clusters** across to **Storage** and **Config maps**, or click the green **Register cluster** button. Keeping registration and supporting resources in one menu makes it easy to confirm storage, networking, and setup details without leaving the screen.

![Clusters & Docker Manage clusters tab showing the Cluster and Namespace selectors, resource sub-tabs, and Register cluster button](/screenshots/step-cluster-5-manage.png)

## Real-world example

Before launching a new customer-notifications service, a reliability lead opens Workloads Console, sets it to Tier 1 with an on-call pager and runbook address, and defines processor and memory limits so a busy evening cannot crowd out neighboring apps. After clicking Provision workload, she switches to Clusters & Docker to watch the copies start cleanly under Workloads & events and checks the Network tab to confirm incoming paths are wired up. Weeks later, the Workload event history log gives the whole team a clear record of when the service launched and every action taken since.

## What happens if something pauses or fails?

```mermaid
flowchart TD
    A["Fill workload form and click Provision workload"] --> B{"Tier 0 or Tier 1 includes on-call pager?"}
    B -->|"No"| C["Request rejected — add on-call pager and retry"]
    C --> A
    B -->|"Yes"| D["Status moves Submitted to Provisioning"]
    D --> E{"Healthy in Clusters & Docker?"}
    E -->|"Yes"| F["Active and Observed Ready"]
    E -->|"No"| G["Degraded or blocked — inspect Cluster quota, Pods, and Network"]
    G --> H["Log findings on Workload event history"]
```

## Frequently asked questions

**Why do Tier 0 and Tier 1 workloads require an on-call pager?**
Critical services affect customers directly. Requiring a responder target up front guarantees alerts never land in an empty inbox if something stops working after hours.

**Can teammates view our passwords inside Clusters & Docker?**
No. Under Manage clusters, the Secrets tab intentionally displays only names, types, and key names—never actual secret values.

**What should I do if an app refuses to start and looks stuck?**
Open Clusters & Docker and check the Cluster tab first to see whether a node is unhealthy or a namespace has run out of quota, then inspect Pods and Network to spot missing connections or storage claims.

## Common mistakes & troubleshooting

- **Provisioning rejected for Tier 0 or Tier 1:** High-priority tiers require an **On-call pager** target so alerts always reach a responder. Fill in **On-call pager** (and ideally a **Runbook web address**) before clicking **Provision workload**.
- **Cannot find your workload or namespace in Clusters & Docker:** On the **Applications** tab, platform-launched apps appear under **Deployed images**, while shared infrastructure items are tucked under **System & infrastructure images** (click **Show system images** to expand). Use **Hard refresh** if the 24-hour cached scan looks out of date.
- **Need to verify secrets or storage details without exposing passwords:** Under **Clusters & Docker → Manage clusters**, the **Secrets** tab intentionally shows only names, types, and key names—never secret values. Use the **Storage** tab to confirm persistent volume claims are bound before assuming an app has disk space.

## Real Platform Portal screen

![Real Platform Portal screen for Managed App Hosting](/screenshots/portal-kubernetes-workload-provisioning.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

**Ready to use** — Hardened workload provisioning, workload lookup, deployment configuration preview, **Workload event history** tracking, the vertical-rail **Clusters & Docker** inspector (including the **Capacity** board with operator-only per-node CPU limits and move preview/pinning), and Docker host management are active. Values in the **Settings** tab are currently stored in your browser only.

## Related guides

- [Platform architecture overview](/docs/guides/architecture)
- [Keeping Live Systems in Sync](/docs/features/gitops-reconciliation)
- [Environment Lifecycle](/docs/features/environment-management)
- [One-Click Resource Setup](/docs/features/self-service-provisioning)
