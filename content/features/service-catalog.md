---
title: "Service Directory"
summary: "Keeps one trusted list of every service, its custom web addresses, verified web-address records, and entry-point links."
order: 13
updated: 2026-12-28
---

# Service Directory

The Service Directory is the master phone book for your organization's software. It keeps a single, trustworthy record of every registered service along with its custom web addresses, verified address-book records, and links to public entry points. Teams can quickly see what exists, who owns it, and which web addresses point to it.

## Why it matters

- **One source of truth:** Stakeholders and teams no longer rely on outdated spreadsheets to find which services exist or which web address belongs where.
- **Safer web-address changes:** Adding, updating, or removing address records and entry-point links happens with verified access and permission checks.
- **Clear change history:** Every creation, update, attachment, and removal is announced cleanly so connected tools stay accurate.

## How the flow works

```mermaid
flowchart LR
    A["Team registers service or web address"] --> B["Permission and access verified"]
    B --> C["Directory record saved"]
    C --> D["Web address records updated"]
    D --> E["Entry point linked or unlinked"]
    E --> F["Updates shared across platform"]
```

## Step by step

1. **Register a service or custom address:** An authorized owner adds a service or custom web address to the shared directory.
2. **Verify access:** The platform confirms the team's permissions and uses verified credentials for updating web-address records.
3. **Link to an entry point:** Web addresses are connected to—or cleanly detached from—the entry point that welcomes outside visitors.
4. **Publish the update:** Whenever a record or link is added, changed, or removed, the platform broadcasts the update so every connected view stays in sync.

## Current status

**Ready to use** — Service registration, custom web-address management, verified address records, and entry-point linking are active.

## Related guides

- [Quick start guide](/docs/guides/quick-start)
- [Controlled Blueprint Library](/docs/features/service-templates)
- [Traffic Switch & Web Paths](/docs/features/routing)
- [Cost allocation](/docs/features/cost-allocation)
