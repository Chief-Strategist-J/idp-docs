---
title: "Traffic Switch & Web Paths"
summary: "Connects public web addresses to your services and requires approvals while protecting active gradual rollouts."
order: 7
updated: 2026-12-28
---

# Traffic Switch & Web Paths

Traffic Switch & Web Paths control how outside visitors reach your applications. It attaches web entry points to the right services, routes incoming requests to the proper destination, and requires approval for network changes. Most importantly, if a gradual rollout is currently managing a web address, manual edits are blocked so nobody accidentally knocks a live launch off course.

## Why it matters

- **Prevents accidental outages:** Protects web addresses that are actively shifting traffic during a gradual release.
- **Controlled network changes:** Important routing updates pass through approval and permission checks before going live.
- **Simple web address setup:** Teams link customer-facing addresses to services in a consistent, trackable way.

## How the flow works

```mermaid
flowchart LR
    A["Team requests path change"] --> B["Permission and approval check"]
    B --> C{"Active rollout owns address?"}
    C -->|"Yes"| D["Manual change blocked for safety"]
    C -->|"No"| E["Entry point linked to service"]
    E --> F["Visitors directed to destination"]
```

## Step by step

1. **Request a web path or link:** A team asks to attach a web entry point or adjust where incoming visitor traffic should go.
2. **Verify permissions and approval:** The platform checks that the requester is authorized and collects any required network approval.
3. **Protect active launches:** Before applying the edit, the platform confirms no gradual rollout currently owns that web address.
4. **Update visitor routing:** Once cleared, the new path takes effect and guides incoming visitors to the intended service.

## Current status

**Ready to use** — Entry-point links, incoming path rules, approval checks, and active-rollout protection are active.

## Related guides

- [Deployment pipeline overview](/docs/guides/deployment-pipeline)
- [Internal Traffic Network](/docs/features/mesh)
- [Safe Rollout Options](/docs/features/deployment-strategies)
- [Service Directory](/docs/features/service-catalog)
