---
title: Visual tour & screenshots
summary: Real screenshots of the actual Platform Portal screens organized across the end-to-end journey.
order: 6
updated: 2026-12-28
---

# Platform Portal visual tour

Every screenshot on this page comes directly from the **real Platform Portal** that teams use every day — dark green theme, live navigation categories, and step-by-step action consoles.

> Note: These screens were captured in signed-out preview mode so no private customer or team data is exposed. Once signed in, live service details and history appear inside each console.

## End-to-end portal journey

```mermaid
flowchart LR
    A["1. Connect project space"] --> B["2. Check permissions & safety rules"]
    B --> C["3. Launch via Deployments"]
    C --> D["4. Route visitors & internal traffic"]
    D --> E["5. Watch health, recovery & spend"]
```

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
