---
title: "Shared Cloud Blueprints"
summary: "Connect cloud accounts, register blueprint repositories, preview cost and policy impact, approve changes, and resolve drift."
order: 9
updated: 2026-12-28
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
| 1 | **Infrastructure → Connectors → Add a connection** (and **Waiting for approval** for admins) | Choose **Provider** (Amazon Web Services, Google Cloud, Microsoft Azure, or HTTP service), **Name** (3 to 64 characters), provider account details, and **Default region** / **Allowed regions (comma separated)** (for cloud providers). For an HTTP service, provide its encrypted address, health check path, bearer token, and optional key address. | Links the cloud account securely using trusted identity federation (no long-lived cloud passwords) or stores HTTP tokens safely in Secrets Management. | Cloud connections wait for a different administrator to click **Approve** under **Waiting for approval**. Once approved, click **Test connection** to verify identity. Administrators also manage **Allowed hosts for HTTP tokens** on this screen. |
| 2 | **Infrastructure as code → Console → Source control & IaC repository** → **Verify connections** & **Register IaC repository** | An active **GitHub / GitLab connection**, **Owner or group**, **Repository name**, and **Branch policy** (pull-request only or direct allowed). | Confirms the platform can propose blueprint changes to an approved infrastructure repository with pull-request protection. | The repository appears in the table showing its provider, default branch, branch policy, purpose, and active status. |
| 3 | **Infrastructure as code → Console → Tenant Infrastructure as Code cost posture** | Read-only banner at the top of the screen. | Shows **Estimated monthly**, **Budget**, **Headroom**, and a **Budget warning** badge before you request new cloud spending. | Helps you decide whether to resize a request or adjust your monthly budget first. |
| 4 | **Infrastructure as code → Console → Plan & request infrastructure run** → **Preview plan** | **Cloud** (Google Cloud or Amazon Web Services), **Environment**, approved catalog **Module**, **Version**, **Size class**, and **Region**. | Estimates how many resources will be added, changed, or destroyed, calculates the monthly cost change, and checks company policy rules without making changes. | A preview banner appears with Add, Change, and Destroy counts, the change class, and whether policy checks passed. |
| 5 | **Infrastructure as code → Console → Plan & request infrastructure run** → **Create run** | Same fields as step 4, once you are happy with the preview. | Submits the blueprint change into the tracked run queue. | The run appears in **Infrastructure as Code runs** with its status and monthly cost delta. Runs waiting on budget or reviewer sign-off show an **Approve** button; active queued runs show **Cancel**. |
| 6 | **Infrastructure as code → Console → Budget & approval threshold settings** → **Save settings** | **Monthly budget (United States Dollars)** and **Approval threshold (United States Dollars)**. | Saves your team's live soft monthly ceiling and the cost-increase amount that requires explicit approval before changes apply. | Saved directly to the platform for your team and reflected in the cost posture banner. |
| 7 | **Infrastructure as code → Console → Managed resources**, savings alerts, and drift alerts | Review the listed resources, savings banners, and drift notices. | Keeps cloud spend accurate and catches outside edits—especially security-relevant ones, highlighted in red. | Click **Accept saving** on any savings banner to apply the recommendation. On drift alerts, choose **Codify** (keep the change in your blueprint) or **Revert** (restore the previous blueprint state). |
| 8 | **Settings** tab (6 settings) | **Cost increase requiring approval (United States Dollars)** (default 500), **Default monthly budget (United States Dollars)** (default 5000), **Budget warning threshold ratio** (default 0.8, meaning 80%), **Required approvers for data store changes** (default 2), **Execution plan expiration window (seconds)** (default 14400, or 4 hours), and **Drift check interval (seconds)** (default 21600, or 6 hours). | Summarizes default cost limits, extra approval rules for sensitive data stores, how long preview plans stay valid before expiring, and how often drift checks run. | Browser-only defaults appear in the **Settings** tab; use the **Console** budget card (step 6) to save your team's live monthly budget and approval threshold. |

## Common mistakes & troubleshooting

- **Cannot register an IaC repository:** Only **GitHub** and **GitLab** connections that are active and permitted to write branches appear as usable. If you see a warning that no active connection was found, connect GitHub or GitLab first in Source control integration, then click **Verify connections**.
- **Cannot approve your own cloud connection on Connectors:** For safety, the person who creates a cloud connection cannot approve it. Ask another platform administrator to review the account details under **Waiting for approval** and click **Approve**.
- **HTTP token rejected or plan expired:** An HTTP service token is only sent to addresses listed under **Allowed hosts for HTTP tokens** (added by a platform administrator without the web prefix or path). Likewise, if a blueprint preview plan sits longer than the expiration window (4 hours by default), run **Preview plan** again before applying.

## Real Platform Portal screen

![Real Platform Portal screen for Shared Cloud Blueprints](/screenshots/portal-infrastructure-as-code.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

**Ready to use** — Source-control repository registration, plan previews, policy checks, cost posture tracking, run approvals and cancellations, drift resolution (codify or revert), savings acceptance, live budget settings, and federated cloud Connectors are active.

## Related guides

- [Security model overview](/docs/guides/security-model)
- [One-Click Resource Setup](/docs/features/self-service-provisioning)
- [Policy as code](/docs/features/policy-as-code)
- [Cost allocation](/docs/features/cost-allocation)
