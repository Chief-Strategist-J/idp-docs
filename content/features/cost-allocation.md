---
title: "Spending and cost tracking"
summary: "Review published billing statement lines, run operator cost allocations, verify results with deterministic replay, and publish tenant statements."
order: 27
updated: 2026-12-30
---

# Spending and cost tracking

The **Cost allocation** screen (under **Financial Operations / Cost allocation**) turns cloud usage and invoice totals into clear, verifiable billing statements per service and cost center. Regular team members can inspect their **Published statement lines**, while operators can create allocation runs, inspect past runs, verify calculations with deterministic replay, and publish finalized statements.

## How the flow works

```mermaid
flowchart LR
    A["Operator creates allocation run"] --> B["Inspect run result and totals"]
    B --> C["Run Replay to verify match"]
    C --> D{"Hash verified?"}
    D -->|"Yes"| E["Publish statement"]
    D -->|"No"| F["Review input lines and rules"]
    E --> G["Visible in Published statement lines"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Console** tab → **Published statement lines** → **Refresh** | Signed-in session | Lets every tenant review finalized cloud and platform charges assigned to their services and cost centers | Shows each line's **Kind**, **Service**, **Cost center**, **Invoice month**, **Cost type**, **Net minor** (amount in minor currency units such as cents), and **Currency** |
| 2 | **Console** tab → **Create allocation run (operator)** → **Run allocation** | Optional **Run ID**, **Invoice month** (such as *2026-12*), **Source** (*EXPORT* or *ESTIMATE*), **Platform cost center**, **Rule version**, **Idle spread** (*BY_REQUEST_SHARE* or *PLATFORM*), **Invoice net minor** (whole number in minor currency units such as cents), **Currency** (three-letter uppercase code such as *USD*), and **Billing lines JSON** (required structured list of usage and credit records, validated inline as a JSON array) | Splits cloud invoices accurately across services and assigns any unallocated shared or idle capacity | Finishes the run, fills **Run ID** above automatically, and displays state, allocated vs. invoice total, difference, violation count, and verification hash |
| 3 | **Console** tab → **Inspect, replay, or publish a run (operator)** → **Fetch run** | **Run ID** | Pulls up the summary and input details of any prior allocation run | Shows the run's state, allocated totals, input source, and line count |
| 4 | **Console** tab → **Inspect, replay, or publish a run (operator)** → **Replay** | **Run ID** | Independently re-runs the calculation to prove the numbers are reproducible and have not drifted | Shows a green **Deterministic replay verified** banner if the result matches, or a red **Replay mismatch** alert |
| 5 | **Console** tab → **Inspect, replay, or publish a run (operator)** → **Publish** | **Run ID** | Turns a checked run into an official, unchangeable tenant billing statement | Asks for confirmation; after confirming, publishes the statement and refreshes **Published statement lines** |
| 6 | **Settings** tab → **Model** and **Budget** | **Allocation basis** and **Budget alert threshold** | Documents how shared platform costs are split and at what spend percentage alerts should fire | Saved in this browser only |
| 7 | **History** tab | Signed-in session | Displays live **Your published statement lines** directly from the platform | Confirms finalized statements available for your organization |

## Common mistakes & troubleshooting

- **Run allocation says Billing lines JSON is invalid or must be an array:** Make sure the **Billing lines JSON** field contains a valid bracketed list of billing records with no trailing commas or missing quotes.
- **Confused by Net minor / Invoice net minor:** Amounts are entered and displayed in *minor currency units* to avoid rounding errors—for example, for *USD*, *10000* represents *USD 100.00*.
- **Replay or Publish buttons are disabled:** Enter (or first create/fetch) a **Run ID** in the **Inspect, replay, or publish a run (operator)** card so those actions know which run to target.

## Real-world example

At month-end close, finance partner Priya needed to confirm that a USD 10000 cloud invoice split fairly across three product teams without rounding errors or mystery charges. The platform operator ran an allocation for the invoice month, clicked **Replay** to confirm the green **Deterministic replay verified** banner matched the original totals to the penny, and only then clicked **Publish**. Seconds later, all three team leads opened **Published statement lines** and saw the exact finalized amounts tied to their cost centers.

## What happens if something pauses or needs review?

```mermaid
flowchart TD
    A["Create monthly allocation run"] --> B{"Totals match invoice with zero violations?"}
    B -->|"No"| C["Pause and review billing lines and rules"]
    C --> A
    B -->|"Yes"| D["Click Replay to double-check math"]
    D --> E{"Deterministic replay verified?"}
    E -->|"No"| F["Stop on replay mismatch and escalate to operator"]
    E -->|"Yes"| G["Operator confirms Publish"]
    G --> H["Final statement locked for all teams"]
```

## Frequently asked questions

**Why does the screen display amounts like 10000 instead of USD 100.00?**
Amounts are recorded in minor currency units such as cents to prevent rounding drift when dividing large shared bills across many teams. For example, 10000 in US cents represents exactly USD 100.00.

**What happens if Replay shows a mismatch alert?**
Publishing pauses immediately in your workflow so an unverified bill never reaches teams. The operator should inspect the input lines and rule version, fix the discrepancy, and re-run the calculation until Replay verifies an exact match.

**Can a published billing statement be edited later if a team disagrees with a charge?**
No. Publishing turns a verified run into an official, unchangeable statement so accounting history stays trustworthy. Any correction should be reviewed carefully and handled in a new adjustment or next month's run.

## Real Platform Portal screen

![Real Platform Portal screen for Spending and cost tracking](/screenshots/portal-cost-allocation.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Ready to use. Viewing published statement lines and operator workflows for creating, fetching, replaying, and publishing allocation runs are live on the **Console** tab. Settings on the **Settings** tab are currently saved in your browser only.

## Related guides

- [Platform overview](/docs/guides/architecture)
- [Live activity and health view](/docs/features/centralized-observability)
- [Service reliability goals](/docs/features/slo-management)
