---
title: Safety, access, and trust
summary: How the platform protects customer data, manages approvals, safeguards sensitive details, and keeps an honest record.
order: 5
updated: 2026-12-30
---

# Safety, access, and trust

Security is built directly into every step of the platform instead of being added as a final checklist after a launch has already happened. Every request earns its way through clear checkpoints before touching live customer services.

## How every request is checked

```mermaid
flowchart TD
    A["Request arrives"] --> B["Confirm identity and permission"]
    B -->|"Missing or denied"| X["Stop immediately and record attempt"]
    B -->|"Verified"| C["Check safety rules and package review"]
    C -->|"Issue found"| Y["Pause release and explain why"]
    C -->|"Passed"| D["Borrow needed items from encrypted vault"]
    D --> E["Complete approved action"]
    E --> F["Save permanent entry in activity log"]
```

> **Real-world example:** Picture a new analyst who needs to check customer invoice reports without ever seeing the company's private bank connection password. The platform verifies the analyst's role, allows the reporting task to run using a temporary sealed label from the vault, keeps the real password completely hidden from every screen and message, and writes down that the approved task ran.

## How passwords stay locked during authorized work

Other parts of the platform never copy private passwords into their own notes. Instead, they pass a sealed reference label so authorized work finishes smoothly while sensitive items remain locked inside the vault:

```mermaid
sequenceDiagram
    actor Person as "Authorized Team Member"
    participant Portal as "Platform Front Door"
    participant Access as "Permission Check"
    participant Vault as "Encrypted Vault"
    participant Task as "Approved Task"
    participant Log as "Activity Log"
    Person->>Portal: "Requests a task that needs a protected password"
    Portal->>Access: "Checks role, workspace, and active account status"
    Access-->>Portal: "Confirms permission for this exact task"
    Portal->>Vault: "Sends sealed reference label instead of plain password"
    Vault->>Vault: "Verifies request matches approved task scope"
    Vault-->>Task: "Lends temporary access directly inside locked boundary"
    Task-->>Portal: "Completes work without revealing or saving the password"
    Portal->>Log: "Records who asked, what ran, and when"
    Portal-->>Person: "Shows finished result with sensitive details hidden"
```

## 1. Right person, right place

- [Sign-in and accounts](/docs/features/identity-integration) confirm who is making a request and immediately honor suspended accounts.
- [Team permissions](/docs/features/role-based-access-control) decide what each role is allowed to view, request, or approve.
- **Closed by default:** Think of this like a badge-protected office door. If the badge reader is unsure or offline, the door stays locked until someone verifies access.

## 2. Sensitive details stay locked away

- The [Encrypted vault](/docs/features/secrets-management) stores passwords, access keys, and private certificates inside a locked home with temporary access when needed.
- Other parts of the platform — including [Connecting team work](/docs/features/source-control-integration), [Direct server deployments](/docs/features/server-deployment), and [Self-service requests](/docs/features/self-service-provisioning) — only point to a sealed reference label instead of copying private details into their own records.
- When connecting your own Linux server under **Server deployments**, the platform captures the server's public host key before sending any credential, requires you to confirm its SHA-256 fingerprint first, pins that key on every future SSH login, and never uploads Git credentials to the remote machine (only the commit archive is sent). Loopback, unspecified, multicast, and link-local addresses are blocked by default (`allow_loopback_hosts: false`).
- For DNS records managed by [Direct server deployments](/docs/features/server-deployment), the platform records ownership before calling the provider and refuses to overwrite or delete records it did not create.

![Automated safety checkpoints before release](/images/flow-approval-safety.png)

## 3. Checkpoints before anything goes live

Before any change reaches customers, automated checkpoints double-check that it meets company expectations:

- [Package safety review](/docs/features/image-security) scans updates for known weaknesses, tracks approved exceptions, and holds back risky items.
- [Safety rules](/docs/features/policy-as-code) check every proposed change against written guardrails before it is applied.
- [Operating rules](/docs/features/platform-regime) apply stricter protections to live customer workspaces than to practice workspaces.
- [Backup and recovery readiness](/docs/features/disaster-recovery) confirms we are prepared before major changes proceed.
- [Shared foundation setup](/docs/features/infrastructure-as-code) keeps underlying environments consistent and reviewable.

## 4. A permanent, tamper-resistant record

The [Activity log](/docs/features/platform-audit-trail) writes down important events — such as new keys, access requests, denials, and approvals — in a linked record book where entries are only ever added, never quietly erased or rewritten. This makes reviews, compliance checks, and post-launch questions straightforward to answer.

## Real screen preview

![Real Platform Portal Policies screen showing automated safety checks](/screenshots/portal-policy-as-code.png)

## What gets checked and why

| Checkpoint | What it protects against | Plain-English outcome |
| --- | --- | --- |
| Closed-by-default access | Unapproved edits or leftover accounts after someone leaves | Requests without confirmed permission are always denied. |
| Locked vault storage | Passwords or private keys copied into visible team notes | Other areas only hold a sealed label instead of the secret itself. |
| Pre-launch rule checks | Risky updates reaching live customer spaces unchecked | Problems pause the launch before customers ever notice. |
| Permanent activity log | Quiet deletions or confusion over who approved a change | Every major action is stamped and preserved for future review. |

## Common questions, answered plainly

| Common worry | How the platform protects you |
| --- | --- |
| What if someone leaves the company? | Suspending their account immediately blocks new requests across the platform. |
| Could a team accidentally see another team's data? | Each team's records stay isolated in its own protected space. |
| Could a risky update slip out unnoticed? | Automated safety checkpoints stop the release before it reaches customers. |
| Can we prove who approved a change months later? | Yes — every approval and key event stays preserved in the activity log. |

## Where to read next

- See where these checkpoints sit in the full launch flow in [How a release goes live](/docs/guides/deployment-pipeline).
- Walk through your first safe request in the [Getting started guide](/docs/guides/quick-start).
