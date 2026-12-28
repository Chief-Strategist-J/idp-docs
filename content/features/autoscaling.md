---
title: "Automatic Capacity Adjustments"
summary: "Check scaling plans against 21 safety, reliability, and budget guardrails before traffic spikes hit."
order: 12
updated: 2026-12-28
---

# Automatic Capacity Adjustments

Open **Autoscaling** under **Compute & Scaling** in the left menu to verify that an application's scaling plan keeps service reliable during traffic peaks without breaking your monthly budget. Rather than letting risky scaling settings go live unchecked, the Console tests your plan against **21 autoscaling safety rules** covering minimum running copies, fault-zone spread, healthy measurement signals, vertical sizing mode, and projected spend.

## How the flow works

```mermaid
flowchart LR
    A["Open Autoscaling Console"] --> B["Enter workload and replica bounds"]
    B --> C["Set zones, signal health, and budget"]
    C --> D["Click Evaluate plan"]
    D --> E{"All 21 rules pass?"}
    E -->|"Yes"| F["Verdict shows ALLOWED"]
    E -->|"No"| G["Verdict shows DENIED with violations"]
    F --> H["Logged in Evaluation history"]
    G --> H
```

## Step-by-step guide

Use **Console** to test scaling plans before rolling them out, and **Settings** to review default scaling signal and ceiling guidance.

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Console → Evaluate scaling plan** (workload & tier) | **Namespace**, **Workload name**, **Environment** (Production or Non-production), and **Tier** (for example, Tier 0, Tier 1, or Tier 2). | Sets the baseline safety floor. Production environments enforce higher minimums (at least 2 running copies across 2 zones), and Tier 0 and Tier 1 are treated as critical services. | Selects the right reliability rules for the service you are testing. |
| 2 | **Console → Evaluate scaling plan** (replica limits & zones) | **Replica writer** (horizontal autoscaler, event-driven autoscaler, or none), **Minimum replicas** (default 3), **Maximum replicas** (default 12), and **Zones** (default 3). | Confirms only one controller changes copy counts and ensures the application stays spread across enough fault zones to survive an outage. | Prevents conflicting scalers, single-point failures, and runaway copy counts. |
| 3 | **Console → Evaluate scaling plan** (signal & vertical sizing) | **Signal state** (Available or Unavailable) and **Vertical Pod Autoscaler mode** (Off, Recommend only, or In-place or recreate). | Verifies that live demand metrics are healthy before trusting automatic scaling, and controls whether processor and memory reservations adjust automatically. | Flags plans that try to scale blindly when telemetry is unavailable or use risky sizing modes. |
| 4 | **Console → Evaluate scaling plan** (budget & behavior toggles) | **Projected spend (minor units)** (default 40000), **Tenant budget (minor units)** (default 100000), and switches for **Scale to zero**, **Synchronous API**, and **Topology spread declared**. | Compares estimated peak-capacity spend against your team budget (in smallest currency units, such as cents—so 40000 equals 400 dollars) and checks whether idle shutdown or cross-zone spread is safe for user-facing apps. | Prepares the complete safety check. |
| 5 | **Console → Evaluate plan** button | All required fields above filled in. | Runs all 21 autoscaling invariants without altering your live running cluster. | Shows a **Latest guardrail verdict** card marked **ALLOWED** (0 violations) or **DENIED** with a table listing each violated rule's invariant, code, severity (Page or Warning), and plain explanation. Each run is added to **Evaluation history** for your current session. |
| 6 | **Settings** tab (2 settings) | **Scaling signal** (metric source evaluated for scaling) and **Maximum replicas** (upper copy-count guardrail). | Records your team's preferred scaling signal and default ceiling. | Saved in your browser only while shared server settings are being connected. |

## Real-world example

Before a major ticket-drop event, an event-platform lead opens Autoscaling to stress-test her scaling plan ahead of time. Her first check comes back Denied with two clear warnings: Scale to zero was still turned on for a customer-facing API, and the budget figures were entered in whole dollars instead of cents. She switches Scale to zero off, corrects the budget to smallest currency units, clicks Evaluate plan again, and walks into the launch with an Allowed verdict and zero violations.

## What happens if something pauses or fails?

```mermaid
flowchart TD
    A["Enter workload, bounds, zones, signal, and budget"] --> B["Click Evaluate plan"]
    B --> C{"All 21 safety rules pass?"}
    C -->|"Yes"| D["Verdict shows ALLOWED with 0 violations"]
    C -->|"No"| E["Verdict shows DENIED with Page or Warning table"]
    E --> F["Fix Scale to zero, zones, signal health, or minor-unit budget"]
    F --> B
    D --> G["Logged in session Evaluation history"]
    G --> H["Check live running scalers under Clusters & Docker"]
```

## Frequently asked questions

**Does clicking Evaluate plan change how many copies are running in production?**
No. It runs a safe pre-flight check against the 21 autoscaling rules without modifying your live cluster.

**Why did the plan say our budget was exceeded when we have plenty of money left?**
Both budget fields expect the smallest currency unit—such as cents rather than whole dollars—so entering 400 is read as 4 dollars instead of 400 dollars.

**Why did my Evaluation history clear after I refreshed the page?**
Evaluation history only holds checks run during your current browser session. To see live active autoscalers running in your cluster, open Delivery and visit Clusters & Docker under Workloads & events.

## Common mistakes & troubleshooting

- **Plan denied because of budget numbers:** Both **Projected spend (minor units)** and **Tenant budget (minor units)** use the smallest currency unit (for example, cents rather than whole dollars). Entering 400 instead of 40000 means 4 dollars, not 400 dollars—and if projected spend exceeds your budget, the plan will be denied unless an overrun is approved.
- **Scale to zero turned on for a live customer app:** When **Synchronous API** is switched on (meaning customers wait directly for responses), turning on **Scale to zero** triggers a violation because cold starts and zero-replica windows hurt responsiveness. Turn off **Scale to zero** for user-facing production services.
- **Evaluation history disappears after refreshing the page:** **Evaluation history** tracks checks performed during your current browser session only. **Evaluate plan** validates safety rules before rollout; to see live running autoscalers on your cluster, open **Delivery → Clusters & Docker → Workloads & events**.

## Real Platform Portal screen

![Real Platform Portal screen for Automatic Capacity Adjustments](/screenshots/portal-autoscaling.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

**Ready to use** — Evaluating scaling plans against Autoscaling Invariants 01 to 21, viewing violation severities, and tracking session evaluation history are active. Values in the **Settings** tab are currently stored in your browser only.

## Related guides

- [Deployment pipeline overview](/docs/guides/deployment-pipeline)
- [Health checks](/docs/features/health-checks)
- [Cost allocation](/docs/features/cost-allocation)
- [Centralized observability](/docs/features/centralized-observability)
