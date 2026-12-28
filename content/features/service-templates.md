---
title: "Controlled Blueprint Library"
summary: "Publishes approved starting blueprints to create new services fast, track their origins, and roll out shared improvements."
order: 14
updated: 2026-12-28
---

# Controlled Blueprint Library

The Controlled Blueprint Library gives teams pre-approved starting blueprints for building new services the right way from day one. When a team creates a project from a blueprint, the platform sets up the starting structure automatically, remembers which blueprint version it came from, and helps coordinate updates across all services built from that blueprint whenever standards improve.

## Why it matters

- **Faster project kickoffs:** Teams start with an approved, ready-to-use foundation instead of assembling boilerplate by hand.
- **Built-in quality and compliance:** Best practices, security defaults, and company standards come baked into every new service.
- **Easier organization-wide upgrades:** Because the platform remembers every service's origin blueprint, shared improvements can be rolled out methodically across teams.

## How the flow works

```mermaid
flowchart LR
    A["Platform team publishes blueprint"] --> B["Team picks blueprint for new service"]
    B --> C["Starting project created automatically"]
    C --> D["Origin link saved for tracking"]
    D --> E["New blueprint version released"]
    E --> F["Upgrades opened across existing services"]
```

## Step by step

1. **Publish and manage blueprints:** Platform owners publish approved blueprints and manage each blueprint's active or retired status.
2. **Start a new service:** Teams choose a blueprint to automatically create a fresh, standards-compliant project.
3. **Track service origins:** The platform records which blueprint and version produced each service so leaders always know where services came from.
4. **Coordinate shared upgrades:** When a blueprint improves, upgrade notices are opened and tracked across affected services until teams finish updating.

## Current status

**Ready to use** — Blueprint publishing, lifecycle tracking, automated project creation, origin tracking, and shared upgrade coordination are active.

## Related guides

- [Quick start guide](/docs/guides/quick-start)
- [Service Directory](/docs/features/service-catalog)
- [Code Home Connections](/docs/features/source-control-integration)
- [Platform audit trail](/docs/features/platform-audit-trail)
