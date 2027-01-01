---
title: Getting started guide
summary: A step-by-step walkthrough for new team members to explore the portal and request their first release.
order: 4
updated: 2027-01-01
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

> **Real-world example:** Maya joined the operations team on Monday and wanted to preview a new welcome page before Friday's announcement. In under 15 minutes, she connected her team's project folder, picked the practice workspace, launched the preview, and watched every safety check turn green — without risking the live customer website or needing anyone to set up special software on her laptop.

## Your first 15 minutes

Here is the calm, realistic pace to expect on your very first visit:

```mermaid
flowchart LR
    T1["Minutes 1 to 3 Sign in and connect GitHub"] --> T2["Minutes 4 to 7 Confirm green health and pick project"]
    T2 --> T3["Minutes 8 to 10 Fill Source, Build, and Target"]
    T3 --> T4["Minutes 11 to 13 Watch safety checks and approvals"]
    T4 --> T5["Minutes 14 to 15 Confirm healthy app in practice space"]
```

## Before you start

Ask your team lead or operations contact to add your account to the right team group so [Sign-in and accounts](/docs/features/identity-integration) and [Team permissions](/docs/features/role-based-access-control) give you access to the right workspaces. When trying something new, always pick a practice workspace first—[Separate workspaces](/docs/features/environment-management) and [Self-service requests](/docs/features/self-service-provisioning) keep experiments safely away from live customers.

## Step 1 — Connect your team's GitHub space

Click **Connect GitHub** in the top bar from any page to open the quick connection box, paste your personal access token, and save it so the platform can find your team's projects without keeping passwords in your browser.

![Top-bar Connect GitHub popover for saving a personal access token](/screenshots/step-quick-connect-github.png)

## Step 2 — Confirm your connection and choose a project

Open **Source control** in the left menu (a six-tab vertical rail: **Overview & Connections**, **Repositories & Branches**, **Commits & Diff Inspector**, **CI/CD Actions Explorer**, **Local Git Console**, and **Webhooks & DLQ**). On **Overview & Connections**, confirm your connection is green in the **Connections Health** card—or click **Manage Git connections in Connectors** to open **Infrastructure → Connectors → Git providers** (which unifies **Cloud & HTTP**, **SSH servers**, **Monitoring sources**, **Git providers**, and **Docker hosts**). Then pick your **Connection / Org**, **Repository**, and **Branch** at the top.

![Source control Overview and Connections screen showing health cards and connection form](/screenshots/step-scm-1-overview.png)

> Screenshot captured before the move to the vertical rail and **Infrastructure → Connectors → Git providers**.

## Step 3 — Fill out Source, Build, and Target to launch

Open **Deployments** in the left menu on the **Deploy** tab, pick your **Repository**, **Branch**, and version under **1. Source & Service**, confirm **Build mode** under **2. Build & Artifact**, and choose your **Service**, **Environment** (pick a practice workspace for your first try), **Cluster** (preselected to the platform's own cluster), **Port**, and optional **Strategy plan** under **3. Target & Rollout**.

> **Portal layout update:** Add and edit forms—as well as deployment run details—now open as full pages with a back arrow instead of pop-up dialogs, and invalid input is marked inline and blocked before submit.

![Deployments screen Deploy tab showing Source and Service, Build and Artifact, and Target and Rollout sections](/screenshots/step-deploy-1-form.png)

Filling these three short cards tells the platform exactly what to build, where to run it safely, and how carefully to roll it out without touching customer traffic. **Delivery → Deployments** uses a single vertical rail (**Quick deploy**, **Manual deploy**, **Live & images**, and **SSH servers**). To deploy to your own Linux server instead of a cluster, connect it under **Infrastructure → Connectors → SSH servers**, then pick **SSH servers** inside **Deployments** ([Direct server deployments](/docs/features/server-deployment)).

## Step 4 — Watch progress and approvals on Build & Run Process

Switch to the **Build & Run Process** tab inside **Deployments** to follow every stage of your launch live, review any items waiting under **Pending approvals**, and check recent results under **Application deployments** (use **Refresh** to pull the latest status).

![Deployments screen Build and Run Process tab showing run status, Pending approvals, and Application deployments](/screenshots/step-deploy-3-process.png)

## Step 5 — Verify your running app under Clusters & Docker

Open **Clusters & Docker** at the top of the left menu, select **Kubernetes Cluster** or **Docker Hosts**, filter by **Namespace**, and check the **Applications** tab to confirm your app is running and healthy (use the **Capacity** tab to inspect cluster capacity)—or click **Create / Register Cluster** if your team has not set up a destination yet.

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
| [Monitoring and visibility](/docs/features/centralized-observability) | Use the **Observability** vertical rail (**Logs**, **Compare**, **Explore**, **Signals**, **Monitoring**, **Health & Diagnostics** / **Platform probes**, **Dashboards & Alerts**, **Servers & Agents**, **Mesh**) |
| [Direct server deployments](/docs/features/server-deployment) | Connect Ubuntu/Debian hosts under **Connectors → SSH servers**, deploy under **Deployments → SSH servers**, and inspect **Server logs**, **Application detail**, and **Top errors** under **Observability → Servers & Agents** |
| **Access, identity & audit** | Manage **Members**, **Org directory**, and **Offboarding** in **Identity integration**; **Access requests**, **Guest extensions**, and the role matrix in **Role-based access control**; and **Audit timeline** in **Platform audit trail** |
| **Governance & incidents** | Review **Decision records** inside **Deployments**, **On-call handoff** inside **Incident management**, and **Priority voting** inside **Self-service provisioning** |
| [Spending visibility](/docs/features/cost-allocation) | Understand what each team or product area costs to keep running |

## Fresh local setup note

If you are setting up a brand-new local database, run `bash scripts/run/dev.sh seed` with values in `.env.seed.local` (keys are listed in `.env.example`). If a deployed app stops after a machine restart, open **Deployments** → run history and click **Start / restart**—platform-built images are rebuilt from their stored commit and `Dockerfile`.

## Where to go next

- Read [How a release goes live](/docs/guides/deployment-pipeline) to understand each check along the way.
- Review [Safety, access, and trust](/docs/guides/security-model) to see how customer data and approvals stay protected.
- Revisit [How the platform fits together](/docs/guides/architecture) for a high-level view of every building block.

## Common first-time questions

**1. Can I accidentally break the live customer site while practicing?**
No. Always select a practice workspace during your first try. Practice workspaces stay strictly separated from live customer areas, and live releases also require extra approvals and safety checks before anything changes for visitors.

**2. What should I do if a check pauses or asks for approval?**
Open the Build and Run Process tab inside Deployments to read the plain-English note next to the paused step. Missing approvals simply wait for a team lead to review and click approve, and missing details tell you exactly what to update before trying again.

**3. Do I need to keep my browser tab open while a launch runs?**
No. Once you submit a launch, the platform carries out the remaining steps automatically behind the scenes. You can close your laptop and return later to review progress, results, and tracking history inside Deployments.
