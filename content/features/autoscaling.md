---
title: "Automatic Capacity Adjustments"
summary: "Checks healthy applications and calculates when to add or reduce running capacity as demand rises and falls."
order: 12
updated: 2026-12-28
---

# Automatic Capacity Adjustments

Automatic Capacity Adjustments help your applications handle busy periods smoothly without overpaying during quiet hours. By checking healthy running services and evaluating both steady growth and sudden spikes in demand, the platform recommends or calculates the right number of running copies—always behind permission checks so only authorized teams can inspect or act on them.

## Why it matters

- **Stays responsive during peaks:** Services stay fast and available when customer traffic climbs unexpectedly.
- **Avoids paying for idle space:** Capacity can shrink back down once busy periods pass, cutting wasted cloud spend.
- **Controlled access:** Only authorized team members can view or adjust sizing targets for their services.

## How the flow works

```mermaid
flowchart LR
    A["Healthy service monitored"] --> B["Demand evaluated for growth or spikes"]
    B --> C["Right-sized capacity target calculated"]
    C --> D{"Permission verified?"}
    D -->|"Yes"| E["Capacity target shared or applied"]
    D -->|"No"| F["Request blocked"]
```

## Step by step

1. **Confirm service health:** The platform focuses on healthy running applications so scaling decisions are based on reliable signals.
2. **Measure demand patterns:** It evaluates both steady demand trends and sudden bursts to determine whether more or fewer copies are needed.
3. **Check authorization:** Every request to view or evaluate sizing targets passes through platform permission checks first.
4. **Return the target size:** Authorized teams receive the recommended capacity target to keep performance balanced with cost.

## Current status

**Ready to use** — Demand-based sizing evaluation and permission-checked controls are active for healthy services.

## Related guides

- [Deployment pipeline overview](/docs/guides/deployment-pipeline)
- [Health checks](/docs/features/health-checks)
- [Cost allocation](/docs/features/cost-allocation)
- [Centralized observability](/docs/features/centralized-observability)
