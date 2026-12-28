---
title: "Internal Traffic Network"
summary: "Connects services safely behind the scenes, tracks which copies are ready for work, and enforces platform-wide traffic limits."
order: 6
updated: 2026-12-28
---

# Internal Traffic Network

The Internal Traffic Network manages how your applications talk to one another behind the scenes. It brings team areas into a shared, protected network, keeps an up-to-date list of which application copies are healthy and ready to accept requests, and applies platform-wide safety limits along with clear activity tracking.

## Why it matters

- **Better reliability:** Requests only flow to application copies that are actually healthy and ready to respond.
- **Consistent guardrails:** Platform-wide traffic settings and limits keep one noisy service from slowing down everyone else.
- **Clearer visibility:** Operations teams get consistent tracking of how internal services communicate with each other.

## How the flow works

```mermaid
flowchart LR
    A["Team area enrolled in network"] --> B["Platform limits applied"]
    B --> C["Healthy service copies discovered"]
    C --> D["Internal requests flow to ready copies"]
    D --> E["Activity data shared for monitoring"]
```

## Step by step

1. **Enroll a team area:** A service space opts into the protected internal network (and can leave just as cleanly when retired).
2. **Apply shared settings:** Platform-wide limits and communication rules are set in one place and shared across enrolled services.
3. **Track ready copies:** The network continuously notes which copies of each service are healthy and ready to handle work.
4. **Guide and monitor traffic:** Internal requests are sent only to ready copies, while performance signals feed straight into platform monitoring.

## Current status

**Ready to use** — Area enrollment, healthy-copy tracking, shared platform settings, and monitoring connections are active.

## Related guides

- [Platform architecture overview](/docs/guides/architecture)
- [Traffic Switch & Web Paths](/docs/features/routing)
- [Safe Rollout Options](/docs/features/deployment-strategies)
- [Centralized observability](/docs/features/centralized-observability)
