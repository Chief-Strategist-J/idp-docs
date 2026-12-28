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

## Before you start

Ask your team lead or operations contact to add your account to the right team group so [Sign-in and accounts](/docs/features/identity-integration) and [Team permissions](/docs/features/role-based-access-control) give you access to the right workspaces. When trying something new, always pick a practice workspace first—[Separate workspaces](/docs/features/environment-management) and [Self-service requests](/docs/features/self-service-provisioning) keep experiments safely away from live customers.

## Step 1 — Connect your team's GitHub space

Click **Connect GitHub** in the top bar from any page to open the quick connection box, paste your personal access token, and save it so the platform can find your team's projects without keeping passwords in your browser.

![Top-bar Connect GitHub popover for saving a personal access token](/screenshots/step-quick-connect-github.png)

## Step 2 — Confirm your connection and choose a project

Open **Source control** in the left menu to confirm your connection is green in the **Connections Health** card, then pick your **Connection / Org**, **Repository**, and **Branch** at the top—or paste a project link under **Connect source control provider** and click **Detect** to pre-fill the form.

![Source control Overview and Connections screen showing health cards and connection form](/screenshots/step-scm-1-overview.png)

## Step 3 — Fill out Source, Build, and Target to launch

Open **Deployments** in the left menu on the **Deploy** tab, pick your **Repository**, **Branch**, and version under **1. Source & Service**, confirm **Build mode** under **2. Build & Artifact**, and choose your **Service**, **Environment** (pick a practice workspace for your first try), **Port**, and optional **Strategy plan** under **3. Target & Rollout**.

![Deployments screen Deploy tab showing Source and Service, Build and Artifact, and Target and Rollout sections](/screenshots/step-deploy-1-form.png)

Filling these three short cards tells the platform exactly what to build, where to run it safely, and how carefully to roll it out without touching customer traffic.

## Step 4 — Watch progress and approvals on Build & Run Process

Switch to the **Build & Run Process** tab inside **Deployments** to follow every stage of your launch live, review any items waiting under **Pending approvals**, and check recent results under **Application deployments** (use **Refresh** to pull the latest status).

![Deployments screen Build and Run Process tab showing run status, Pending approvals, and Application deployments](/screenshots/step-deploy-3-process.png)

## Step 5 — Verify your running app under Clusters & Docker

Open **Clusters & Docker** at the top of the left menu, select **Kubernetes Cluster** or **Docker Hosts**, filter by **Namespace**, and check the **Applications** tab to confirm your app is running and healthy—or click **Create / Register Cluster** if your team has not set up a destination yet.

![Clusters and Docker screen Applications tab showing namespace selector and cluster actions](/screenshots/step-cluster-1-apps.png)

The notice stating the cluster could not be read only appears because no live backend is connected during preview capture; once signed in to a running platform, you will see your active apps, health status, and quick **Refresh** controls here.

## Step-by-step practice checklist

| Step | Action you take | What the platform does | How you know it worked |
| --- | --- | --- | --- |
| 1 | Click **Connect GitHub** in the top bar | Stores your access token safely in Secrets | Your team's GitHub connection is ready to use |
| 2 | Open **Source control** and choose a project | Verifies connection health and lists your branches | **Connections Health** shows active and your project is selected |
| 3 | Fill out the **Deploy** tab and launch | Builds your app and runs automated safety checks | You are taken to track the live run |
| 4 | Watch **Build & Run Process** | Guides approvals and rollout stages step by step | All stages complete and your release shows ready |
| 5 | Open **Clusters & Docker** → **Applications** | Displays running apps in your chosen workspace | Your new app appears steady and healthy |

## Everyday areas to explore next

| Area | What it helps you do |
| --- | --- |
| [Service directory](/docs/features/service-catalog) | See every active product service, its current status, and who owns it |
| [Ready-made starting kits](/docs/features/service-templates) | Pick an approved starting pattern instead of starting from a blank page |
| [Monitoring and visibility](/docs/features/centralized-observability) | Check whether services feel fast, healthy, and steady for customers |
| [Spending visibility](/docs/features/cost-allocation) | Understand what each team or product area costs to keep running |

## Where to go next

- Read [How a release goes live](/docs/guides/deployment-pipeline) to understand each check along the way.
- Review [Safety, access, and trust](/docs/guides/security-model) to see how customer data and approvals stay protected.
- Revisit [How the platform fits together](/docs/guides/architecture) for a high-level view of every building block.
