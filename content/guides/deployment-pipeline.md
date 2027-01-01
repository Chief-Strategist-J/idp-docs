---
title: How a release goes live
summary: Follow an update step by step, from the moment a team submits it to steady day-to-day operation.
order: 3
updated: 2027-01-01
---

# How a release goes live

Every update travels through the same five ordered stages overseen by the [Release coordinator](/docs/features/deployment-orchestrator). No stage is skipped, and each one checks its own rules before passing the baton forward.

```mermaid
flowchart LR
    A["Stage 1 Confirm identity"] --> B["Stage 2 Safety checks"]
    B --> C["Stage 3 Careful rollout"]
    C --> D["Stage 4 Safety net"]
    D --> E["Stage 5 Ongoing care"]
```

> **Real-world example:** Suppose your customer support portal adds a faster search box. On launch morning, Stage 1 confirms the right team lead submitted it, Stage 2 scans for missing rules or weaknesses, Stage 3 opens the new search box to a small slice of visitors first, Stage 4 watches for any slowdowns, and Stage 5 tracks speed and costs all week. If slowdowns appear while only a handful of visitors see the new version, the platform pauses and switches right back to the previous version before most customers notice.

## Stage 1 — Confirm who is asking

Before the platform touches anything, it verifies who submitted the request, which team workspace it belongs to, and whether that person has permission to act.

- **Capabilities involved:** [Sign-in and accounts](/docs/features/identity-integration), [Team permissions](/docs/features/role-based-access-control), [Operating rules](/docs/features/platform-regime), and [Connecting team work](/docs/features/source-control-integration).
- **Promise:** If identity or permission cannot be confirmed, the request stops right away.

## Stage 2 — Pre-launch safety checks

Next, automated checkpoints inspect the update for known risks, missing approvals, or readiness problems before anything changes for customers.

- **Capabilities involved:** [Package safety review](/docs/features/image-security), [Safety rules](/docs/features/policy-as-code), [Backup and recovery readiness](/docs/features/disaster-recovery), [Encrypted vault](/docs/features/secrets-management), and [Readiness checks](/docs/features/health-checks).
- **Promise:** If any check finds a problem, the release halts before going live and shares a clear explanation of what needs attention.

## Stage 3 — Careful rollout

Once safety checks pass, the platform prepares the destination workspace, starts the updated service, and guides customer traffic over smoothly using an automated workflow.

- **Capabilities involved:** [Release coordinator](/docs/features/deployment-orchestrator), [Gradual rollout options](/docs/features/deployment-strategies), [Keeping live systems in sync](/docs/features/gitops-reconciliation), [Private service connections](/docs/features/mesh), [Directing customer traffic](/docs/features/routing), [Running live services](/docs/features/kubernetes-workload-provisioning), and [Direct server deployments](/docs/features/server-deployment) (when publishing to your own SSH server).
- **Deployments tabs:** **Delivery → Deployments** groups releases into **Quick deploy**, **Manual deploy** (with **Decision records**), **Live & images**, and **SSH servers**.
- **Cluster selection:** The deploy form includes a **Cluster** picker that preselects the platform's own cluster (other clusters are rejected by the backend). If your team needs a new cluster, **Create new cluster (Google Cloud)** opens a full-page form.
- **Automatic route publishing:** When publishing a service host, approved app route and gateway changes are applied right away when no extra approval is required; changes still waiting for approval are left untouched.
- **Promise:** While a gradual rollout is underway, conflicting manual edits are blocked so the transition stays calm and predictable.

## Stage 4 — Safety net and release pause

Right after the new version starts serving customers, the platform watches closely for signs of trouble. If the update behaves unexpectedly, it steps back quickly to protect customers.

- **Capabilities involved:** [Automatic rollback](/docs/features/automated-rollback).
- **Promise:** During an active recovery, a temporary pause holds back new releases until the service is steady again.

![Continuous health and steady service operations](/images/flow-operations-health.png)

## Stage 5 — Ongoing care and visibility

After a release settles in, day-to-day stewardship takes over so teams can spot trends, plan budgets, and keep customer expectations met.

- **Capabilities involved:** [Automatic capacity adjustment](/docs/features/autoscaling), [Monitoring and visibility](/docs/features/centralized-observability), [Reliability goals](/docs/features/slo-management), [Issue response](/docs/features/incident-management), [Spending visibility](/docs/features/cost-allocation), and [Activity log](/docs/features/platform-audit-trail).
- **Promise:** Sensitive changes and approvals are saved in a permanent, tamper-resistant activity log.

## Real screen preview

![Real Platform Portal Deployments screen showing Source, Build, and Target rollout steps](/screenshots/portal-deployment-orchestrator.png)

> Note: This screenshot was captured on 2026-12-28, before the 2027-01-01 tabbed **Deployments** layout (**Quick deploy**, **Manual deploy**, **Live & images**, and **SSH servers**).

## Detailed decision table across all five stages

| Stage | Question asked | If approved (Pass) | If blocked (Stop) |
| --- | --- | --- | --- |
| 1. Confirm who is asking | Is this person signed in and allowed to touch this workspace? | Moves directly to pre-launch safety checks. | Request stops immediately; nothing is changed. |
| 2. Pre-launch safety checks | Are packages clean, rules satisfied, vault locked, and systems ready? | Locks in the approved plan and prepares launch. | Launch pauses and lists every item that needs attention. |
| 3. Careful rollout | Is the new version responding reliably as traffic shifts over? | Gradually completes the switch to all visitors. | Keeps the healthy previous version serving traffic. |
| 4. Safety net & pause | Did customer experience dip or trigger an alert? | Clears the release as steady and healthy. | Holds further releases and guides the team back to safety. |
| 5. Ongoing care | Is the service fast, available, logged, and within budget? | Scales smoothly with demand and updates reports. | Alerts the owning team with what changed and when. |

## What if something goes wrong?

- **Before launch:** The release pauses with a plain-language reason. Nothing in the live environment is changed.
- **During rollout:** The platform keeps the healthy version running and guides you through rolling back or pausing further releases.
- **After launch:** Alerts notify the right team, dashboards highlight what changed, and the activity log shows who approved the update and when.
- **Starting again after a stop or restart:** In **Deployments** run history, clicking **Start / restart** rebuilds a platform-built image from the stored commit and `Dockerfile` if the old image is no longer on the cluster, then replaces the running version.

## How the platform pauses and recovers

Whenever any stage spots missing approval, a failed rule, or live trouble, the platform follows a calm, predictable recovery path instead of guessing:

```mermaid
flowchart TD
    S["Release stage runs"] --> Q{"Did the stage pass every check?"}
    Q -->|"Yes"| N["Move forward to the next stage"]
    Q -->|"Paused before launch"| P["Stop before live service changes"]
    P --> E1["Share plain-English reason and checklist"]
    E1 --> F1["Team fixes the item and resubmits safely"]
    F1 --> S
    Q -->|"Trouble spotted during rollout"| R["Keep healthy previous version serving visitors"]
    R --> H["Pause new releases for this service"]
    H --> E2["Alert owning team with what changed"]
    E2 --> F2["Team verifies fix and clears pause"]
    F2 --> S
    Q -->|"Slowdown after launch"| M["Send alert and highlight recent change"]
    M --> B["Option to step back to last steady version"]
    B --> H
```
