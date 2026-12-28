---
title: "App readiness checks"
summary: "Verify live Liveness and Readiness health signals on the History tab and record probe interval and failure threshold targets."
order: 25
updated: 2026-12-28
---

# App readiness checks

The **Health checks** screen (under **Observability / Health checks**) confirms whether the platform and its running services are alive and ready to accept live traffic. Today this screen does not include a separate interactive console; instead, you can check live **Liveness** and **Readiness** answers on the **History** tab, verify overall status at the top, and record your preferred probe settings under **Settings**.

## How the flow works

```mermaid
flowchart LR
    A["Open Health checks screen"] --> B["Check readiness timeline"]
    B --> C["Open History tab"]
    C --> D["Inspect Liveness and Readiness"]
    B --> E["Open Settings tab"]
    E --> F["Set Probe interval and Failures before unhealthy"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | Top status banner on **Health checks** | Signed-in session | Quickly confirms whether both health check sources answered properly | Shows green *Ready* when checks pass or flags attention needed if a check fails |
| 2 | **History** tab → **Liveness** and **Readiness** | Sign in if prompted | Shows the live answers confirming the platform is running (**Liveness**) and ready to handle requests (**Readiness**) | Displays current status results fetched directly from the platform |
| 3 | **Settings** tab → **Probes** → **Probe interval** | Frequency in seconds between consecutive checks | Balances how fast unhealthy instances are noticed against extra check traffic | Saved in this browser as a team reference |
| 4 | **Settings** tab → **Probes** → **Failures before unhealthy** | Number of consecutive failed checks before traffic stops going to an instance | Prevents a single brief hiccup from pulling a healthy service out of rotation | Saved in this browser as a team reference |
| 5 | **Create & Run** tab | No extra input needed | Walks through the checklist for confirming health checks | Points you back to status verification and live checks |

## Common mistakes & troubleshooting

- **Health check shows Unavailable in the header badge:** Open the status banner right below the title to see which of **Liveness** or **Readiness** reported an error, then click **Check again** after the issue is investigated.
- **No Console tab appears:** That is expected today. **Health checks** provides live read-only status under **History** plus **Settings** and **Create & Run**.
- **Probe settings do not change real check timing yet:** Values saved under **Settings** are stored in your browser only and do not alter live cluster probe schedules yet.

## Real-world example

Right after a scheduled maintenance window, release coordinator Ben opened **Health checks** to double-check that the platform was back up and ready for normal traffic. The top banner turned green and the **History** tab showed healthy answers for both **Liveness** and **Readiness**, giving him quick confirmation to announce the all-clear to customer teams. Before closing out the window, he also noted the agreed **Probe interval** and **Failures before unhealthy** targets for the upcoming service review.

## What happens if something pauses or needs review?

```mermaid
flowchart TD
    A["Open Health checks screen"] --> B{"Liveness check passing?"}
    B -->|"No"| C["Platform may be down; alert operations team"]
    B -->|"Yes"| D{"Readiness check passing?"}
    D -->|"No"| E["Running but not ready for traffic; hold releases"]
    E --> F["Investigate dependency issue and click Check again"]
    F --> D
    D -->|"Yes"| G["Healthy and ready for normal traffic"]
```

## Frequently asked questions

**What is the difference between Liveness and Readiness in plain English?**
Liveness asks whether the platform is awake and running. Readiness asks whether it is fully prepared to safely handle real customer requests right now.

**Why should failures before unhealthy be higher than one?**
A single momentary network blip can cause one check to miss even when a service is actually fine. Waiting for a few consecutive failures avoids pulling healthy systems out of service unnecessarily.

**Do edits to Probe interval or Failures before unhealthy change live checks right now?**
No. Those values are currently stored in your browser only as team reference targets and do not alter active system checks yet.

## Real Platform Portal screen

![Real Platform Portal screen for App readiness checks](/screenshots/portal-health-checks.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Partially available in the portal. Live **Liveness** and **Readiness** status checks work on the **History** tab, while an interactive per-service probe console and shared settings storage are not yet built on this screen.

## Related guides

- [Live activity and health view](/docs/features/centralized-observability)
- [Outage and alert coordination](/docs/features/incident-management)
- [Backup and recovery](/docs/features/disaster-recovery)
