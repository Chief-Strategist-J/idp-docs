---
title: "Live activity and health view"
summary: "Inspect live centralized application logs and document your team's log retention, metrics collection frequency, and request trace sampling settings."
order: 22
updated: 2026-12-28
---

# Live activity and health view

The **Observability** screen (under **Observability / Observability**) brings together your platform's monitoring goals—logs, metrics, and distributed traces—in one place. Today this screen does not include a separate interactive query console yet; instead, it lets you inspect live **Logs** on the **History** tab, check readiness at the top of the page, and record your team's retention and sampling preferences on the **Settings** tab.

## How the flow works

```mermaid
flowchart LR
    A["Open Observability screen"] --> B["Check readiness timeline"]
    B --> C["Open History tab"]
    C --> D["Inspect live Logs"]
    B --> E["Open Settings tab"]
    E --> F["Record retention, scrape, and sampling rules"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | Top status banner on **Observability** | Signed-in session | Confirms whether the platform is answering requests for logs and whether all observability preferences have been filled in | Highlights any missing setup step or unavailable monitoring source |
| 2 | **History** tab → **Logs** | Sign in if prompted | Gives you quick access to live centralized application **Logs** pulled directly from the platform | Shows current log records for review |
| 3 | **Settings** tab → **Logs** → **Log retention period** | Number of days logs should remain searchable | Balances troubleshooting needs against storage costs and compliance expectations | Saved in this browser as a team reference |
| 4 | **Settings** tab → **Metrics** → **Metrics scrape interval** | How often monitoring should collect fresh performance readings | Determines how quickly spikes or slowdowns appear in dashboards | Saved in this browser as a team reference |
| 5 | **Settings** tab → **Tracing** → **Trace sampling rate** | Share of requests to record for step-by-step journey inspection | Controls how detailed request traces are without overloading monitoring storage | Saved in this browser as a team reference |
| 6 | **Create & Run** tab | No extra input needed | Walks through the checklist for verifying and using observability | Guides you back to live logs and setup steps |

## Common mistakes & troubleshooting

- **Looking for a full dashboard or trace search console:** This screen does not have a dedicated **Console** tab yet. Use the **History** tab for live **Logs**, and use **Service Level Objectives** for reliability evaluations and scorecards.
- **Settings do not persist across teammates:** Values saved on the **Settings** tab are stored in your browser only and are not yet applied automatically across the platform.
- **Logs show unavailable or empty:** Confirm you are signed in via the top-right **Sign in** button. If **Logs** still shows an error, ask your platform team to verify the monitoring service is running.

## Real-world example

When customer support reported sporadic sign-in delays on Tuesday morning, shift lead Taylor opened **Observability** to confirm the monitoring feed was healthy and checked the **History** tab for live **Logs**. Spotting that the log source was responding normally ruled out a blind spot right away, allowing the team to focus their investigation on service performance. In the afternoon retrospective, the team also agreed on balanced targets for **Log retention period**, **Metrics scrape interval**, and **Trace sampling rate** so future reviews stay affordable and clear.

## What happens if something pauses or needs review?

```mermaid
flowchart TD
    A["Open Observability screen"] --> B{"Top banner shows monitoring ready?"}
    B -->|"Yes"| C["Inspect live Logs on History tab"]
    B -->|"No"| D{"Signed in to the portal?"}
    D -->|"No"| E["Sign in and recheck status"]
    E --> A
    D -->|"Yes"| F["Ask platform team to check monitoring health"]
    C --> G{"Deeper reliability score needed?"}
    G -->|"No"| H["Share log findings with team"]
    G -->|"Yes"| I["Open Service Level Objectives screen"]
```

## Frequently asked questions

**Why do I see Logs here but no charts or trace search box?**
This screen currently provides live **Logs** on the **History** tab alongside readiness checks and preference fields. Full interactive chart and trace exploration is not yet built into this portal screen.

**How should a manager choose between more detail and lower cost in Settings?**
Longer log retention, faster scrape intervals, and higher trace sampling make troubleshooting easier but increase storage usage. Start with balanced team defaults and tighten them only where critical services truly need finer detail.

**Do changes on the Settings tab take effect immediately for all teams?**
No. Those values are currently saved in your browser as reference preferences only and do not automatically reconfigure platform monitoring.

## Real Platform Portal screen

![Real Platform Portal screen for Live activity and health view](/screenshots/portal-centralized-observability.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Partially available in the portal. Live **Logs** inspection is active on the **History** tab, while an interactive metrics and trace explorer console and shared settings storage are not yet built on this screen.

## Related guides

- [Platform overview](/docs/guides/architecture)
- [Service reliability goals](/docs/features/slo-management)
- [Outage and alert coordination](/docs/features/incident-management)
