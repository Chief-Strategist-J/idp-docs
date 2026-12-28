---
title: "Safe storage for passwords and keys"
summary: "Protects sensitive passwords and access keys behind layered security and records every time they are used or changed."
order: 17
updated: 2026-12-28
---

# Safe storage for passwords and keys

This feature keeps sensitive items—such as service passwords, sign-in keys, and connection details—locked inside a secure vault instead of leaving them in plain sight. Each customer organization gets its own protective key, past versions are kept safely, and temporary access passes can be issued, renewed, or canceled when work finishes.

## Why it matters

- **Stronger protection against leaks:** Sensitive credentials are locked behind layered safeguards and kept separate for each organization.
- **Safer short-term access:** Teams and apps receive time-limited access passes instead of sharing permanent passwords.
- **Complete visibility:** Every creation, update, view, refusal, and cancellation is reported to the permanent activity log.

## How the flow works

```mermaid
flowchart LR
  A["Organization key registered"] --> B["Password or key stored securely"]
  B --> C["Version history kept"]
  C --> D["Temporary access pass issued"]
  D --> E["Renewed or canceled when done"]
  B --> F["Activity sent to permanent log"]
  D --> F
```

## Step by step

1. Each customer organization registers its own master protective key inside the vault.
2. Teams store passwords and access keys in the vault, and every update saves a new version rather than overwriting the old one.
3. When an approved app or data account needs access, the vault links the credential or creates a time-limited access pass.
4. Passes can be renewed while work continues and canceled as soon as they are no longer needed, with alerts if any pass is left hanging.
5. Every sensitive event—including denied requests—is automatically sent to the permanent activity log for review.

## Current status

Ready to use.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Permanent activity log](/docs/features/platform-audit-trail)
- [Safety checks for software packages](/docs/features/image-security)
