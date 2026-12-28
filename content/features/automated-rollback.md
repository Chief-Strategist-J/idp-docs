---
title: "Automatic Safety Rewind"
summary: "Stops unhealthy launches, restores the last approved version, and temporarily pauses new releases when trouble is detected."
order: 4
updated: 2026-12-28
---

# Automatic Safety Rewind

Automatic Safety Rewind acts as the emergency brake for software launches. When a new version misbehaves during a small test rollout or after going live, it halts the rollout, steps back to the previous working version using your release history, and can freeze further launches until the team resolves the root cause.

## Why it matters

- **Shorter outages:** Problems are reversed quickly instead of waiting for someone to manually undo every change.
- **Calmer incident response:** A temporary release freeze stops well-meaning updates from piling onto an active issue.
- **Reliable history:** Every rewind draws directly from recorded past releases, so teams return to a known good state.

## How the flow works

```mermaid
flowchart LR
    A["Problem spotted during rollout"] --> B["Stop unhealthy rollout"]
    B --> C["Restore previous approved version"]
    C --> D["Bring live setup back in sync"]
    D --> E["Pause new releases until cleared"]
```

## Step by step

1. **Spot a bad launch:** A rollout shows signs of trouble before finishing, or fails to settle cleanly.
2. **Halt the new version:** The platform immediately stops pushing additional visitors toward the faulty update.
3. **Undo to the last known good plan:** Using past release records, it rolls the approved configuration back to the previous working version and syncs the live environment.
4. **Hold new launches if needed:** A safety pause temporarily blocks fresh releases while teams investigate and confirm recovery.

## Current status

**Partially available — automatic recovery still being strengthened.** Core stop-and-restore capabilities are in place, and additional automated recovery safeguards are continuing to mature.

## Related guides

- [Deployment pipeline overview](/docs/guides/deployment-pipeline)
- [Release Coordinator](/docs/features/deployment-orchestrator)
- [Safe Rollout Options](/docs/features/deployment-strategies)
- [Incident management](/docs/features/incident-management)
