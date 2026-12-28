---
title: "One-Click Resource Setup"
summary: "Lets authorized teams request cloud resources and dedicated hosting spaces without waiting on manual tickets or exposing passwords."
order: 11
updated: 2026-12-28
---

# One-Click Resource Setup

One-Click Resource Setup gives teams a safe, guided way to get the cloud resources and dedicated hosting spaces they need without filing back-and-forth support tickets. Behind the scenes, the platform confirms the requester has permission, pulls the right cloud credentials securely from the protected vault, and creates each team's hosting resources automatically.

## Why it matters

- **Much faster onboarding:** Teams get ready-to-use cloud spaces in minutes instead of waiting days for manual setup.
- **No leaked passwords:** Cloud credentials are fetched directly from the protected vault rather than emailed or pasted into forms.
- **Consistent standards:** Every newly created resource follows company defaults from day one.

## How the flow works

```mermaid
flowchart LR
    A["Team submits setup request"] --> B["Permission check"]
    B --> C["Credentials fetched from vault"]
    C --> D["Cloud resources prepared"]
    D --> E["Dedicated hosting space ready for use"]
```

## Step by step

1. **Request what you need:** An authorized team member submits a self-service request for a cloud resource or dedicated hosting space.
2. **Verify access:** The platform checks that the requester is allowed to create resources for that team.
3. **Retrieve protected credentials:** Cloud access details are resolved silently through the protected secrets vault so no one handles raw keys.
4. **Deliver the ready space:** The platform creates the requested resources and hands back a ready-to-use hosting environment.

## Current status

**Ready to use** — Self-service cloud resource requests, dedicated team hosting setup, permission checks, and vault-backed credentials are active.

## Related guides

- [Quick start guide](/docs/guides/quick-start)
- [Shared Cloud Blueprints](/docs/features/infrastructure-as-code)
- [Secrets management](/docs/features/secrets-management)
- [Environment Lifecycle](/docs/features/environment-management)
