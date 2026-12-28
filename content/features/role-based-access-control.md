---
title: "Access permissions"
summary: "Controls who can view, change, or manage resources across the platform and stops unauthorized actions immediately."
order: 15
updated: 2026-12-28
---

# Access permissions

This feature acts as the security guard for the entire platform. Every time a person or an automated task tries to take an action, it checks whether they are allowed to do so before letting anything happen. It also keeps an eye on longer-running background tasks and cuts off access right away when a person's session is ended.

## Why it matters

- **Stronger safety:** Only approved people and tasks can change sensitive settings or view protected information.
- **Clear accountability:** Every allowed, refused, and removed permission is recorded so teams know who tried to do what.
- **Fast protection:** If someone leaves a role or loses access, active sessions and background tasks are stopped promptly.

## How the flow works

```mermaid
flowchart LR
  A["Person or task makes a request"] --> B["Permission check"]
  B --> C{"Allowed?"}
  C -->|"Yes"| D["Action runs"]
  C -->|"No"| E["Action blocked"]
  D --> F["Decision recorded"]
  E --> F
  G["Access removed"] --> H["Active sessions stopped"]
```

## Step by step

1. A team member or automated background task asks to perform an action on the platform.
2. The platform checks their assigned role, whether their session is still active, and whether any time-limited permission is still valid.
3. If everything checks out, the action goes ahead; if not, it is stopped immediately.
4. For background work that takes longer, the platform re-checks that permissions have not changed while the task is running.
5. Each decision is noted, and removing someone's access ends their active session right away.

## Current status

Ready to use.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Company sign-in and account status](/docs/features/identity-integration)
- [Permanent activity log](/docs/features/platform-audit-trail)
