---
title: "Keeping Live Systems in Sync"
summary: "Trigger on-demand syncs, preview drift before changing live apps, and roll out approved revisions across cluster rings safely."
order: 3
updated: 2026-12-30
---

# Keeping Live Systems in Sync

The **GitOps Reconciliation** screen makes sure your running applications match the approved setup saved by your team. From here, you can trigger a sync for a single application (with an optional preview mode), inspect whether live resources have drifted out of line, and roll out an approved version step by step across deployment rings such as Canary, Staging, and Production waves.

## How the flow works

```mermaid
flowchart LR
    A["Approved revision saved"] --> B["Trigger sync or run fleet rollout"]
    B --> C{"Dry run enabled?"}
    C -->|"Yes"| D["Preview changes without modifying live apps"]
    C -->|"No"| E["Compare approved setup to live environment"]
    E --> F{"In sync?"}
    F -->|"Yes"| G["Marked Synced and Healthy"]
    F -->|"No"| H["Apply updates or flag Drift detected"]
    H --> I["Use Drift diff to review differences"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **GitOps Reconciliation** → **Trigger GitOps reconciliation** → Fill **Service ID**, **Application name**, **Target revision** | Catalog service ID, application name, and the branch, tag, or commit version to match | Identifies exactly which running application should align with which approved version | Prepares the sync request |
| 2 | **Trigger GitOps reconciliation** → Optional toggles **Prune orphaned resources** and **Dry run** | Decide whether extra resources removed from your plan should be deleted, and whether to preview first (**Dry run** starts **on** by default) | **Dry run** starts switched on so changing the live cluster is always an explicit choice; **Prune** keeps old leftovers from lingering | Applies your chosen safety guardrails when you trigger the sync |
| 3 | **Trigger GitOps reconciliation** → Click **Trigger sync** | Signed-in session and completed fields | Starts a reconciliation task right away | Displays a confirmation message and refreshes the **Reconciliations** table |
| 4 | **Fleet ring rollout** → Fill **Application name**, **Target revision**, **Cluster**, **Ring**, **Namespace**, **Project** → Click **Run fleet rollout** | Target application, revision, destination cluster, ring (**CANARY**, **STAGING**, **PROD_WAVE_1**, or **PROD_WAVE_2**), hosting area, and project name | Promotes an approved version across rings in controlled waves and halts early if a wave fails | Displays a summary alert showing how many targets were checked and whether the rollout halted |
| 5 | **Reconciliations** table → Review **Sync phase** and **Health** (use **Refresh** or **Load more**) | None | Shows at a glance whether each app is Pending, Syncing, Synced, Failed, Drift detected, or Rolling back—and its health status | Keeps your team aware of any out-of-sync or degraded apps |
| 6 | **Reconciliations** table → Click **Drift diff** on any row | The reconciliation entry you want to inspect | Checks whether the live environment matches the approved setup and whether automatic sync is allowed | Opens a **Drift diff** banner showing total drift count, ignored items, and auto-sync eligibility |

### Checking and fixing drift in plain steps

1. **Review the table first:** Open **GitOps Reconciliation** and check the **Reconciliations** table for any row showing **DRIFT_DETECTED**, **FAILED**, or a **DEGRADED** health badge.
2. **Inspect drift:** Click **Drift diff** on that row. Read the banner at the bottom to see how many differences were found, how many are intentionally ignored, and whether auto-sync is eligible.
3. **Preview before applying:** To test a fix safely, enter **Service ID**, **Application name**, and **Target revision** under **Trigger GitOps reconciliation** (leaving **Dry run** switched on—its default state) and click **Trigger sync**.
4. **Apply the sync:** When ready to update the live app, turn **Dry run** off explicitly (only turn **Prune orphaned resources** on if you are sure removed items should be deleted) and click **Trigger sync**.
5. **Promote across rings:** When rolling out a verified revision across multiple environments, use **Fleet ring rollout**, starting with **CANARY** before moving to **STAGING**, **PROD_WAVE_1**, and **PROD_WAVE_2**.

## Real-world example

After a weekend incident where an on-call teammate made a temporary manual tweak to a payment notification app, the operations lead opens GitOps Reconciliation on Monday morning and spots a Drift detected badge in the table. She clicks Drift diff to see how many items differ from the approved setup, runs Trigger sync with Dry run switched on to preview the fix safely, and then applies the sync with pruning turned off. The app returns cleanly to Synced and Healthy with no accidental deletions.

## What happens if something pauses or fails?

```mermaid
flowchart TD
    A["Trigger sync or run Fleet ring rollout"] --> B{"Dry run enabled?"}
    B -->|"Yes"| C["Preview differences with no live changes"]
    B -->|"No"| D["Compare live app against approved revision"]
    D --> E{"Sync and health checks pass?"}
    E -->|"Yes"| F["Marked Synced and Healthy"]
    E -->|"No"| G["Drift detected, Failed, or Halted"]
    G --> H["Click Drift diff to inspect gap count"]
    H --> I["Resolve issue before re-syncing or next ring wave"]
```

## Frequently asked questions

**Is it safe to click Trigger sync just to see what would change?**
Yes. **Dry run** starts switched **on** by default, so clicking **Trigger sync** previews what differs without modifying any running application until you explicitly turn **Dry run** off.

**When should we turn on Prune orphaned resources?**
Only when you are certain that extra items removed from your approved setup are no longer needed. Leaving pruning off by default protects your team from accidentally deleting live resources.

**What does it mean if a fleet ring rollout says Halted: Yes?**
The rollout stopped on purpose after a wave hit a sync or health problem so the issue would not spread into later production waves. Fix the flagged cluster first, then continue to the next ring.

## Common mistakes & troubleshooting

- **Unexpectedly deleting live items:** Leave **Prune orphaned resources** switched off unless you have confirmed that removed resources are no longer needed. Always run with **Dry run** enabled first when unsure.
- **Fleet rollout halted early:** If the summary banner reports **Halted: Yes**, check which ring stopped the rollout and resolve that cluster's sync or health issue before running the next production wave.
- **No reconciliations visible:** Confirm you are signed in and click **Refresh**. If you have many records, use **Load more** at the bottom of the table to see older entries.

## Real Platform Portal screen

![Real Platform Portal screen for Keeping Live Systems in Sync](/screenshots/portal-gitops-reconciliation.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

**Ready to use** — Manual reconciliation triggers, dry-run previews, orphan pruning, drift diff checks, and fleet ring rollouts are active.

## Related guides

- [Deployment pipeline overview](/docs/guides/deployment-pipeline)
- [Code Home Connections](/docs/features/source-control-integration)
- [Managed App Hosting](/docs/features/kubernetes-workload-provisioning)
- [Automatic Safety Rewind](/docs/features/automated-rollback)
