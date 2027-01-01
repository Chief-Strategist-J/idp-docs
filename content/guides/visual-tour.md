---
title: Visual tour & screenshots
summary: Real screenshots of the actual Platform Portal screens organized across the end-to-end journey.
order: 6
updated: 2027-01-01
---

# Platform Portal visual tour

Every screenshot on this page comes directly from the **real Platform Portal** that teams use every day — dark green theme, live navigation categories, and step-by-step action consoles.

> Note: These screens were captured in signed-out preview mode so no private customer or team data is exposed. Since these captures were taken, the portal reorganized major workflows into **vertical-rail hubs** (**Connectors**, **Observability**, **Deployments**, and **Source control**), moved add/edit forms and deployment run details to full pages with a back arrow, and preselected the platform's own cluster on the **Deploy** tab.

## End-to-end portal journey

```mermaid
flowchart LR
    A["1. Connect project space"] --> B["2. Check permissions & safety rules"]
    B --> C["3. Launch via Deployments"]
    C --> D["4. Route visitors & internal traffic"]
    D --> E["5. Watch health, recovery & spend"]
```

> **Real-world example:** Ahead of a product demo, a product manager opens the **Service directory** to confirm who owns the demo app, checks **Policies & safety rules** to make sure nothing is blocked, clicks into **Deployments** to launch the latest approved version, and keeps **Live visibility** open during the presentation for peace of mind.

## Which screen should I open?

Use this quick map to jump straight to the right area based on what you want to accomplish today:

```mermaid
flowchart TD
    Start["What do you want to do today?"] --> G1["Connect a project"]
    Start --> G2["Launch an update"]
    Start --> G3["Check safety and access"]
    Start --> G4["Watch live health and cost"]
    G1 --> S1["Source control, Service directory, and Starter blueprints"]
    G2 --> S2["Deployments, Gradual rollout, Environments, and Traffic routing"]
    G3 --> S3["Policies, Package safety, Permissions, Vault, and Activity log"]
    G4 --> S4["Live visibility, Reliability goals, Rollback, Outages, and Spending"]
```

## Screen map summary by task

| Your goal | Real screens to open | How they help |
| --- | --- | --- |
| **I want to connect a project** | Overview home screen, **Infrastructure → Connectors**, **Source control**, Service directory, Starter blueprints, One-click resource setup | Link cloud accounts, HTTP services, SSH servers, monitoring sources, **Git providers**, and **Docker hosts** in **Connectors**; manage repos on **Source control**'s 6-tab vertical rail |
| **I want to launch an update** | **Delivery → Deployments** (**Quick deploy**, **Manual deploy**, **Live & images**, **SSH servers**), **Decision records**, Gradual rollout options, Syncing approved state, Environments, Infrastructure blueprints, Managed workloads, Service mesh, Traffic routing | Choose a cluster or trusted SSH server, roll updates out smoothly, log governance **Decision records**, and guide customer traffic safely |
| **I want to check safety** | Policies and safety rules, Package safety checks, Team permissions (**Access requests**, **Guest extensions**, role matrix), Sign-in and identity (**Members**, **Org directory**, **Offboarding**), Encrypted vault, Operating rules, Permanent activity log (**Audit timeline**) | Confirm who has access, review temporary guest extensions and access requests, handle offboarding transfers, and inspect chronological audit events |
| **I want to watch live health** | **Observability** (**Logs**, **Compare**, **Explore**, **Signals**, **Monitoring**, **Health & Diagnostics** / **Platform probes**, **Dashboards & Alerts**, **Servers & Agents**, **Mesh**), Reliability goals, **Clusters & Docker** (**Capacity**), **On-call handoff**, Automated rollback, Outage response, Backup and recovery, Spending tracking | Spot slowdowns early, inspect SSH-copied **Server logs** and **Top errors**, track cluster capacity, run **On-call handoff**, and manage team budgets |

## Portal hubs added after the screenshots

| Hub / Area | Vertical-rail or inner tabs shipped in code |
| --- | --- |
| **Infrastructure → Connectors** | **Cloud & HTTP**, **SSH servers** (includes **Rotate SSH key** and trust-gated onboarding checkboxes: **See what is running**, **Collect logs**, **Set up for deployments**), **Monitoring sources**, **Git providers**, and **Docker hosts**. |
| **Observability** | **Logs**, **Compare**, **Explore**, **Signals**, **Monitoring**, **Health & Diagnostics** (with **Platform probes**), **Dashboards & Alerts**, **Servers & Agents** (**Discovery & Apps** with **Application detail** and **Top errors**, **Host monitoring plans**, **Server logs**, **Agents & Collectors**, **Jobs & Audit**), and **Mesh**. *(Note: `ServiceStatusCard` and `/api/v1/observability/views` exist in code/API but are not yet mounted in the portal UI.)* |
| **Delivery → Deployments** | **Quick deploy**, **Manual deploy** (includes **Decision records**), **Live & images**, and **SSH servers**. |
| **Source control** | **Overview & Connections** (links to **Connectors → Git providers**), **Repositories & Branches**, **Commits & Diff Inspector**, **CI/CD Actions Explorer**, **Local Git Console**, and **Webhooks & DLQ**. |
| **Clusters & Docker** | **Kubernetes Cluster** and **Docker Hosts**, including the **Capacity** tab. |
| **IAM, RBAC & Audit** | **Identity integration**: **Members**, **Org directory**, **Offboarding**; **Role-based access control**: **Access requests**, **Guest extensions**, role matrix; **Platform audit trail**: **Audit timeline** view, **Platform events**, and **Keep audit events for (days)**. |
| **Governance, Incidents & Provisioning** | **Decision records** (in **Deployments**), **On-call handoff** (in **Incident management**), and **Priority voting** (in **Self-service provisioning**). |

## Overview & entry screen

The home view displays all platform categories on the left sidebar, quick setup tools along the top bar (**Connect GitHub**, **Connect Infra**, **Dev tools**, **Sign in**), and live readiness status for the active workspace.

![Real Platform Portal home screen](/screenshots/portal-home.png)

## 1. Releasing updates

| Screen | What teams use it for |
| --- | --- |
| **Deployments** | Choose project source, build option, and destination to launch safely |
| **Deployment strategies** | Roll out changes gradually to protect live visitors |
| **Automated rollback** | Pause troubled launches and return to the last healthy version |
| **Keeping live systems in sync** | Align live services with approved plans |
| **Source control** | Connect team project workspaces |

### Deployments

![Real Platform Portal Deployments screen](/screenshots/portal-deployment-orchestrator.png)

### Gradual rollout options

![Real Platform Portal Deployment strategies screen](/screenshots/portal-deployment-strategies.png)

### Automated rollback

![Real Platform Portal Rollback screen](/screenshots/portal-automated-rollback.png)

### Syncing approved state

![Real Platform Portal state sync screen](/screenshots/portal-gitops-reconciliation.png)

### Source control

![Real Platform Portal Source Control screen](/screenshots/portal-source-control-integration.png)

## 2. Traffic & connections

### Service mesh

![Real Platform Portal Service mesh screen](/screenshots/portal-mesh.png)

### Traffic routing

![Real Platform Portal Routing screen](/screenshots/portal-routing.png)

## 3. Hosting & capacity

### Environments

![Real Platform Portal Environments screen](/screenshots/portal-environment-management.png)

### Infrastructure blueprints

![Real Platform Portal Infrastructure screen](/screenshots/portal-infrastructure-as-code.png)

### Managed workloads

![Real Platform Portal Workloads screen](/screenshots/portal-kubernetes-workload-provisioning.png)

### Automatic capacity scaling

![Real Platform Portal Autoscaling screen](/screenshots/portal-autoscaling.png)

### One-click resource setup

![Real Platform Portal Self-service screen](/screenshots/portal-self-service-provisioning.png)

### Server deployments *(screenshot pending)*

Server management is split across its three natural homes: connect and configure SSH hosts under **Infrastructure → Connectors → SSH servers** (including trust-gated **See what is running**, **Collect logs**, and **Set up for deployments** options plus **Rotate SSH key**), deploy and roll back apps under **Delivery → Deployments → SSH servers**, and inspect **Discovery & Apps** (with expandable **Application detail** and **Top errors**), **Host monitoring plans**, **Server logs**, **Agents & Collectors**, and **Jobs & Audit** under **Observability → Servers & Agents**. Read the full guide in [Direct server deployments](/docs/features/server-deployment). Portal screenshots for these reorganized screens have not been captured yet.

## 4. Safety & access

### Policies & safety rules

![Real Platform Portal Policies screen](/screenshots/portal-policy-as-code.png)

### Package safety checks

![Real Platform Portal package safety screen](/screenshots/portal-image-security.png)

### Team permissions

![Real Platform Portal permissions screen](/screenshots/portal-role-based-access-control.png)

### Sign-in & identity

![Real Platform Portal Identity screen](/screenshots/portal-identity-integration.png)

### Encrypted vault

![Real Platform Portal Secrets screen](/screenshots/portal-secrets-management.png)

### Operating rules

![Real Platform Portal operating rules screen](/screenshots/portal-platform-regime.png)

### Permanent activity log

![Real Platform Portal Audit trail screen](/screenshots/portal-platform-audit-trail.png)

## 5. Health, recovery & cost

### Service directory

![Real Platform Portal Service catalog screen](/screenshots/portal-service-catalog.png)

### Starter blueprints

![Real Platform Portal Service templates screen](/screenshots/portal-service-templates.png)

### Live visibility

![Real Platform Portal Observability screen](/screenshots/portal-centralized-observability.png)

### Reliability goals

![Real Platform Portal reliability goals screen](/screenshots/portal-slo-management.png)

### Outage response

![Real Platform Portal Incidents screen](/screenshots/portal-incident-management.png)

### Readiness checks *(moved to Observability)*

Platform readiness checks (**Liveness** and **Readiness**) now live inside **Observability → Health & Diagnostics → Platform probes**.

![Real Platform Portal Health checks screen](/screenshots/portal-health-checks.png)

### Backup and recovery

![Real Platform Portal backup and recovery screen](/screenshots/portal-disaster-recovery.png)

### Spending tracking

![Real Platform Portal Cost allocation screen](/screenshots/portal-cost-allocation.png)
