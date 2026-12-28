---
title: "Service reliability goals"
summary: "Define reliability targets, evaluate remaining error budgets, check or enforce release freeze gates, issue one-time overrides, and generate monthly scorecards."
order: 23
updated: 2026-12-28
---

# Service reliability goals

The **Service Level Objectives** screen (under **Site Reliability Engineering / Service Level Objectives**) helps teams keep services dependable while still shipping new work safely. On this screen you can define reliability targets, activate and evaluate them, export monitoring definitions, check or enforce error-budget release gates, issue one-time emergency overrides when an urgent change must ship, and generate monthly reliability scorecards.

## How the flow works

```mermaid
flowchart TD
    A["Create reliability objective"] --> B["Activate objective"]
    B --> C["Evaluate error budget"]
    C --> D{"Budget remaining?"}
    D -->|"Yes"| E["Releases allowed"]
    D -->|"No"| F["Error budget gate blocks release"]
    F --> G{"Emergency override issued?"}
    G -->|"Yes"| H["Bypass once with token"]
    G -->|"No"| I["Hold feature releases until stable"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Console** tab → **Create Service Level Objective definition** → **Create objective** | **Service Level Objective name**, **Service**, **Namespace**, **Owner group**, **Service Level Indicator kind** (*AVAILABILITY* or *LATENCY*), **Target (parts per million)** (for example, 999,000 means 99.9%), **Window (days)**, **Freeze mode** (*ENFORCE* or *AUDIT_ONLY*), **Custom Resource Definition family** (*SLOTH* or *PYRRA*), **Good events query**, and **Total events query** | Sets a measurable promise for service dependability and defines whether an exhausted error budget pauses releases or only records warnings | The objective appears in the **Service Level Objective definitions** table in *DRAFT* status |
| 2 | **Console** tab → **Service Level Objective definitions** → **Activate** / **Evaluate** / **CRD** / **Retire** | Objective row | Moves drafts into live tracking, checks current error consumption, exports the operator definition, or retires old targets | **Evaluate** displays the current indicator score, remaining budget, and allowed vs. consumed errors; **Retire** asks for confirmation first |
| 3 | **Console** tab → **Error budget gate** → **Check gate** or **Enforce gate** | **Service name**, **Deployment type** (*FEATURE*, *RELIABILITY*, *HOTFIX*, *BUGFIX*, or *ROLLBACK*), **Deployment ID** (required for **Enforce gate**), and optional **Override token (optional)** | Decides whether a planned release may proceed based on the service's remaining error budget | Shows **Deployment Allowed** or **Deployment Blocked** along with the reason and remaining budget |
| 4 | **Console** tab → **Issue budget override** → **Issue override** | **Service Level Objective ID**, **Justification**, and **Time to Live (seconds)** (60 to 86,400) | Grants a documented, single-use emergency bypass when a frozen service urgently needs a release | Displays a **One-time override token** with a copy button so you can paste it into the gate check once |
| 5 | **Console** tab → **Monthly reliability scorecards** → **Generate scorecard** | **Period month** (year-month format, such as *2026-12*) | Summarizes how many services met or breached their reliability promises each month | Adds the monthly scorecard showing **Services**, **Met**, **Breached**, and generation time |
| 6 | **Settings** tab → **Objective** → **Service Level Objective target** | Default reliability percentage target | Records your team's baseline reliability expectation | Saved in this browser only |
| 7 | **History** tab | Signed-in session | Displays live **SLOs** and **Scorecards** lists directly from the platform | Confirms stored definitions and scorecards |

## Common mistakes & troubleshooting

- **Enforce gate button is disabled:** You must enter a **Deployment ID** before clicking **Enforce gate**. Use **Check gate** if you only want a preview without recording a deployment decision.
- **Lost the one-time override token:** For security, the override token is shown only once immediately after clicking **Issue override**. Copy it right away before refreshing or leaving the page; otherwise, issue a new override.
- **Confused by parts per million:** Divide the number by 10,000 to read it as a percentage. For example, *999000* equals *99.9%*, and *995000* equals *99.5%*.

## Real-world example

After a bumpy month of customer timeouts, the orders team created a 99.9 percent availability objective on **Service Level Objectives** with freeze mode set to Enforce. When a new feature release approached, they ran **Check gate** and saw the error budget was depleted, so they held back the feature work and focused on reliability fixes instead. Two weeks later, when an urgent payment bug fix had to ship despite the freeze, the manager issued a single-use override token with a clear justification—and generated the **Monthly reliability scorecard** to share exact results with leadership.

## What happens if something pauses or needs review?

```mermaid
flowchart TD
    A["Run Error budget gate check"] --> B{"Budget remaining above zero?"}
    B -->|"Yes"| C["Deployment allowed"]
    B -->|"No"| D{"Freeze mode set to Enforce?"}
    D -->|"No"| E["Record warning and allow release"]
    D -->|"Yes"| F["Deployment blocked"]
    F --> G{"Urgent fix needs emergency bypass?"}
    G -->|"No"| H["Hold feature work until reliability recovers"]
    G -->|"Yes"| I["Issue one-time override token with justification"]
    I --> J["Copy token immediately and pass gate once"]
```

## Frequently asked questions

**Does an exhausted error budget stop critical bug fixes and rollbacks forever?**
No. Teams can classify releases by deployment type and, when an enforced freeze blocks an urgent change, an authorized lead can issue a documented one-time override token that expires automatically and works only once.

**What happens if I forget to copy the override token after creating it?**
For safety, the token is displayed only once when generated. If you close or refresh the page before copying it, you simply need to issue a fresh override token with a justification.

**Why do monthly scorecards matter to non-technical stakeholders?**
They summarize how many services met or missed their dependability promises each month in plain counts. That turns reliability debates into objective planning decisions between shipping new features and investing in stability.

## Real Platform Portal screen

![Real Platform Portal screen for Service reliability goals](/screenshots/portal-slo-management.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Ready to use. Creating, activating, evaluating, exporting, and retiring objectives, running error budget gates, issuing one-time overrides, and generating monthly scorecards are live on the **Console** tab. The **Service Level Objective target** field on the **Settings** tab is currently saved in your browser only.

## Related guides

- [Live activity and health view](/docs/features/centralized-observability)
- [Outage and alert coordination](/docs/features/incident-management)
- [Access permissions](/docs/features/role-based-access-control)
