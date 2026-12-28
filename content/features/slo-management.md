---
title: "Service reliability goals"
summary: "Tracks reliability targets, warns teams when errors rise too quickly, and pauses risky releases until stability returns."
order: 23
updated: 2026-12-28
---

# Service reliability goals

This feature helps teams balance moving fast with keeping services dependable for customers. For each service, teams set clear reliability targets and track how much room for errors they have left. When errors start burning through that allowance too quickly, the platform sends early alerts, pauses new releases to protect uptime, and provides a formal leadership override process for urgent situations.

## Why it matters

- **Protected customer trust:** Services do not keep shipping risky changes after reliability has already dipped too far.
- **Shared clarity:** Product owners, leaders, and engineers look at the same reliability scorecards instead of arguing over opinions.
- **Accountable exceptions:** If a critical fix must go out during a release freeze, leadership approval is formally recorded and used once.

## How the flow works

```mermaid
flowchart TD
  A["Reliability goal defined"] --> B["Error allowance measured"]
  B --> C{"Using allowance too fast?"}
  C -->|"No"| D["Releases continue and scorecard updates"]
  C -->|"Yes"| E["Early warning alert sent"]
  E --> F["New releases paused"]
  F --> G{"Leadership override approved?"}
  G -->|"Yes"| H["Single release allowed and recorded"]
  G -->|"No"| I["Wait until service stabilizes"]
```

## Step by step

1. Teams define clear service reliability goals and start measuring how much allowed error room remains.
2. As live data comes in, the platform updates each service's status and publishes regular reliability scorecards.
3. If errors begin growing too quickly, the platform sends early warning alerts so teams can investigate right away.
4. When a service runs out of its allowed error room, the platform can automatically freeze new releases to prevent further disruption.
5. In an emergency, an authorized leader can grant a formal override—protected by access permissions—which is tracked from creation until it is used.

## Current status

Ready to use.

## Related guides

- [Live activity and health view](/docs/features/centralized-observability)
- [Outage and alert coordination](/docs/features/incident-management)
- [Access permissions](/docs/features/role-based-access-control)
