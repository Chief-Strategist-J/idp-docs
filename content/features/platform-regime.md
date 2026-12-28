---
title: "Organization-wide operating rules"
summary: "Sets global operating limits and confirms that every app stays within the boundaries required for its organization."
order: 20
updated: 2026-12-28
---

# Organization-wide operating rules

This feature establishes the big-picture guardrails that apply across the entire platform. It registers shared operating limits—such as safety boundaries and mandatory standards—and checks whether individual apps follow those limits within each customer organization's own space.

## Why it matters

- **Predictable guardrails:** Every organization operates under clear, consistent rules with no guesswork.
- **Stronger separation between groups:** Compliance checks respect each organization's own boundaries so settings never mix together.
- **Protected oversight:** Access permissions control who is allowed to set or update these top-level rules.

## How the flow works

```mermaid
flowchart LR
  A["Global operating limits set"] --> B["Access permissions verified"]
  B --> C["Rules stored per organization"]
  C --> D["App evaluated against limits"]
  D --> E["Compliant or flagged for action"]
```

## Step by step

1. Platform leaders register the overarching operating limits that govern how apps may run.
2. Access permissions confirm that only authorized people can add or modify these top-level standards.
3. When an app is checked, the platform reviews it against the active rules inside that organization's dedicated boundary.
4. The platform returns a clear result showing whether the app meets the rules or needs attention before continuing.

## Current status

Ready to use.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Automated company rules](/docs/features/policy-as-code)
- [Access permissions](/docs/features/role-based-access-control)
