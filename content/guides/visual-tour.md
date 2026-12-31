---
title: Visual tour & screenshots
summary: Real screenshots of the actual Platform Portal screens organized across the end-to-end journey.
order: 6
updated: 2026-12-30
---

# Platform Portal visual tour

Every screenshot on this page comes directly from the **real Platform Portal** that teams use every day — dark green theme, live navigation categories, and step-by-step action consoles.

> Note: These screens were captured in signed-out preview mode so no private customer or team data is exposed. Once signed in, live service details and history appear inside each console. Since these captures were taken, add and edit forms and deployment run details moved to full pages with a back arrow instead of pop-up dialogs, and the **Deploy** tab gained a **Cluster** picker preselecting the platform's own cluster.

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
| **I want to connect a project** | Overview home screen, Source control, Service directory, Starter blueprints, One-click resource setup | Link your team's project workspace, pick an approved starting pattern, register ownership, and request basic resources |
| **I want to launch an update** | Deployments, Gradual rollout options, Syncing approved state, Environments, Infrastructure blueprints, Managed workloads, Service mesh, Traffic routing | Choose the right workspace, roll updates out smoothly, keep live plans aligned, and guide customer traffic safely |
| **I want to check safety** | Policies and safety rules, Package safety checks, Team permissions, Sign-in and identity, Encrypted vault, Operating rules, Permanent activity log | Confirm who has access, review automated rule checks, keep passwords locked away, and verify complete approval history |
| **I want to watch live health** | Live visibility, Reliability goals, Automatic capacity scaling, Automated rollback, Outage response, Readiness checks, Backup and recovery, Spending tracking | Spot slowdowns early, keep steady capacity, step back safely if needed, prepare backups, and track team budgets |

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

Open **Infrastructure → Server deployments** (or manage server connections inside **Connectors**) to register SSH hosts, confirm fingerprints, install Docker and a web server, manage DNS and HTTPS certificates, and deploy or roll back apps. Read the full guide in [Direct server deployments](/docs/features/server-deployment). A portal screenshot for this newly added screen has not been captured yet.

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

### Readiness checks

![Real Platform Portal Health checks screen](/screenshots/portal-health-checks.png)

### Backup and recovery

![Real Platform Portal backup and recovery screen](/screenshots/portal-disaster-recovery.png)

### Spending tracking

![Real Platform Portal Cost allocation screen](/screenshots/portal-cost-allocation.png)
