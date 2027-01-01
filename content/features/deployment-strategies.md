---
title: "Safe Rollout Options"
summary: "Create reusable canary, blue-green, or progressive mesh rollout plans, start controlled releases, and shift or stop live traffic safely."
order: 2
updated: 2027-01-01
---

# Safe Rollout Options

The **Deployment strategies** screen now combines reusable rollout plans and single-application canary rollouts into one page with two tabs: **Rollout strategies** and **App rollouts** (legacy `#rollouts` links redirect straight to the **App rollouts** tab). Instead of switching everyone over in one jump, you can build reusable rollout plans, test a change with a small share of visitors first, watch key measurements, and automatically stop or reverse if problems appear.

## How the flow works

```mermaid
flowchart LR
    A["Create rollout plan"] --> B["Start progressive rollout from a deployment run"]
    B --> C["Initial traffic share sent to new version"]
    C --> D["Wait pause period and check metrics"]
    D --> E{"Within failure threshold?"}
    E -->|"Yes"| F["Promote to next step until Completed"]
    E -->|"No"| G["Abort and shift traffic back safely"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Deployment strategies → Rollout strategies** → **Create rollout plan** | **Plan name**, **Strategy type** (**Canary**, **Blue-Green**, or **Progressive Mesh**), **Initial traffic weight (%)**, **Pause between steps (seconds)**, **Failure threshold**, **Minimum samples**, **Replicas**, and **Metrics** | Saves a reusable recipe defining how fast traffic moves, how many copies run, and when to stop automatically | Clicking **Create plan** saves and automatically selects the plan for starting a rollout (you can also create plans inline from **Deployments** using **+ Create new strategy plan**) |
| 2 | **Deployment strategies → Rollout strategies** → **Start progressive rollout** → **Rollout plan** | Choose a saved plan (or **+ Create new plan**) | Links your release to the safety rules and replica count you created | Prepares the rollout configuration |
| 3 | **Deployment strategies → Rollout strategies** → **Deployment run** (or **Enter workload and image manually**) | A recent deployment run from the dropdown, or manual **Workload name** and **Target image** if released outside the platform | Automatically fills in the workload and exact image so there are no typos (**Taken from the deployment**) | Optional **Migration metadata (optional)** lets you note database or schema compatibility |
| 4 | **Deployment strategies → Rollout strategies** → Click **Start rollout** | Complete plan and target selection | Begins shifting traffic according to the saved steps and watches the configured metrics | The rollout appears in **Progressive rollouts** with live status and traffic percentage |
| 5 | **Deployment strategies → Rollout strategies** → **Progressive rollouts** → **Inspect** | Click **Inspect** on any row (use **Refresh** to update) | Shows full details including workload, target image, status, version, and any error message | Opens the inspection card at the bottom of the screen |
| 6 | **Deployment strategies → App rollouts** tab → Enter **Application ID** → **Load rollouts** | The application identifier and an environment/cluster/namespace target | Manages canary releases for one application on a service-mesh cluster (legacy `#rollouts` links redirect here) | Lists all rollouts for that application and lets you start a new one |
| 7 | **App rollouts** tab → **Inspect** → Adjust traffic or take action | Optional **Reason (required to abort or roll back)** or **Canary traffic (%)** | Gives operators hands-on control to advance, pause, manually adjust traffic (**Set traffic**), abort, or roll back | Updates live split percentages and logs every metric reading and event |

### How to run your first safe rollout

1. **Save a rollout plan:** On the **Deployment strategies → Rollout strategies** tab, complete **Create rollout plan**. Pick **Canary** to test with a small slice of visitors, **Blue-Green** to verify a side-by-side copy before switching, or **Progressive Mesh** to step traffic through the internal traffic network. Enter at least one measurement under **Metrics** (for example, error rate or response time) and click **Create plan**.
2. **Start the rollout:** Under **Start progressive rollout**, pick your saved **Rollout plan** and choose a recent **Deployment run**. Verify the read-only **Taken from the deployment** box, then click **Start rollout**.
3. **Track progress:** Watch the **Progressive rollouts** table for status updates (such as Initializing, Routing step, Analyzing, Paused, Promoting, Completed, Aborting, or Aborted) and current traffic weight. Click **Inspect** to review errors or full details.
4. **Fine-tune an application canary (optional):** Switch to the **App rollouts** tab on **Deployment strategies** (legacy `#rollouts` links redirect straight here), enter your **Application ID**, and click **Load rollouts**. Open any rollout with **Inspect** to see live traffic splits, measured metrics, and event history. To stop or undo a rollout, type a **Reason** first—the **Abort** and **Rollback** buttons stay locked until a reason is entered.

## Real-world example

Maya's storefront team rolls out a redesigned checkout summary during a busy Friday promotion. Rather than switching every shopper at once, she builds a Canary rollout plan that sends a small share of visitors to the new version, pauses between steps, and watches error rates and response speed. When response times creep past the failure threshold on the first wave, the rollout halts before most customers feel it, and Maya enters a short reason to abort and steer all traffic back to the steady release.

## What happens if something pauses or fails?

```mermaid
flowchart TD
    A["Start progressive rollout from saved plan"] --> B["Send initial traffic share to new version"]
    B --> C["Pause and check configured metrics"]
    C --> D{"Within failure threshold?"}
    D -->|"Yes"| E{"Reached full traffic?"}
    E -->|"No"| F["Promote to next traffic step"]
    F --> C
    E -->|"Yes"| G["Rollout marked Completed"]
    D -->|"No"| H["Rollout Paused or Aborting"]
    H --> I["Open Inspect and enter brief Reason"]
    I --> J["Click Abort or Rollback to shift traffic back"]
```

## Frequently asked questions

**How should a team choose between Canary, Blue-Green, and Progressive Mesh?**
Canary sends a small slice of real visitors to the new version first, Blue-Green verifies a full side-by-side copy before switching traffic, and Progressive Mesh gradually steps traffic across the internal network. All three let you stop quickly if measurements slip.

**Why are the Abort and Rollback buttons locked until I type a reason?**
Stopping or reversing a live customer rollout is a significant event. Requiring a brief reason ensures the team always keeps an honest record of what triggered the decision during follow-up reviews.

**Can an operator step in and adjust traffic manually mid-rollout?**
Yes, inside the **App rollouts** tab, operators can inspect live metrics and use Set traffic while the rollout is in a state that allows traffic changes.

## Common mistakes & troubleshooting

- **Cannot start a rollout without a plan:** Every progressive rollout needs a saved plan. If the dropdown says **No plans yet**, choose **+ Create new plan** right inside the list or complete the **Create rollout plan** card on the left.
- **Missing manual fields:** If you do not pick a **Deployment run**, click **Enter workload and image manually** to reveal **Workload name** and **Target image**. Keep manual entry hidden when releasing a deployment run so the platform copies the verified image automatically.
- **Abort or Rollback buttons are disabled:** Inside the **App rollouts** tab, stopping or rolling back requires a brief **Reason** in the text box, and **Set traffic** is only enabled while the rollout is in a state that allows traffic changes.

## Real Platform Portal screen

![Real Platform Portal screen for Safe Rollout Options](/screenshots/portal-deployment-strategies.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records. Captured on 2026-12-28, before the 2027-01-01 consolidation into **Rollout strategies** and **App rollouts** tabs.

## Current status

**Ready to use** — Reusable rollout plans, progressive rollout execution, inspection, inline creation during deployment, and per-application canary traffic controls are active.

## Related guides

- [Deployment pipeline overview](/docs/guides/deployment-pipeline)
- [Release Coordinator](/docs/features/deployment-orchestrator)
- [Traffic Switch & Web Paths](/docs/features/routing)
- [Automatic Safety Rewind](/docs/features/automated-rollback)
