---
title: "Company sign-in and account status"
summary: "Connects the platform to your company sign-in system so staff accounts and suspensions stay in sync automatically."
order: 16
updated: 2026-12-28
---

# Company sign-in and account status

This feature links the platform to the same sign-in system your company already uses for work accounts. Instead of managing a separate list of usernames and passwords, it keeps track of who belongs to which organization and makes sure suspended accounts or ended sessions are reflected across the platform quickly.

## Why it matters

- **Less friction and fewer mistakes:** Staff sign in with their regular work account, avoiding duplicate passwords and forgotten accounts.
- **Immediate offboarding protection:** When an account is suspended or a session is ended, that signal spreads across the platform right away.
- **Accurate organization boundaries:** Each person stays tied to the right organization and team so information does not leak across groups.

## How the flow works

```mermaid
flowchart LR
  A["Company sign-in system"] --> B["Account and organization sync"]
  B --> C["Person signs in to platform"]
  A --> D["Account suspended or session ended"]
  D --> E["Notice sent across platform"]
  E --> F["Active access cut off"]
```

## Step by step

1. The platform connects to your company's central sign-in system and keeps organization details up to date.
2. When a team member signs in, the platform confirms who they are and which organization they belong to.
3. If an administrator suspends a person's account, the platform creates a suspension notice right away.
4. If an active sign-in session needs to be ended early, a matching end-session notice is sent out.
5. Connected parts of the platform act on those notices so the person cannot keep working after losing access.

## Current status

Ready to use.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Access permissions](/docs/features/role-based-access-control)
- [Permanent activity log](/docs/features/platform-audit-trail)
