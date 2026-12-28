---
title: "Environment Lifecycle"
summary: "Create, preview, check, connect, and retire every testing, staging, and live environment from one screen."
order: 10
updated: 2026-12-28
---

# Environment Lifecycle

Open **Environments** in the left menu under **Environments** to manage every stage where your applications run—from short-lived preview spaces to permanent staging and live customer environments. On this screen you can preview the cost band of a new environment before creating it, onboard a Google Cloud project, check whether live environments still match their approved setup, request time-limited cross-environment connections, and safely retire environments you no longer need.

## How the flow works

```mermaid
flowchart LR
    A["Open Environments screen"] --> B["Preview with Dry-run plan"]
    B --> C["Create new or adopt existing"]
    C --> D["Environment reaches Ready"]
    D --> E["Verify posture and check drift"]
    E --> F{"Need cross-env access?"}
    F -->|"Yes"| G["Request time-limited flow"]
    F -->|"No"| H["Retire when finished"]
    G --> H
```

## Step-by-step guide

Use the **Console** tab for daily actions. The **Settings** tab lists the default limits and timing guardrails for environments, **History** shows live records loaded for your team, and **Create & Run** walks through guided setup.

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Console → Preview environment teardown (Google Cloud, platform admin only)** → **Save** | **Cloud DNS project ID**, **DNS managed zone**, and **IAP backend service**. | Tells the platform which Google Cloud web address zone and access gate to clean up automatically when temporary preview spaces are removed. | Settings are saved for automated preview cleanup. Regular team members can skip this card. |
| 2 | **Console → Plan or create environment** → **Dry-run plan** | **Tenant ref** (filled automatically from your sign-in), **Application reference**, **Environment type**, **Mode** (Create new or Adopt existing), and **Allowed regions**. | Previews the environment class, approved regions, and expected cost band without creating anything yet. | A plan banner appears at the top showing the cost band, class, and selected regions so you can confirm before proceeding. |
| 3 | **Console → Plan or create environment** → **Create environment** | Same fields as step 2, after fixing any region warnings. | Registers a brand-new environment or brings an existing one under platform tracking using your chosen type's guardrails. | Your new environment appears in the **Environments** table and moves through states such as Requested, Provisioning, and Ready. |
| 4 | **Console → Onboard Google Cloud project** → **Initialize project** | **Google Cloud project ID** and **Onboarding mode** (Create new project or Attach existing project). | Links the cloud project to your team so environments can run inside it cleanly. | The project is initialized and listed at the bottom of the screen with its current status. |
| 5 | **Console → Environments** table → **Verify**, **Drift**, or **Retire** | The row for the environment you want to check or close (use **Refresh** to reload the list). | **Verify** checks required safety rules, **Drift** checks for unexpected outside changes, and **Retire** safely shuts down an unused environment. | Verification and drift results appear as an alert banner. Choosing **Retire** asks for confirmation, removes workloads and network access, and keeps snapshots. |
| 6 | **Console → Request cross-environment flow** → **Request flow** | **Source environment**, **Target environment**, **Kind** (promotion, shared-service, replication, or read-only-data), and **Time to Live (seconds)** (minimum 60; default 3600, or 1 hour). | Grants controlled, temporary communication between two environments instead of leaving permanent open links. | The request appears in the **Cross-environment flows** table where you can click **Revoke** at any time (after confirming) to cut off active connections. |
| 7 | **Settings** tab (6 settings) | **Environments per tenant** (default 20), **Maximum temporary access duration (seconds)** (default 14400, or 4 hours), **Promotion soak duration (seconds)** (default 300, or 5 minutes), **Static environment readiness deadline (seconds)** (default 1800, or 30 minutes), **Preview environment readiness deadline (seconds)** (default 300, or 5 minutes), and **Drift check interval (seconds)** (default 300, or 5 minutes). | Sets team guardrails for how many environments are allowed, how long elevated access lasts, how long a release must stay stable before promotion, how long startup checks wait, and how often drift is checked. | These preferences are currently saved in your browser only while shared server settings are being connected. |

### Steps 1 to 4 visual: Set up, plan, and onboard environments

![Environments Console showing preview cleanup, plan or create environment, and Google Cloud project onboarding](/screenshots/step-env-1-console.png)

Admins can fill in the **Preview environment teardown** card and click **Save**, while any team member can use **Plan or create environment** (entering **Tenant ref**, **Application reference**, **Environment type**, and **Mode**) or **Onboard Google Cloud project** to safely prepare new workspaces.

### Step 7 visual: Environment limits and timing defaults

![Environments Settings tab showing Limits and Timing options](/screenshots/step-env-2-settings.png)

Review the **Limits** and **Timing** cards on the **Settings** tab to confirm how many environments a team can keep, how long temporary access lasts, and how long startup checks wait before flagging an issue. As noted at the top of the card list, these choices are currently saved in this browser only while shared server settings are still being connected.

## Real-world example

Ahead of a week-long partner integration test, a delivery manager needs a temporary staging space without leaving permanent open links into shared services. She runs Dry-run plan to check the expected cost band and approved regions, creates the environment, and grants a time-limited cross-environment flow set to expire after testing. When the partner wraps up on Friday, she revokes the link and clicks Retire—removing running workloads and network access while keeping snapshots safely on record.

## What happens if something pauses or fails?

```mermaid
flowchart TD
    A["Run Dry-run plan for environment"] --> B{"Selected region allowed for type?"}
    B -->|"No"| C["Pick a region from the suggested list"]
    C --> A
    B -->|"Yes"| D["Click Create environment"]
    D --> E{"Environment reaches Ready?"}
    E -->|"No"| F["Failed needs human or Adoption blocked"]
    F --> G["Click Verify and Drift to review details"]
    E -->|"Yes"| H{"Need temporary cross-env access?"}
    H -->|"Yes"| I["Request flow with Time to Live and Revoke when done"]
    H -->|"No"| J["Click Retire when finished and keep snapshots"]
```

## Frequently asked questions

**What is the difference between Verify, Drift, and Retire?**
Verify checks whether an environment meets required safety rules, Drift flags unexpected outside changes, and Retire shuts down an unused environment cleanly while preserving snapshots.

**Do cross-environment connections stay open permanently?**
No. Every requested flow requires a Time to Live duration so access is temporary by design, and operators can click Revoke at any moment to cut it off early.

**Can we check how expensive a new environment will be before creating it?**
Yes. Dry-run plan previews the environment class, approved regions, and expected cost band without spinning anything up.

## Common mistakes & troubleshooting

- **Region rejected during planning or creation:** Every **Environment type** belongs to a class that allows only specific cloud regions. Pick a region from the suggested list shown directly beneath the **Allowed regions** field—if you switch environment types, double-check that your selected regions still match the new type.
- **No environment types appear in the dropdown:** Environment types must be registered for your organization before you can create an environment. Contact your platform administrator to add one, then click **Refresh**.
- **Unexpected changes flagged or environment stuck:** Use **Verify** to read the exact list of missing safety rules, and use **Drift** to confirm whether something changed outside the platform. If an environment shows Failed needs human or Adoption blocked, review the alert details before retrying or retiring it.

## Real Platform Portal screen

![Real Platform Portal screen for Environment Lifecycle](/screenshots/portal-environment-management.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

**Ready to use** — Environment planning and creation, Google Cloud project onboarding, posture verification, drift checks, environment retirement, cross-environment flow requests and revocation, and admin preview cleanup settings are active in the Console. Values in the **Settings** tab are currently stored in your browser only.

## Related guides

- [Deployment pipeline overview](/docs/guides/deployment-pipeline)
- [Managed App Hosting](/docs/features/kubernetes-workload-provisioning)
- [Role-based access control](/docs/features/role-based-access-control)
- [Cost allocation](/docs/features/cost-allocation)
