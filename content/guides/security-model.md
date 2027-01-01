---
title: Safety, access, and trust
summary: How the platform protects customer data, manages approvals, safeguards sensitive details, and keeps an honest record.
order: 5
updated: 2027-01-01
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

- **[Sign-in and accounts](/docs/features/identity-integration)** link the platform to your identity provider, manage workspace members (seat limits, invites via Keycloak admin connection, content-verified profile photos), maintain an org directory with reporting lines, require **Repository approvals** before CI deployments, and enforce **handover-gated offboarding**.
  - Offboarding blocks scheduling or immediate execution until every solely owned item in recorded categories has an active receiver, executes transfers before disabling the provider account and suspending sessions, and records failures as `PARTIAL_FAILED` for safe retry. Scheduled offboardings are executed by a background worker using a read-only platform-scope RLS policy (`svc_platform_worker`).
  - *Known gap:* Only `services` ownership is currently wired for offboarding checks; `repositories`, `servers`, `connectors`, `secrets`, and `clusters` are unrecorded and not checked.
- **[Team permissions](/docs/features/role-based-access-control)** combine locked built-in roles with tenant-scoped custom roles (only permissions from the fixed catalog, no privilege escalation, `If-Match` optimistic locking, blocked deletion while held).
  - **Two-person rule:** `PlatformAdmin` cannot be granted by one person. Requests go through the **Access requests** queue where self-approval is blocked both in domain rules and by a Postgres `CHECK` constraint, and approval creates the binding or temporary grant in the same transaction.
  - **Guest grant lifecycle:** Approvers can preview, bulk extend (capped by `guestMaxLifetimeDays`), permanently revoke (`revoked_by`), or undo an extension batch within `undoWindowMinutes`.
- **Closed by default:** All tenant tables enforce `FORCE ROW LEVEL SECURITY` scoped to `app.current_tenant_id`. Secondary permission checks use `RBACMiddleware.Allows()`, which returns `false` on any error or missing authorizer.

## 2. Sensitive details stay locked away

- The [Encrypted vault](/docs/features/secrets-management) stores passwords, access keys, and private certificates inside a locked home with temporary access when needed.
- Other parts of the platform — including [Connecting team work](/docs/features/source-control-integration), [Direct server deployments](/docs/features/server-deployment), [Self-service requests](/docs/features/self-service-provisioning), and the **Keycloak admin connection** (`secret_ref`) — only point to a sealed reference label instead of copying private details into their own records.
- When connecting your own Linux server under **Infrastructure → Connectors → SSH servers**, the platform captures the server's public host key before sending any credential, requires you to confirm its SHA-256 fingerprint first, pins that key on every future SSH login, and never uploads Git credentials to the remote machine (only the commit archive is sent). Loopback, unspecified, multicast, and link-local addresses are blocked by default (`allow_loopback_hosts: false`).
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

The unified **[Audit trail](/docs/features/platform-audit-trail)** screen consolidates **Platform events** and **Identity audit** in one place. Important events — access requests, custom role edits, offboardings, repository approvals, retention changes, and denials — are redacted before storage (`[REDACTED_PII]`) and written to an append-only ledger.

- Sensitive event details and counts are hidden unless the caller holds `audit:read-sensitive` (evaluated via `RBACMiddleware.Allows()`).
- Events can be exported as JSON or formula-safe CSV (`audit-events.csv` / `audit-events.json`) in chunks bounded by `api.page.max_limit` with `X-Next-Cursor` continuation.
- Per-tenant retention days are stored server-side (`platform_audit_trail.retention_settings`) with `If-Match` versioning and audited on change.
- *Known gaps:* The retention setting endpoint persists `retention_days` without performing automatic deletion of expired rows. In addition, `/api/v1/audit/*` checks `audit:read` / `audit:update` while `/api/v1/identity/audit-logs` and the custom role catalog use `audit-logs:read`.

## Real screen preview

![Real Platform Portal Policies screen showing automated safety checks](/screenshots/portal-policy-as-code.png)

## What gets checked and why

| Checkpoint | What it protects against | Plain-English outcome |
| --- | --- | --- |
| Closed-by-default access & RLS | Unapproved edits, cross-tenant reads, or self-approval of admin access | Requests without confirmed permission fail closed; tenants only see their own rows; `PlatformAdmin` requires a second approver. |
| Handover-gated offboarding | Orphaned production ownership or lingering sessions after someone leaves | Solely owned recorded items must be assigned to an active receiver before access ends. |
| Locked vault storage | Passwords or private keys copied into visible team notes | Other areas (including the Keycloak admin connection) only hold a `secret_ref` label. |
| Pre-launch rule checks | Risky updates or unapproved repositories reaching live customer spaces | Repository approvals and safety checkpoints pause releases before customers notice. |
| Unified activity log | Quiet deletions or confusion over who approved a change | Every major action is redacted before storage, preserved append-only, and exportable. |

## Common questions, answered plainly

| Common worry | How the platform protects you |
| --- | --- |
| What if someone leaves the company? | Offboarding transfers their solely owned recorded items to active teammates, disables their Keycloak account (when connected for that realm), suspends the account, and revokes active sessions. |
| Could someone grant themselves admin rights? | No. `PlatformAdmin` requires an access request approved by a different `PlatformAdmin`, enforced in both service rules and Postgres. |
| Could a team accidentally see another team's data? | Each tenant's records stay isolated via Postgres `FORCE ROW LEVEL SECURITY`. |
| Could a risky update slip out unnoticed? | Automated safety checkpoints and repository deploy approvals stop the release before it reaches customers. |
| Can we prove who approved a change months later? | Yes — every decision and change stays preserved in the unified **Audit trail** and can be exported to CSV or JSON. |

## Where to read next

- See where these checkpoints sit in the full launch flow in [How a release goes live](/docs/guides/deployment-pipeline).
- Walk through your first safe request in the [Getting started guide](/docs/guides/quick-start).
