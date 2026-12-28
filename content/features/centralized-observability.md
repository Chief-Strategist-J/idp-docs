---
title: "Live activity and health view"
summary: "Brings activity notes, request journeys, performance alerts, and server health together in one place for fast troubleshooting."
order: 22
updated: 2026-12-28
---

# Live activity and health view

This feature gives operations and product teams a single window into how running apps are behaving right now. Instead of jumping between separate tools to check written activity notes, follow a customer's request step by step, review performance numbers, check traffic between apps, or inspect underlying server health, teams can view everything in one unified place without keeping bulky duplicate copies.

## Why it matters

- **Quicker problem solving:** Teams see what happened, where it slowed down, and whether alerts fired without hunting across separate screens.
- **Better uptime:** Early warnings about slowdowns or rising errors let teams step in before customers notice.
- **Lightweight design:** Information is fetched directly from its live source on demand, avoiding extra storage costs and stale copies.

## How the flow works

```mermaid
flowchart LR
  A["Activity notes"] --> E["Unified live view"]
  B["Request journeys"] --> E
  C["Performance numbers and alerts"] --> E
  D["App traffic and server health"] --> E
  E --> F["Team investigates and responds"]
```

## Step by step

1. Running apps and servers continuously report activity notes, step-by-step request journeys, and performance numbers to their monitoring tools.
2. When a team member opens the live view, the platform gathers fresh information directly from each source—including traffic flowing between apps and server condition.
3. Related alerts and measurements appear side by side so teams can spot the real cause quickly.
4. No extra copy of the raw data is kept here, keeping the view fast, current, and easy to maintain.

## Current status

Ready to use.

## Related guides

- [Platform overview](/docs/guides/architecture)
- [Service reliability goals](/docs/features/slo-management)
- [Outage and alert coordination](/docs/features/incident-management)
