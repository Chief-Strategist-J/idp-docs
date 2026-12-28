---
title: "Safety checks for software packages"
summary: "Scans packaged apps for known security weaknesses and holds risky releases back before they reach customers."
order: 18
updated: 2026-12-28
---

# Safety checks for software packages

Before any new software package is rolled out to customers, this feature inspects it for known security flaws and checks the trusted library where the package is stored. It also tracks approved risk waivers, records notes showing whether a reported flaw actually affects the app, and holds unsafe packages in quarantine so they cannot be launched by accident.

## Why it matters

- **Fewer security surprises:** Known weaknesses are caught before software reaches live customers.
- **Thoughtful exception handling:** If a team must proceed with a known issue, the waiver and safety assessment are written down clearly.
- **Safe holding area:** Problematic packages stay quarantined so they cannot slip into a release unnoticed.

## How the flow works

```mermaid
flowchart TD
  A["New software package ready"] --> B["Checked in trusted library and scanned"]
  B --> C{"Serious flaw found?"}
  C -->|"No"| D["Cleared for release"]
  C -->|"Yes"| E{"Safety note or waiver approves it?"}
  E -->|"Yes"| D
  E -->|"No"| F["Placed in quarantine"]
```

## Step by step

1. When a team prepares a new software package, the platform looks it up in the trusted storage library using protected credentials.
2. An automated security scanner reviews the package for known weaknesses.
3. If a flaw appears, the platform checks whether a safety statement confirms the app is unaffected or whether an approved waiver is on file.
4. Packages that pass are cleared to continue toward launch.
5. Packages that fail without approval are placed in quarantine so they cannot be released until fixed or reviewed.

## Current status

Ready to use.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Safe storage for passwords and keys](/docs/features/secrets-management)
- [Automated company rules](/docs/features/policy-as-code)
