---
title: How the platform fits together
summary: A plain-English tour of the main building blocks behind the platform and how they cooperate.
order: 2
updated: 2026-12-28
---

# How the platform fits together

Think of the platform like a well-organized town hall. There is one friendly front desk where teams make requests, specialized rooms behind the scenes that handle safety checks and scheduling, a locked vault for sensitive items, and a permanent record book that notes every decision.

Because each part has one focused job, teams get a simple experience on the surface while dependable work happens automatically underneath.

## The big picture

```mermaid
flowchart TD
    A["People using the web portal"] --> B["Front door and request coordinator"]
    B --> C["Release and workflow runner"]
    B --> D["Safety and approval checks"]
    B --> E["Health and activity tracking"]
    C --> F["Live customer services"]
    D --> G["Encrypted vault"]
    E --> H["Shared record book"]
    C --> H
```

## Main building blocks

| Part of the platform | Everyday role |
| --- | --- |
| **Web portal** | The visual dashboard where people browse services, follow release progress, and check live health. |
| **Front door and request coordinator** | Receives every request, confirms who is asking, and sends the request to the right area. |
| **Release and workflow runner** | Carries out multi-step launches in order, remembers where it is, and retries safely if a step hits a temporary bump. |
| **Update collector** | Watches for approved team updates and prepares them so they are ready for safety checks. |
| **Encrypted vault** | Locks away passwords, access keys, and other sensitive details so they are never left sitting in plain sight. |
| **Shared record book** | Stores each team's settings, service details, and history in separate, protected spaces. |
| **Event messenger** | Passes timely updates between areas so everyone reacts quickly without slowing down the front desk. |
| **Live dashboards** | Gather health signals, reliability progress, and cost summaries into one readable view. |

## Real screen preview

![Real Platform Portal screen showing managed hosting and workspace navigation](/screenshots/portal-kubernetes-workload-provisioning.png)

## How each piece hands off to the next

| Stage | Area responsible | Input it expects | What it passes forward |
| --- | --- | --- | --- |
| Entry & sign-in | Sign-in, permissions, and operating rules | A person or team submitting a request | A verified identity with approved scope |
| Safety gate | Package review, safety rules, vault, and readiness | The proposed update and locked credentials | A clear green light or plain list of fixes |
| Launch & traffic | Release coordinator, hosting, and traffic routing | An approved update ready for visitors | A running service reachable at the right address |
| Recovery & watch | Rollback guard, live visibility, reliability, and spend | Ongoing performance and change activity | Alerts, steady uptime, and transparent cost reports |

## Why separate building blocks matter

Instead of tangling every feature into one giant knot, each capability works inside its own clear boundary:

- **Easier to understand.** You can read about [Ready-made starting kits](/docs/features/service-templates) without needing to memorize how [Automatic rollback](/docs/features/automated-rollback) works.
- **Safer to change.** Updating how spending is tracked does not accidentally disturb how customer traffic is directed.
- **Explicit handoffs.** Whenever one area needs help from another, it asks through a clearly agreed doorway rather than reaching inside another area's private records.

## Keeping track of everything in one place

For day-to-day clarity, three areas tie the whole experience together:

- The [Service directory](/docs/features/service-catalog) lists what exists, who owns it, and where to go if you have a question.
- [Separate workspaces](/docs/features/environment-management) keep practice, review, and live customer areas neatly divided.
- The [Activity log](/docs/features/platform-audit-trail) keeps an honest timeline of important actions and approvals.

## Where to read next

- Follow a single update step by step in [How a release goes live](/docs/guides/deployment-pipeline).
- Learn how approvals and privacy work in [Safety, access, and trust](/docs/guides/security-model).
- Walk through your first visit in the [Getting started guide](/docs/guides/quick-start).
