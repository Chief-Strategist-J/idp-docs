---
title: "Environment Lifecycle"
summary: "Tracks every testing, preview, and live environment from creation and promotion through automatic cleanup and retirement."
order: 10
updated: 2026-12-28
---

# Environment Lifecycle

Environment Lifecycle keeps an organized record of every stage where your software runs—from short-lived preview spaces for reviewing new ideas to staging and live customer environments. It manages approved promotions from one stage to the next, automatically cleans up temporary preview spaces when they are no longer needed, and governs time-limited special access.

## Why it matters

- **Lower cloud bills:** Temporary preview spaces are cleaned up automatically instead of running forgotten for weeks.
- **Safer promotions:** Moving work from testing to live follows an explicit approval step rather than informal handoffs.
- **Tighter access control:** Special elevated access can be granted carefully and revoked cleanly when work ends.

## How the flow works

```mermaid
flowchart LR
    A["Environment created"] --> B["Work tested or previewed"]
    B --> C{"Temporary preview?"}
    C -->|"Yes"| D["Cleaned up automatically when done"]
    C -->|"No"| E["Promotion reviewed and approved"]
    E --> F["Promoted to next stage"]
    F --> G["Retired cleanly at end of life"]
```

## Step by step

1. **Register and set up:** A new environment is added to the shared registry with clear ownership and lifecycle rules.
2. **Use and watch for differences:** Teams run and test software inside the environment while the platform checks for unexpected changes.
3. **Approve promotions:** Ready updates move from testing to live only after required promotion approvals are recorded.
4. **Control special access:** When elevated access is needed, it follows a tracked approval flow and can be revoked at any time.
5. **Clean up or retire:** Short-lived preview spaces are removed automatically once finished, and permanent environments are retired cleanly when no longer needed.

## Current status

**Ready to use** — Environment tracking, promotion approvals, automatic preview cleanup, unexpected-change notices, and access revocation are active.

## Related guides

- [Deployment pipeline overview](/docs/guides/deployment-pipeline)
- [Managed App Hosting](/docs/features/kubernetes-workload-provisioning)
- [Role-based access control](/docs/features/role-based-access-control)
- [Cost allocation](/docs/features/cost-allocation)
