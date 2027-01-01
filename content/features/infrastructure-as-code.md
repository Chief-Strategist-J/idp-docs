---
title: "Shared Cloud Blueprints"
summary: "Connect cloud accounts, register blueprint repositories, preview cost and policy impact, approve changes, and resolve drift."
order: 9
updated: 2027-01-01
---

# Shared Cloud Blueprints

Open **Infrastructure as code** under **Infrastructure** in the left menu to safely plan, check, approve, and track changes to underlying cloud resources such as storage, networks, and databases. You also use **Connectors** under **Infrastructure** to link your cloud accounts and verify who approves each connection. Together, these screens give your team a clear cost preview, automatic policy checks, drift detection, and cost-saving suggestions before anything changes in the cloud.

## How the flow works

```mermaid
flowchart LR
    A["Verify cloud and repo links"] --> B["Select module and inputs"]
    B --> C["Preview plan and cost delta"]
    C --> D["Create infrastructure run"]
    D --> E{"Needs approval?"}
    E -->|"Yes"| F["Reviewer clicks Approve"]
    E -->|"No"| G["Resources updated"]
    F --> G
    G --> H["Review savings and drift alerts"]
```

## Step-by-step guide

Most daily work happens on the **Console** tab of **Infrastructure as code**, with account setup on **Connectors**. The **Settings** tab displays team guardrail defaults, **History** shows recorded modules, runs, resources, cost, and savings, and **Create & Run** offers guided steps.

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Infrastructure → Connectors** (vertical rail: **Amazon Web Services**, **Google Cloud**, **Microsoft Azure**, **HTTP service**, **SSH servers**, **Monitoring sources**, **Git providers**, **Docker hosts**) | Select a provider/category in the left rail. For cloud accounts, enter account/project details and **Default region** / **Allowed regions (comma separated)**. For an HTTP service, provide its encrypted address, health check path, bearer token, and optional key address. Use **SSH servers**, **Monitoring sources**, **Git providers**, and **Docker hosts** to connect non-cloud integrations in the same hub. | Centralizes every external connection in one place using trusted identity federation or vaulted write-only secrets (no duplicate connection forms across pages). | Cloud connections wait for a different administrator to click **Approve** under **Approvals and allowed hosts**. Once approved, click **Test connection** to verify identity. Administrators also manage **Allowed hosts for HTTP tokens** on this screen. |
| 2 | **Infrastructure as code → Console → Source control & IaC repository** → **Verify connections** & **Register IaC repository** | An active **GitHub / GitLab connection**, **Owner or group**, **Repository name**, and **Branch policy** (pull-request only or direct allowed). | Confirms the platform can propose blueprint changes to an approved infrastructure repository with pull-request protection. | The repository appears in the table showing its provider, default branch, branch policy, purpose, and active status. |
| 3 | **Infrastructure as code → Console → Tenant Infrastructure as Code cost posture** | Read-only banner at the top of the screen. | Shows **Estimated monthly**, **Budget**, **Headroom**, and a **Budget warning** badge before you request new cloud spending. | Helps you decide whether to resize a request or adjust your monthly budget first. |
| 4 | **Infrastructure as code → Console → Plan & request infrastructure run** → **Preview plan** | **Cloud** (Google Cloud or Amazon Web Services), **Environment**, approved catalog **Module**, **Version**, **Size class**, and **Region**. | Estimates how many resources will be added, changed, or destroyed, calculates the monthly cost change, and checks company policy rules without making changes. | A preview banner appears with Add, Change, and Destroy counts, the change class, and whether policy checks passed. |
| 5 | **Infrastructure as code → Console → Plan & request infrastructure run** → **Create run** | Same fields as step 4, once you are happy with the preview. | Submits the blueprint change into the tracked run queue. | The run appears in **Infrastructure as Code runs** with its status and monthly cost delta. Runs waiting on budget or reviewer sign-off show an **Approve** button; active queued runs show **Cancel**. |
| 6 | **Infrastructure as code → Console → Budget & approval threshold settings** → **Save settings** | **Monthly budget (United States Dollars)** and **Approval threshold (United States Dollars)**. | Saves your team's live soft monthly ceiling and the cost-increase amount that requires explicit approval before changes apply. | Saved directly to the platform for your team and reflected in the cost posture banner. |
| 7 | **Infrastructure as code → Console → Managed resources**, savings alerts, and drift alerts | Review the listed resources, savings banners, and drift notices. | Keeps cloud spend accurate and catches outside edits—especially security-relevant ones, highlighted in red. | Click **Accept saving** on any savings banner to apply the recommendation. On drift alerts, choose **Codify** (keep the change in your blueprint) or **Revert** (restore the previous blueprint state). |
| 8 | **Settings** tab (6 settings) | **Cost increase requiring approval (United States Dollars)** (default 500), **Default monthly budget (United States Dollars)** (default 5000), **Budget warning threshold ratio** (default 0.8, meaning 80%), **Required approvers for data store changes** (default 2), **Execution plan expiration window (seconds)** (default 14400, or 4 hours), and **Drift check interval (seconds)** (default 21600, or 6 hours). | Summarizes default cost limits, extra approval rules for sensitive data stores, how long preview plans stay valid before expiring, and how often drift checks run. | Browser-only defaults appear in the **Settings** tab; use the **Console** budget card (step 6) to save your team's live monthly budget and approval threshold. |

## Real-world example

An analytics team asks for a larger cloud storage blueprint ahead of quarterly reporting. Before changing anything live, the lead runs Preview plan on Infrastructure as code and spots both the monthly cost delta and a Budget warning badge on the cost posture banner. Because the increase exceeds the team's approval threshold, the run pauses until a second reviewer clicks Approve; later that month, when an unexpected outside change hits a security setting, a red drift alert lets the team click Revert right from the Console to restore the approved blueprint.

## What happens if something pauses or fails?

```mermaid
flowchart TD
    A["Select module inputs and run Preview plan"] --> B{"Policy checks pass?"}
    B -->|"No"| C["Adjust size, region, or module settings"]
    C --> A
    B -->|"Yes"| D{"Preview plan still valid before expiry?"}
    D -->|"No"| A
    D -->|"Yes"| E["Click Create run"]
    E --> F{"Needs budget or reviewer approval?"}
    F -->|"Yes"| G["Waits for reviewer Approve click or Cancel"]
    G --> H["Resources updated and tracked"]
    F -->|"No"| H
    H --> I{"Outside drift detected later?"}
    I -->|"Yes"| J["Choose Codify to keep or Revert to restore"]
    I -->|"No"| K["Review savings banners when available"]
```

## Frequently asked questions

**Does running Preview plan bill us or change anything in the cloud?**
No. Preview plan only estimates what would be added, changed, or removed, projects the monthly cost difference, and runs policy checks without touching live resources.

**Why can I not approve a new cloud connection that I just created?**
A second platform administrator must approve every cloud connection under **Approvals and allowed hosts → Waiting for approval** so no single person can quietly link an unreviewed cloud account.

**What is the difference between Codify and Revert on a drift alert?**
Codify accepts the outside change and brings your saved blueprint up to date, while Revert undoes the outside change to match the previously approved blueprint.

## Common mistakes & troubleshooting

- **Cannot register an IaC repository:** Only **GitHub** and **GitLab** connections that are active and permitted to write branches appear as usable. If you see a warning that no active connection was found, connect GitHub or GitLab first in **Infrastructure → Connectors → Git providers** (also linked from **Source control**), then click **Verify connections**.
- **Cannot approve your own cloud connection on Connectors:** For safety, the person who creates a cloud connection cannot approve it. Ask another platform administrator to review the account details under **Approvals and allowed hosts → Waiting for approval** and click **Approve**.
- **HTTP token rejected or plan expired:** An HTTP service token is only sent to addresses listed under **Allowed hosts for HTTP tokens** (added by a platform administrator without the web prefix or path). Likewise, if a blueprint preview plan sits longer than the expiration window (4 hours by default), run **Preview plan** again before applying.

## Real Platform Portal screen

![Real Platform Portal screen for Shared Cloud Blueprints](/screenshots/portal-infrastructure-as-code.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records. Captured on 2026-12-28, before the 2027-01-01 **Infrastructure → Connectors** vertical-rail layout and **Approvals and allowed hosts** disclosure.

## Current status

**Ready to use** — Source-control repository registration, plan previews, policy checks, cost posture tracking, run approvals and cancellations, drift resolution (codify or revert), savings acceptance, live budget settings, and federated cloud Connectors are active.

## Related guides

- [Security model overview](/docs/guides/security-model)
- [One-Click Resource Setup](/docs/features/self-service-provisioning)
- [Policy as code](/docs/features/policy-as-code)
- [Cost allocation](/docs/features/cost-allocation)
