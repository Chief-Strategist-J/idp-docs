---
title: "Spending and cost tracking"
summary: "Breaks down cloud and platform expenses, prepares billing exports, and delivers reliable cost reports for leaders."
order: 27
updated: 2026-12-28
---

# Spending and cost tracking

This feature turns raw infrastructure spending into clear financial reports. It runs regular calculation cycles to assign cloud and platform costs where they belong, prepares clean billing exports, and reliably forwards cost updates to downstream reporting tools so finance and leadership always work from accurate numbers.

## Why it matters

- **Clear cost visibility:** Leaders can see which teams, products, and services are driving cloud expenses.
- **Easier budgeting and billing:** Ready-to-share billing exports simplify monthly reviews and planning.
- **Reliable reporting:** Cost updates are queued and handed off carefully so financial reports stay complete and consistent.

## How the flow works

```mermaid
flowchart LR
  A["Cloud spending data gathered"] --> B["Cost calculation run"]
  B --> C["Costs assigned to teams and services"]
  C --> D["Billing export prepared"]
  C --> E["Reliable handoff to reporting tools"]
```

## Step by step

1. The platform runs a scheduled cost calculation cycle using current cloud and platform usage figures.
2. Expenses are divided and recorded cleanly so each area of the business can see its share.
3. Billing exports are generated for finance teams and stakeholders to review or share.
4. At the same time, cost update notices are safely queued and delivered to downstream reporting systems so nothing is lost during handoff.

## Current status

Ready to use.

## Related guides

- [Platform overview](/docs/guides/architecture)
- [Live activity and health view](/docs/features/centralized-observability)
- [Service reliability goals](/docs/features/slo-management)
