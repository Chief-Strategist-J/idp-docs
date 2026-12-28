---
title: "Code Home Connections"
summary: "Safely connects the platform to your teams' code homes, listens for update notices, and keeps passwords stored safely out of sight."
order: 5
updated: 2026-12-28
---

# Code Home Connections

Code Home Connections link the platform to the places where your teams save their work and track changes. Whenever someone pushes an update, opens a review request, or kicks off a build, the platform receives that notice reliably—saving missed notices in a retry queue so nothing slips through the cracks. All login keys and passwords stay safely inside the secrets vault rather than being copied around.

## Why it matters

- **Nothing gets lost:** If a change notification cannot be processed right away, it is set aside safely and can be replayed later.
- **Stronger security by default:** Sensitive connection keys are referenced from the protected vault and can be refreshed smoothly without sharing raw passwords.
- **Full paper trail:** Every connection change, incoming update notice, retry, and cancelled task is recorded for review and compliance.

## How the flow works

```mermaid
flowchart LR
    A["Team saves work in code home"] --> B["Change notice sent to platform"]
    B --> C{"Notice verified?"}
    C -->|"No"| D["Rejected and logged"]
    C -->|"Yes"| E["Matched to project and queued"]
    E --> F{"Processed cleanly?"}
    F -->|"Yes"| G["Release or check begins"]
    F -->|"No"| H["Saved for later replay"]
```

## Step by step

1. **Connect a project home:** An owner registers a team's project home using a safe reference to credentials stored in the secrets vault.
2. **Receive update notices:** When work is saved, updated, or opened for review, the platform verifies the incoming notice before accepting it.
3. **Start automated work:** Verified notices trigger the matching checks, builds, or release preparations and can be rerun or cancelled when needed.
4. **Recover missed notices:** Any notice that fails to process is kept in a recovery queue so operators can replay it without losing history.

## Current status

**Ready to use** — Project connections, verified update notices, retry recovery, vault-based credential handling, and full activity logging are active.

## Related guides

- [Security model overview](/docs/guides/security-model)
- [Secrets management](/docs/features/secrets-management)
- [Keeping Live Systems in Sync](/docs/features/gitops-reconciliation)
- [Platform audit trail](/docs/features/platform-audit-trail)
