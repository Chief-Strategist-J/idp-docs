---
title: "Automated company rules"
summary: "Checks apps and planned infrastructure changes against company standards automatically before they go live."
order: 19
updated: 2026-12-28
---

# Automated company rules

This feature turns written company standards into automatic checkpoints. Whenever a team wants to launch an app or update the underlying setup that runs it, the platform checks the request against those rules first. It also scans existing apps for rule violations and keeps track of any approved temporary exceptions.

## Why it matters

- **Consistent safety standards:** Every team follows the same baseline rules without relying on memory or manual review meetings.
- **Problems caught early:** Risky setup changes are flagged before they can affect live services or customer data.
- **Transparent exceptions:** Temporary rule waivers are tied to a specific app and checked automatically instead of being buried in email threads.

## How the flow works

```mermaid
flowchart TD
  A["App or setup change proposed"] --> B["Checked against company rules"]
  B --> C{"Follows all rules?"}
  C -->|"Yes"| D["Approved to proceed"]
  C -->|"No"| E{"Active exception on file?"}
  E -->|"Yes"| D
  E -->|"No"| F["Blocked and flagged as violation"]
  G["Regular violation scan"] --> B
```

## Step by step

1. Leadership and security teams define clear company rules that apps and infrastructure updates must follow.
2. When a team submits a new app or a planned infrastructure update, the platform checks it automatically.
3. Access permissions make sure only authorized people can manage rules or record approved exceptions.
4. If a change breaks a rule, the platform checks for an active exception linked to that specific app before blocking it.
5. Ongoing scans also look for existing apps that have drifted out of compliance so teams can fix them quickly.

## Current status

Ready to use.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Organization-wide operating rules](/docs/features/platform-regime)
- [Safety checks for software packages](/docs/features/image-security)
