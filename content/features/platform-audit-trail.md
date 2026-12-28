---
title: "Permanent activity log"
summary: "Saves sensitive platform, password, and code-connection events into a tamper-proof history for audits and trust."
order: 21
updated: 2026-12-28
---

# Permanent activity log

This feature serves as the platform's permanent record book. Whenever important security or change events happen—such as someone viewing a stored password, rotating a key, opening a change request, or canceling an automated build—it writes the event into a locked history that can only be added to, never edited or erased. It also applies record-keeping timelines and checks that entries have not been altered.

## Why it matters

- **Trustworthy proof:** Tamper-proof records give auditors, customers, and leaders reliable answers when questions come up.
- **Faster investigations:** Sensitive actions from password storage and code-connection tools appear together in one chronological history.
- **Built-in retention:** Records are kept for the required period rather than disappearing when individual tools clear old logs.

## How the flow works

```mermaid
flowchart LR
  A["Password and key events"] --> C["Permanent activity log"]
  B["Code-connection and build events"] --> C
  C --> D["Integrity protected and kept on schedule"]
  D --> E["Confirmation recorded"]
```

## Step by step

1. Sensitive events arrive from password and key storage—such as creating, viewing, denying, binding, or revoking credentials and temporary access passes.
2. Key activity also arrives from code-connection tools—including new connections, registered code libraries, change requests, safety check rejections, build runs, reruns, and cancellations.
3. The platform writes every event into a permanent history where past entries cannot be changed or deleted.
4. Built-in integrity protections and retention schedules keep the records trustworthy for as long as needed.
5. Each saved entry triggers a confirmation so connected systems know the action has been reliably logged.

## Current status

Ready to use.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Safe storage for passwords and keys](/docs/features/secrets-management)
- [Access permissions](/docs/features/role-based-access-control)
