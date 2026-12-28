---
title: "Shared Cloud Blueprints"
summary: "Plans, checks, and approves changes to cloud resources using verified reviewers, safety rules, and cost-saving suggestions."
order: 9
updated: 2026-12-28
---

# Shared Cloud Blueprints

Shared Cloud Blueprints let teams change underlying cloud resources—such as storage, networks, and databases—through one safe, predictable process. Before anything changes, the platform generates a preview plan, runs company policy checks, and verifies that an authorized reviewer approved the connection and update. It also watches for unintended outside changes and surfaces accepted cost savings.

## Why it matters

- **No blind changes:** Teams review a clear preview of what will be added, changed, or removed before approving.
- **Built-in policy and security alerts:** Risky setups are caught early and can automatically alert security or platform leads.
- **Better cloud spending:** Unintended outside changes are flagged quickly, and teams can track approved cost-saving improvements.

## How the flow works

```mermaid
flowchart LR
    A["Cloud change requested"] --> B["Preview plan generated"]
    B --> C["Safety and policy checks"]
    C --> D{"Verified approver signs off?"}
    D -->|"No"| E["Change held and team alerted"]
    D -->|"Yes"| F["Approved cloud connection updated"]
    F --> G["Ongoing checks watch for changes"]
```

## Step by step

1. **Request a blueprint update:** A team opens a run inside its shared blueprint workspace to update a cloud resource.
2. **Preview and check rules:** The platform calculates the exact impact and checks the plan against company policies and allowed connection hosts.
3. **Verify the approver:** Cloud connections and sensitive updates require sign-off from a reviewer whose permissions have been confirmed.
4. **Apply and monitor:** Once approved, changes run cleanly, while background checks flag unintended edits, alert teams when needed, and record accepted savings.

## Current status

**Ready to use** — Preview planning, workspace tracking, verified cloud connections, policy checks, and change alerts are active.

## Related guides

- [Security model overview](/docs/guides/security-model)
- [One-Click Resource Setup](/docs/features/self-service-provisioning)
- [Policy as code](/docs/features/policy-as-code)
- [Cost allocation](/docs/features/cost-allocation)
