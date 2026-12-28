---
title: "App readiness checks"
summary: "Checks whether the platform and running apps are healthy and ready to serve customers, including their core data connections."
order: 25
updated: 2026-12-28
---

# App readiness checks

This feature performs quick, ongoing checkups to confirm that the platform itself and individual apps are genuinely ready to handle customer work. Rather than assuming an app is fine just because it is turned on, it checks key supporting systems—including main data storage and fast temporary memory—before giving a green light.

## Why it matters

- **Better customer experience:** Traffic is only trusted to apps that confirm they are truly ready to respond.
- **Earlier warning signs:** Failing connections to core storage or temporary memory surface before users see broken pages.
- **Clear operational signals:** Support teams get a simple, honest answer on whether a service is ready or needs help.

## How the flow works

```mermaid
flowchart LR
  A["Readiness check runs"] --> B["Core storage checked"]
  A --> C["Fast temporary memory checked"]
  B --> D{"Both healthy?"}
  C --> D
  D -->|"Yes"| E["Marked ready for traffic"]
  D -->|"No"| F["Marked not ready"]
```

## Step by step

1. The platform initiates a quick readiness check for itself or a running app.
2. It verifies that the app can reach its main data storage system cleanly.
3. At the same time, it verifies that fast temporary memory used for quick lookups is responding normally.
4. If every check passes, the app reports ready; if any check fails, it flags itself as not ready so teams can investigate.

## Current status

Partially available — automated testing still being expanded.

## Related guides

- [Live activity and health view](/docs/features/centralized-observability)
- [Outage and alert coordination](/docs/features/incident-management)
- [Backup and recovery](/docs/features/disaster-recovery)
