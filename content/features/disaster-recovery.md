---
title: "Backup and recovery"
summary: "Coordinates recovery plans, backup switches, safety locks, practice drills, and emergency approvals for major outages."
order: 26
updated: 2026-12-28
---

# Backup and recovery

This feature prepares each customer organization for serious outages before they happen. It stores recovery plans, guides the switch to a backup environment when needed, puts protective locks in place so old and backup systems never conflict over data, runs regular practice drills, and enforces special emergency approval steps for urgent situations.

## Why it matters

- **Business continuity:** Organizations have a rehearsed plan ready to keep running during major failures.
- **Protection against data mix-ups:** Safety locks ensure only one environment takes over active work at a time.
- **Controlled emergencies:** Urgent "break-glass" actions still require permission checks and leave a clear record behind.

## How the flow works

```mermaid
flowchart TD
  A["Recovery plan maintained"] --> B["Regular practice drills run"]
  A --> C["Major outage detected"]
  C --> D["Emergency approval checked"]
  D --> E["Safety lock stops old environment"]
  E --> F["Service switches to backup setup"]
```

## Step by step

1. Each customer organization maintains its own backup and recovery plan inside its protected area.
2. Teams run scheduled practice drills to confirm the plan works smoothly before a real crisis hits.
3. When a serious outage requires switching to a backup setup, access permissions verify any emergency approval needed to act fast.
4. Safety locks isolate the struggling original environment so the two setups do not interfere with each other.
5. Work shifts onto the backup environment while teams stabilize the original system.

## Current status

Ready to use.

## Related guides

- [Outage and alert coordination](/docs/features/incident-management)
- [App readiness checks](/docs/features/health-checks)
- [Access permissions](/docs/features/role-based-access-control)
