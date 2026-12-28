---
title: "Safe Rollout Options"
summary: "Lets teams release updates gradually, side by side, or in controlled steps while protecting emergency recovery."
order: 2
updated: 2026-12-28
---

# Safe Rollout Options

Safe Rollout Options control how a new version of a service reaches real customers. Instead of switching everyone over in a single risky jump, teams can choose steady step-by-step updates, side-by-side cutovers, or sending a tiny slice of visitors to test the change first. It also locks out conflicting updates whenever the business is in the middle of an emergency recovery.

## Why it matters

- **Protects customer experience:** Issues can be spotted with a small group of visitors before the entire audience is affected.
- **Zero-downtime updates:** Teams can refresh customer-facing tools during business hours without scheduling late-night outages.
- **Built-in emergency guardrails:** During a major recovery event, new rollouts are automatically blocked so teams do not accidentally worsen the situation.

## How the flow works

```mermaid
flowchart LR
    A["Team picks rollout style"] --> B{"Emergency freeze active?"}
    B -->|"Yes"| C["Rollout paused for safety"]
    B -->|"No"| D["New version prepared alongside current"]
    D --> E["Traffic shifts in controlled steps"]
    E --> F{"Everything healthy?"}
    F -->|"Yes"| G["All visitors move to new version"]
    F -->|"No"| H["Traffic returns to previous version"]
```

## Step by step

1. **Choose the right pace:** Teams decide whether to swap steadily, prepare a full side-by-side replacement, or test with a small share of visitors first.
2. **Check permissions and safety status:** The platform confirms the requester is allowed to launch changes and verifies no emergency recovery freeze is active.
3. **Shift traffic gradually:** Visitors are guided to the new version according to the chosen rollout plan while the previous version stays ready.
4. **Watch and complete or reverse:** If the new version stays healthy, all visitors move over; if problems appear, traffic shifts safely back to the last working version.

## Current status

**Ready to use** — Progressive launch styles, traffic coordination, and emergency freeze protection are active across the platform.

## Related guides

- [Deployment pipeline overview](/docs/guides/deployment-pipeline)
- [Release Coordinator](/docs/features/deployment-orchestrator)
- [Traffic Switch & Web Paths](/docs/features/routing)
- [Automatic Safety Rewind](/docs/features/automated-rollback)
