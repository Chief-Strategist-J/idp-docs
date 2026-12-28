---
title: Getting started guide
summary: A step-by-step walkthrough for new team members to explore the portal and request their first release.
order: 4
updated: 2026-12-28
---

# Getting started guide

Welcome aboard. You do not need to write any code to find your way around the platform, check the health of a product area, or follow your first update from request to live preview.

## Your first release journey

```mermaid
sequenceDiagram
    actor Member as "New team member"
    participant Portal as "Web portal"
    participant Checks as "Automated safety checks"
    participant Space as "Practice workspace"
    Member->>Portal: "Signs in and chooses a starting kit"
    Portal->>Member: "Shows simple request details to review"
    Member->>Portal: "Submits request for practice release"
    Portal->>Checks: "Runs approval and safety checks"
    Checks-->>Portal: "Confirms everything is ready"
    Portal->>Space: "Starts the service in a safe space"
    Space-->>Portal: "Reports healthy and ready to preview"
    Portal-->>Member: "Shares live status and tracking number"
```

## Step 1 — Get access and sign in

Ask your team lead or operations contact to add your account to the right team group. Behind the scenes, [Sign-in and accounts](/docs/features/identity-integration) and [Team permissions](/docs/features/role-based-access-control) make sure you see the workspaces meant for your role and cannot accidentally change something you did not intend to touch.

## Step 2 — Take a quick tour of the portal

Once signed in, these are the everyday areas you will visit most often:

| Area | What it helps you do |
| --- | --- |
| [Service directory](/docs/features/service-catalog) | See every active product service, its current status, and who owns it |
| [Ready-made starting kits](/docs/features/service-templates) | Pick an approved starting pattern instead of starting from a blank page |
| [Monitoring and visibility](/docs/features/centralized-observability) | Check whether services feel fast, healthy, and steady for customers |
| [Spending visibility](/docs/features/cost-allocation) | Understand what each team or product area costs to keep running |

## Step 3 — Start in a practice workspace

The platform keeps [Separate workspaces](/docs/features/environment-management) for practicing, reviewing, and serving real customers. When trying something for the first time, always choose a practice workspace so you can experiment freely with zero risk to customers.

Using [Self-service requests](/docs/features/self-service-provisioning), you can request a ready-to-use workspace or service without waiting in a long email chain.

## Step 4 — Review the details of your first request

When submitting or reviewing a release in the portal, you only need a handful of plain details:

- **Which team space it belongs to** so permissions and budgets stay tidy.
- **A clear service name** so anyone browsing the directory recognizes it immediately.
- **Which workspace it targets** such as practice or live customer traffic.
- **How many copies should run** so the service stays available if one copy restarts.
- **How fast to roll it out** such as updating a small slice first before everyone sees it.

After you submit the request, the platform gives it a unique tracking number so you can watch every stage live and share updates with stakeholders.

## Where to go next

- Read [How a release goes live](/docs/guides/deployment-pipeline) to understand each check along the way.
- Review [Safety, access, and trust](/docs/guides/security-model) to see how customer data and approvals stay protected.
- Revisit [How the platform fits together](/docs/guides/architecture) for a high-level view of every building block.
