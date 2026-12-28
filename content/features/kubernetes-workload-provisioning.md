---
title: "Managed App Hosting"
summary: "Sets up and monitors each team's hosted applications inside strictly separated spaces so teams never affect one another."
order: 8
updated: 2026-12-28
---

# Managed App Hosting

Managed App Hosting runs your teams' applications inside cloud hosting spaces built for safety and separation. Each business unit gets its own isolated records and hosting setup, and background checks continually verify that running applications still match what was requested.

## Why it matters

- **Strong team separation:** Every business unit's hosting records and applications stay cleanly separated from others.
- **Hands-off upkeep:** Routine background checks catch unexpected differences before they turn into customer issues.
- **Consistent setup:** Applications launch in a predictable, repeatable hosting layout instead of one-off manual builds.

## How the flow works

```mermaid
flowchart LR
    A["Team requests app hosting"] --> B["Permission check for business unit"]
    B --> C["Dedicated hosting space updated"]
    C --> D["Background check watches live state"]
    D --> E{"Matches plan?"}
    E -->|"Yes"| F["Application stays healthy"]
    E -->|"No"| G["Difference flagged for correction"]
```

## Step by step

1. **Submit a hosting request:** A team asks to launch or update an application in its designated business unit space.
2. **Confirm permissions and boundaries:** The platform verifies access rules and keeps the work strictly inside that team's isolated boundary.
3. **Prepare cloud hosting:** Hosting capacity and settings are created or adjusted to fit the requested application.
4. **Watch continuously:** Quiet background checks verify that the live hosting setup keeps matching the approved plan and flag any mismatch for follow-up.

## Current status

**Ready to use** — Isolated team hosting, setup coordination, and background alignment checks are active.

## Related guides

- [Platform architecture overview](/docs/guides/architecture)
- [Keeping Live Systems in Sync](/docs/features/gitops-reconciliation)
- [Environment Lifecycle](/docs/features/environment-management)
- [One-Click Resource Setup](/docs/features/self-service-provisioning)
