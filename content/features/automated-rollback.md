---
title: "Automatic Safety Rewind"
summary: "Undo a bad release, verify the exact version being restored, track recovery step by step, and reset release freezes with a logged root cause."
order: 4
updated: 2026-12-28
---

# Automatic Safety Rewind

The **Automated rollback** screen is your emergency brake when a software release misbehaves. You can pick a recent successful deployment (or enter release details manually), preview exactly what will change, move live traffic back to the last working version, and follow every recovery step until the team confirms everything is healthy again.

## How the flow works

```mermaid
flowchart LR
    A["Problem spotted in a release"] --> B["Select deployment and preview What will change"]
    B --> C["Choose Reason, Rollout phase, and confirm"]
    C --> D["Move traffic to good version and drain bad version"]
    D --> E["Open revert pull request"]
    E --> F["Confirm revert is live after sync"]
    F --> G["Reset breaker with root cause"]
```

## Step-by-step guide

The **Automated rollback** screen includes the main **Roll back now** form alongside status tracking, recent rollback history, and tenant rollback settings.

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Roll back now** → **Select target deployment** → **Deployment** | Pick a recent successful deployment from the dropdown | Finds the service, environment, running version, and previous good version automatically | Shows **What will change** with **Running now** and **Will be restored** side by side |
| 2 | **Roll back now** → Optional **Enter the details manually** | **Service** (or **+ Create new service**), **Rollout ID**, **Bad commit**, and **Good commit** | Used only when undoing a release that was not deployed through the platform | Reveals **1. What is broken?** and **2. Which versions?** sections |
| 3 | **Roll back now** → **Why, and when?** → **Reason** & **Rollout phase** | A reason category (or **+ Create new reason** with **Reason code**, **Reason name**, **Category**) and whether the release is **During the canary** or **After full release** | Logs why the undo happened and sets the right safety checks for partial vs. full rollouts | Optional **Notes (optional)** adds extra context for the on-call review |
| 4 | **Roll back now** → Toggle **The old version can read data written by the new one** | Confirmation that older software can safely read newer data | Required when rolling back **After full release** so customer data is not broken by an older app version | Unlocks the **Roll back** button once all required details are valid |
| 5 | **Roll back now** → Click **Roll back** → **Confirm rollback** | Final review of the service, current version, and target version | Prevents accidental clicks from moving live production traffic | Starts the rollback, logs it in **Recent rollbacks**, and switches tracking live |
| 6 | **Status** timeline → **Showing rollback** dropdown | Pick which rollback to monitor (latest is selected automatically) | Guides your team through 6 clear recovery steps and refreshes every 5 seconds while running | Tracks moving traffic, draining the bad version, opening the revert pull request, syncing, and unfreezing |
| 7 | **Status** timeline → **Confirm revert is live** | **Merged commit** and toggle **The rollout is healthy** | Confirms the approved fix was merged and synced cleanly before closing recovery | Advances the timeline to the root-cause step |
| 8 | **Status** timeline → **Reset breaker** (or **This rollback was not needed**) | **Root cause** explanation (or reason it was a false alarm) | Documents what happened and lifts any temporary release freeze so teams can deploy again | Records your name as the approver and allows fresh deployments |
| 9 | **History** → **Recent rollbacks** & **Settings** | Review past rollbacks, open linked revert pull requests, or update tenant rules | Gives leaders and operators a complete audit trail and configurable rollback limits | Settings changes save with a confirmation notice |

### Undoing a bad release safely

1. **Select the bad release:** On **Roll back now**, pick the failing release under **Deployment**. Wait a moment while the portal checks the previous good version and displays **What will change**.
2. **Confirm there is a target:** If the portal warns that there is no earlier good version to go back to, you will need to fix the issue forward with a new release instead.
3. **Document why and when:** Pick a **Reason**, choose **During the canary** or **After full release**, and add any helpful **Notes (optional)**. If rolling back after a full release, confirm **The old version can read data written by the new one**.
4. **Confirm the undo:** Click **Roll back**, double-check the popup showing which version traffic moves away from and which version it returns to, then click **Confirm rollback**.
5. **Follow recovery to the end:** Switch to the status timeline to watch progress. Once the revert pull request is merged and synced, click **Confirm revert is live**, confirm **The rollout is healthy**, and finish by clicking **Reset breaker** with a clear root cause.

#### Console — Roll back now & Status

On **Roll back now**, pick the failing release under **Deployment** (or click **Enter the details manually** if it was launched outside the portal), then complete **Why, and when?** by choosing a **Reason**, selecting **During the canary** or **After full release**, and adding **Notes (optional)**. Reviewing these details before moving traffic protects customers from accidental undos and keeps a clear incident record while you follow the live recovery status.

![Automated rollback Roll back now tab showing the readiness bar, Select target deployment dropdown, Enter the details manually button, and Why, and when? form](/screenshots/step-rollback-1-console.png)

#### Settings tab

Open **Settings** and use **Find in 23 settings...** to review the **When to roll back** limits, including **Error rate increase**, **Latency ratio**, **Minimum samples**, and **Saturation ceiling**, with each allowed maximum or minimum noted right underneath. Setting thoughtful guardrails here helps the portal catch trouble early and stop a risky release before more users feel the impact.

![Automated rollback Settings tab showing the filter box and When to roll back threshold controls with allowed limits](/screenshots/step-rollback-2-settings.png)

## Real-world example

Ten minutes after a full release of an order-tracking update, customer support notices delayed status emails. The on-call manager opens Automated rollback, selects the latest deployment, checks Running now side by side with Will be restored, and confirms the older version can safely read newer data. After clicking Confirm rollback, traffic moves back to the proven version right away; once the revert pull request merges and syncs, she confirms the revert is live and resets the safety breaker with the root cause documented for the post-incident review.

## What happens if something pauses or fails?

```mermaid
flowchart TD
    A["Select failing deployment on Roll back now"] --> B{"Earlier good version available?"}
    B -->|"No"| C["Deploy a fixed version forward instead"]
    B -->|"Yes"| D{"Rolling back after full release?"}
    D -->|"Yes"| E["Confirm old version can read newer data"]
    D -->|"No"| F["Proceed with canary rollback checks"]
    E --> G["Click Roll back and Confirm rollback"]
    F --> G
    G --> H["Move traffic back and open revert pull request"]
    H --> I{"Revert merged and rollout healthy?"}
    I -->|"No"| J["Keep investigating while release freeze stays active"]
    I -->|"Yes"| K["Confirm revert is live and Reset breaker with root cause"]
```

## Frequently asked questions

**Why do we have to confirm that the old version can read data written by the new one?**
Rolling back software after a full release does not undo customer data already saved. That check prevents an older version from crashing or misreading newer records once traffic returns to it.

**Why are fresh deployments still paused even after customers look healthy?**
A safety freeze intentionally stays active until someone closes the recovery loop by clicking Reset breaker and recording the root cause. That stops another team from accidentally re-deploying the same broken change before the lesson is captured.

**What if a release fails on its very first deployment?**
Because there is no earlier good version to restore, the portal flags that a rollback target is unavailable. In that situation, the fastest safe path is to ship a corrected version forward.

## Common mistakes & troubleshooting

- **Roll back button stays disabled:** Check three things: you are signed in, a **Reason** is selected, and (for **After full release**) the switch **The old version can read data written by the new one** is turned on.
- **No earlier good version available:** A first-time deployment has nothing earlier to restore. In that case, deploy a fixed version instead of rolling back.
- **Manual details do not match a selected deployment:** If you picked a deployment from the dropdown, let the platform fill in the service and versions automatically instead of typing them manually.
- **Deploys still blocked after recovery:** Even after traffic is healthy, a safety freeze may stay on until someone clicks **Reset breaker** in the status timeline and records the root cause.

## Real Platform Portal screen

![Real Platform Portal screen for Automatic Safety Rewind](/screenshots/portal-automated-rollback.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

**Partially available — automatic recovery still being strengthened.** Guided rollback selection, preview, confirmation, recovery timelines, history, breaker resets, and revert confirmation are active; additional automated recovery safeguards are continuing to mature.

## Related guides

- [Deployment pipeline overview](/docs/guides/deployment-pipeline)
- [Release Coordinator](/docs/features/deployment-orchestrator)
- [Safe Rollout Options](/docs/features/deployment-strategies)
- [Incident management](/docs/features/incident-management)
